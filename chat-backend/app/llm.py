"""OpenAI-compatible chat client with retries, optional failover and a mock provider.

The primary endpoint uses LLM_BASE_URL / LLM_API_KEY / LLM_MODEL.  An optional
second endpoint uses the corresponding LLM_FALLBACK_* variables.  Providers are
tried in order; API keys are read from the environment and never logged.
"""
import json
import logging
import re
import time
from typing import Any, Dict, List, Optional

import httpx

from .config import settings

log = logging.getLogger("chat.llm")


class LLMError(RuntimeError):
    pass


def _headers(api_key: Optional[str] = None) -> Dict[str, str]:
    """Build headers for one provider without ever logging its credential."""
    key = settings.llm_api_key if api_key is None else api_key
    h = {"Content-Type": "application/json"}
    if key:
        h["Authorization"] = f"Bearer {key}"
    return h


def openai_compatible_url(base_url: str, endpoint: str) -> str:
    """Return an endpoint URL without corrupting full provider base URLs.

    Ollama commonly supplies a host with no ``/v1`` suffix, while Groq supplies
    ``.../openai/v1`` and Gemini supplies ``.../v1beta/openai``.  Only the first
    form needs the compatibility prefix added.
    """
    base = base_url.rstrip("/")
    if not base:
        raise LLMError("LLM base URL is not configured")
    # Accept a complete endpoint as a convenience for custom deployments.
    if base.endswith(("/chat/completions", "/embeddings")):
        base = base.rsplit("/", 1)[0]
    if not base.endswith(("/v1", "/openai")):
        base += "/v1"
    return base + "/" + endpoint.lstrip("/")


def _url(base_url: Optional[str] = None) -> str:
    """Backward-compatible chat URL helper used by the client and tests."""
    return openai_compatible_url(
        settings.llm_base_url if base_url is None else base_url,
        "chat/completions",
    )


def _providers() -> List[Dict[str, str]]:
    """Return configured providers in primary-then-fallback order."""
    providers: List[Dict[str, str]] = []
    if settings.llm_base_url and settings.llm_model:
        providers.append({
            "name": "primary",
            "base_url": settings.llm_base_url,
            "api_key": settings.llm_api_key,
            "model": settings.llm_model,
        })
    if settings.llm_fallback_base_url and settings.llm_fallback_model:
        providers.append({
            "name": "fallback",
            "base_url": settings.llm_fallback_base_url,
            "api_key": settings.llm_fallback_api_key,
            "model": settings.llm_fallback_model,
        })
    return providers


def chat_completion(
    messages: List[Dict[str, str]],
    *,
    temperature: Optional[float] = None,
    json_mode: bool = False,
    max_tokens: int = 1200,
) -> str:
    """Return assistant text, trying each configured provider in order.

    A provider error is retried according to LLM_RETRIES, then the next provider
    is tried.  If every provider fails, LLMError is raised so the existing chat
    routes can serve their explicitly labelled demo response.
    """
    if settings.llm_mock:
        return _mock_reply(messages, json_mode=json_mode)

    providers = _providers()
    if not providers:
        raise LLMError("No LLM provider is configured")

    last_error_type = "unknown"
    for provider in providers:
        # Each provider gets a fresh body: models and JSON-mode support differ.
        body: Dict[str, Any] = {
            "model": provider["model"],
            "messages": messages,
            "temperature": settings.llm_temperature if temperature is None else temperature,
            "max_tokens": max_tokens,
        }
        if json_mode:
            body["response_format"] = {"type": "json_object"}

        for attempt in range(settings.llm_retries + 1):
            try:
                with httpx.Client(timeout=settings.llm_timeout_s) as client:
                    r = client.post(
                        _url(provider["base_url"]),
                        headers=_headers(provider["api_key"]),
                        json=body,
                    )
                    if r.status_code == 400 and json_mode and "response_format" in body:
                        # Some providers reject response_format; retry this
                        # provider without it before considering the fallback.
                        body.pop("response_format", None)
                        r = client.post(
                            _url(provider["base_url"]),
                            headers=_headers(provider["api_key"]),
                            json=body,
                        )
                r.raise_for_status()
                data = r.json()
                text = data["choices"][0]["message"]["content"]
                if not isinstance(text, str) or not text.strip():
                    raise LLMError("empty completion")
                return text.strip()
            except Exception as e:  # noqa: BLE001 — retry, then fail over
                # Keep only the exception type in logs; response text and
                # request headers can contain sensitive provider information.
                last_error_type = type(e).__name__
                if attempt < settings.llm_retries:
                    time.sleep(0.6 * (attempt + 1))

        log.warning(
            "LLM provider %s failed (%s); trying the next configured provider",
            provider["name"],
            last_error_type,
        )

    # Do not include provider response bodies or credentials in this error.
    raise LLMError(f"LLM call failed for all {len(providers)} configured provider(s)")


def parse_json_reply(text: str) -> Optional[Dict[str, Any]]:
    """Parse a JSON object out of model output (tolerates ```json fences and prose)."""
    t = text.strip()
    m = re.search(r"\{[^{}]*\}", t, re.S)
    if not m:
        return None
    try:
        obj = json.loads(m.group(0))
        return obj if isinstance(obj, dict) else None
    except json.JSONDecodeError:
        try:
            obj = json.loads(t)
            return obj if isinstance(obj, dict) else None
        except json.JSONDecodeError:
            return None


# --------------------------------------------------------------------------
# Demo provider — deterministic and offline. Used for UI previews, tests, and
# setups where no LLM is connected yet (or the live LLM just failed). It never
# invents facts: answers are composed from the real material/tool output in the
# prompt, canned evergreen advice for common conversational questions, or an
# honest no-answer — and every reply is labelled as a demo answer.
# --------------------------------------------------------------------------

DEMO_FOOTER = "(Demo answer — connect an LLM in chat-backend/.env for full AI responses.)"
DEMO_FOOTER_DOWN = "(The live AI is unavailable right now — this is a built-in demo answer. Try again in a moment.)"

_STOP = set(
    "a an the and or but if of to in on at for with is are was were be been do does did "
    "have has had i you we they he she it my your our their this that these those what "
    "how why when where who which can could should would will about from into over than "
    "then them his her its me us say said ask asking want need like get got make made "
    "please also very just any some more most out up down one two three four five six "
    "seven eight nine ten twenty thirty hundred first second third good bad new old "
    "every much many lot bit".split()
)


def _content_words(text: str) -> set:
    out = set()
    for w in re.findall(r"[a-z0-9']+", text.lower()):
        if w.isdigit() or len(w) < 3 or w in _STOP:
            continue
        for suf in ("ings", "ing", "ies", "es", "s"):  # same crude stem as the hashing embedder
            if w.endswith(suf) and len(w) - len(suf) >= 3:
                w = w[: -len(suf)] if suf != "ies" else w[:-3] + "y"
                break
        out.add(w)
    return out


def _score_sentence(q_words: set, sentence: str) -> int:
    """Length-weighted overlap — weak one-word matches score below the bar."""
    total = 0
    for w in _content_words(sentence):
        if w in q_words:
            total += 2 if len(w) >= 4 else 1
    return total


def _sentences(text: str) -> List[str]:
    flat = re.sub(r"\s+", " ", text)
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", flat) if len(s.strip()) > 25]


def _canned_answer(question: str) -> Optional[str]:
    q = question.lower()
    if re.match(r"^\s*(hi|hello|hey|good (morning|afternoon|evening)|yo)\b", q):
        return ("Hey! Great to see you. Ask me anything — study questions, life advice, "
                "weather, the news — or switch to the Course tab for help with your lessons.")
    if re.search(r"how are you|how's it going|how do you do", q):
        return "I'm doing well, thanks for asking! More importantly — how are you today? Anything on your mind?"
    if re.search(r"\b(thanks|thank you|appreciate)\b", q):
        return "Anytime — that's what I'm here for! What else can I help with?"
    if re.search(r"what can you do|what do you do|help me with|your (job|purpose)", q):
        return ("I'm your study companion. I can talk through almost anything — advice, ideas, "
                "explanations — look up live facts like weather and news, and in the Course tab I "
                "tutor from your course material in your chosen tutor's style. What sounds useful?")
    if re.search(r"\d+(?:\.\d+)?\s*%\s*of\s*\d+", q):
        m = re.search(r"(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)", q)
        if m:
            return f"{m.group(1)}% of {m.group(2)} is {float(m.group(1)) / 100 * float(m.group(2)):g}."
    if re.search(r"compound interest", q):
        return ("Compound interest is interest earned on both the money you save and the interest "
                "it has already earned — growth on growth. Example: 100 at 10% a year becomes 110 "
                "after year one, then 121 after year two, because year two earns interest on 110. "
                "The earlier you start, the more the compounding works for you.")
    if re.search(r"motivat|give up|discourag|procrastinat", q):
        return ("Here's what works for most people: make the next step tiny — five minutes of the "
                "smallest task beats waiting for motivation. Keep a visible 'done' list so progress "
                "feels real, and pair study with something you enjoy right after. Motivation usually "
                "shows up after you start, not before. One small step today — you've got this.")
    if re.search(r"\bstud|exam|revise|revision|focus|concentrat|remember|memoris|memoriz", q):
        return ("Active recall beats re-reading: close your notes and try to write what you remember, "
                "then check. Space your practice across days instead of one long cram, and teach the "
                "idea out loud as if to a friend — gaps become obvious fast. Short focused sessions "
                "with breaks work far better than marathons.")
    if re.search(r"time management|manage my time|organis|organiz|schedule|too much", q):
        return ("Try time-blocking: each morning pick your three priorities and give each a slot on "
                "your calendar. Batch small tasks into one block, protect one distraction-free hour "
                "for deep work, and leave slack between blocks. At day's end note what slipped and "
                "why — adjust tomorrow's plan, not your self-worth.")
    if re.search(r"interview", q):
        return ("Prepare three short stories about your wins — a project, a problem you solved, a time "
                "you learned fast — interviewers remember stories. Research the organization and bring "
                "two thoughtful questions. Practice answers out loud, pause before answering on the day, "
                "and be honest about what you don't know. A short thank-you note afterwards helps too.")
    if re.search(r"overwhelm|stress|anxious|anxiety|burnout|sad|lonely|depress|cope", q):
        return ("I'm sorry you're feeling that way — it's a heavy feeling and worth taking seriously. "
                "Try the basics first: slow breathing (four in, six out), water, a short walk, and "
                "writing down the three things pressing on you most. If it keeps weighing on you, "
                "talking to a therapist, counselor, or other qualified professional really helps — "
                "that's what they're for. And while I'm happy to listen, I'm a little companion, not a therapist.")
    if re.search(r"\b(headache|paracetamol|pain|sick|fever|medicine|medication|dose|health)\b", q):
        return ("General information only — I can't examine you. For common aches: rest, water, and "
                "over-the-counter pain relief like paracetamol strictly at the label dose, never more. "
                "If it's severe, persistent, or unusual, please see a doctor or pharmacist — they can "
                "check what's actually going on.")
    if re.search(r"\b(legal|lawyer|sue|court|lawsuit|tenant|divorce)\b", q):
        return ("General information only, not legal advice: keep written agreements and documented "
                "messages — they matter a lot in disputes. For anything real, talk to a qualified "
                "lawyer who can look at your specifics; details change everything.")
    if re.search(r"\b(invest|loan|debt|mortgage|crypto|stock|shares|retirement|pension)\b", q):
        return ("General information only, not financial advice: pay down high-interest debt first, "
                "keep an emergency buffer before investing, and understand any product before you "
                "sign. For decisions that matter, a qualified financial advisor can look at your "
                "whole picture.")
    return None


def demo_reply(messages: List[Dict[str, str]], *, json_mode: bool, reason: str = "demo") -> str:
    footer = DEMO_FOOTER_DOWN if reason == "unavailable" else DEMO_FOOTER
    system = " ".join(m.get("content", "") for m in messages if m.get("role") == "system")
    user = next((m.get("content", "") for m in reversed(messages) if m.get("role") == "user"), "")
    question = user.split("USER QUESTION:", 1)[-1] if "USER QUESTION:" in user else user
    question = question.split("LEARNER QUESTION:", 1)[-1] if "LEARNER QUESTION:" in question else question
    question = re.sub(r"\s*\(Remember:[^)]*\)", "", question, flags=re.S).strip()[:600]

    # routing step — same heuristics the real router prompt asks for
    if "routing classifier" in system:
        lu = question.lower()
        if "weather" in lu or "temperature" in lu:
            place = "Lagos"
            m = re.search(r"in ([A-Za-z \-']{2,40})", question)
            if m:
                place = m.group(1).strip()
            return json.dumps({"tool": "weather", "arg": place})
        if re.search(r"\b(latest|current|news|price|won|score|today|who is|202\d)\b", lu):
            return json.dumps({"tool": "search", "arg": question[:120]})
        return json.dumps({"tool": "none"})

    is_course = "AI tutor assistant" in system

    # 1) live weather provided (real Open-Meteo output) — relay it
    if "LIVE WEATHER DATA" in user:
        wblock = user.split("LIVE WEATHER DATA (Open-Meteo):", 1)[1]
        wblock = re.split(r"\n\n(?:RECENT CHAT HISTORY|USER QUESTION)", wblock)[0].strip()
        return f"Here's the live weather right now — {wblock}\n\nWant it for anywhere else?\n\n{footer}"

    # 2) course material — extractive answer from the retrieved lessons, naming them
    material = ""
    if "COURSE MATERIAL" in user:
        material = user.split("COURSE MATERIAL (grounding):", 1)[1]
        material = re.split(r"\n\n(?:WEB INFO|RECENT CHAT HISTORY|USER QUESTION|LEARNER QUESTION)", material)[0].strip()
    if material:
        chunks = re.findall(r"\[Lesson: ([^\]]+)\]\n(.+?)(?=\n\[Lesson: |\Z)", material, re.S)
        q_words = _content_words(question)
        lines, seen = [], set()
        # chunks arrive in retrieval order (most similar first) — anchor to that
        for lesson, text in chunks:
            if lesson in seen:
                continue
            text = re.sub(r"^Course:[^.!?]*?(?=Summary:|Concepts:|hook:)", "", text)  # drop the title header only
            text = (text.replace("Summary: ", "").replace("Key points: ", "")
                        .replace("Concepts: ", "Concepts covered: "))
            best = max(_sentences(text) or [""], key=lambda s: _score_sentence(q_words, s))
            if _score_sentence(q_words, best) >= 2:
                seen.add(lesson)
                lines.append(f"From {lesson} — {best}")
            if len(lines) == 2:
                break
        if lines:
            out = "\n\n".join(lines)
            if "WEB INFO" in user and is_course:
                out += "\n\nOutside the course: " + _relay_web(user, footer_ok=False)
            return f"{out}\n\n{footer}"
        if is_course:
            return ("This question is outside the course material — I don't have reliable "
                    f"information on that from these lessons.\n\n{footer}")
        return f"{_canned_answer(question) or prompts_honest()}\n\n{footer}"

    # 3) web results only — relay them; marked outside the course in tutor mode
    if "WEB INFO" in user:
        relay = _relay_web(user, footer_ok=False)
        head = "Outside the course: here's what I found online — " if is_course else "Here's what I found online — "
        return f"{head}{relay}\n\n{footer}"

    # 4) everyday conversational questions — canned evergreen advice
    canned = _canned_answer(question)
    if canned:
        return f"{canned}\n\n{footer}"

    return f"{prompts_honest()}\n\n{footer}"


def prompts_honest() -> str:
    return ("I don't have reliable information on that — I'd rather say so than guess. "
            "Try rephrasing, and for live facts (news, prices, events) make sure the General "
            "tab's web search is reaching the internet.")


def _relay_web(user: str, *, footer_ok: bool) -> str:
    web = user.split("WEB INFO (may be outside the course):", 1)[1]
    web = re.split(r"\n\n(?:RECENT CHAT HISTORY|USER QUESTION|LEARNER QUESTION)", web)[0]
    items = re.findall(r"\[\d+\] ([^\n]+)\n([^\n]+)", web)
    if not items:
        snippets = [s.strip() for s in web.splitlines() if s.strip()][:2]
        return " ".join(snippets) if snippets else "no readable details came back."
    return " ".join(f"{sn.strip()} ({ti.strip()})." for ti, sn in items[:3])


# backwards-compatible private alias
_mock_reply = demo_reply
