"""POST /chat/general and POST /chat/course — the two chat modes."""
import logging
from typing import List, Optional, Tuple

from fastapi import APIRouter, Header, HTTPException

from .. import db, prompts, rag
from ..config import settings
from ..llm import LLMError, chat_completion, demo_reply, parse_json_reply
from ..schemas import (
    ChatResponse,
    CourseChatRequest,
    GeneralChatRequest,
    HistoryMessage,
    Source,
)
from ..tools import ToolError, gather_sources, search, weather

log = logging.getLogger("chat.api")
router = APIRouter()


def _history_text(history: List[HistoryMessage], max_turns: int = 12) -> str:
    turns = history[-max_turns:]
    return "\n".join(f"{m.role}: {m.content}" for m in turns)


def _messages_for_llm(history: List[HistoryMessage], system: str, user_content: str) -> List[dict]:
    msgs = [{"role": "system", "content": system}]
    for m in history[-12:]:
        msgs.append({"role": m.role, "content": m.content})
    msgs.append({"role": "user", "content": user_content})
    return msgs


# --------------------------------------------------------------------------
# General mode
# --------------------------------------------------------------------------

@router.post("/chat/general", response_model=ChatResponse)
def chat_general(req: GeneralChatRequest, x_user_id: str = Header(default="")) -> ChatResponse:
    user_id = (x_user_id or req.user_id or "anonymous")[:128]
    message_id = db.new_message_id()

    # 1) Router step — JSON tool choice. Parse failure falls back to search.
    tool, arg = "none", ""
    demo_used = settings.llm_mock
    try:
        route_raw = chat_completion(
            [
                {"role": "system", "content": prompts.ROUTER_SYSTEM},
                {"role": "user", "content": req.message},
            ],
            temperature=0.0,
            json_mode=True,
            max_tokens=120,
        )
        parsed = parse_json_reply(route_raw) or {}
        t = str(parsed.get("tool", "none")).lower()
        if t in ("weather", "search", "none"):
            tool, arg = t, str(parsed.get("arg", ""))[:200]
        else:
            tool = "search"
            arg = req.message
    except LLMError:
        demo_used = True
        log.warning("LLM unavailable — using the built-in demo router")
        route_raw = demo_reply(
            [
                {"role": "system", "content": prompts.ROUTER_SYSTEM},
                {"role": "user", "content": req.message},
            ],
            json_mode=True,
            reason="unavailable",
        )
    if not parse_json_reply(route_raw) and tool == "none":
        tool, arg = "search", req.message  # JSON parsing failed -> fall back to search

    # 2) Run the tool
    sources: List[Source] = []
    web_info = ""
    badge: Optional[str] = None
    if tool == "weather":
        try:
            report = weather(arg or "Lagos")
            web_info = f"LIVE WEATHER DATA (Open-Meteo):\n{report.render()}"
            sources = [Source(title=f"Live weather — Open-Meteo ({report.place})", url="https://open-meteo.com")]
            badge = "web"
        except ToolError:
            web_info = "LIVE WEATHER UNAVAILABLE right now (the weather service could not be reached)."
    elif tool == "search":
        try:
            results = search(arg or req.message)
            web_info, src_dicts = gather_sources(results)
            sources = [Source(title=s["title"], url=s["url"]) for s in src_dicts if s.get("url")]
            badge = "web"
            if not web_info:
                web_info = "SEARCH RETURNED NO READABLE RESULTS — say that live information is unavailable; do not guess."
        except ToolError:
            web_info = "LIVE SEARCH UNAVAILABLE right now. Say that live information is unavailable; do not guess."

    # 3) Final answer — grounded in tool results when a tool ran
    user_block = req.message
    if web_info:
        user_block = f"{prompts.build_user_context('', web_info, _history_text(req.history))}\n\nUSER QUESTION: {req.message}"
    else:
        if req.history:
            user_block = f"{prompts.build_user_context('', '', _history_text(req.history))}\n\nUSER QUESTION: {req.message}"
    try:
        answer = chat_completion(
            _messages_for_llm(req.history, prompts.GENERAL_SYSTEM, user_block),
            temperature=settings.llm_temperature,
        )
    except LLMError:
        demo_used = True
        log.warning("LLM unavailable — serving labelled demo answer (general)")
        answer = demo_reply(
            _messages_for_llm(req.history, prompts.GENERAL_SYSTEM, user_block),
            json_mode=False,
            reason="unavailable",
        )

    db.log_message(message_id, user_id, "general", None, None, req.message, answer, [])
    db.add_history(user_id, "general", None, None, "user", req.message)
    db.add_history(user_id, "general", None, None, "assistant", answer, message_id)

    return ChatResponse(
        message_id=message_id,
        answer=answer,
        sources=sources,
        badges=[badge] if badge else [],
        persona_label="Nova — everyday AI assistant",
        offline_demo=demo_used,
    )


# --------------------------------------------------------------------------
# Course mode
# --------------------------------------------------------------------------

@router.post("/chat/course", response_model=ChatResponse)
def chat_course(req: CourseChatRequest, x_user_id: str = Header(default="")) -> ChatResponse:
    user_id = (x_user_id or req.user_id or "anonymous")[:128]
    message_id = db.new_message_id()

    persona = db.get_persona(req.tutor_id) or db.get_persona("assistant")
    if not persona:
        raise HTTPException(status_code=404, detail="tutor not found")
    tutor_name = persona["name"]

    # 1) Retrieve course material
    chunks = rag.retrieve(req.course_id, req.message, k=settings.retrieve_k)
    weak = (not chunks) or rag.best_similarity(chunks) < rag.min_similarity()

    material = "\n\n".join(
        f"[Lesson: {c['lesson_title']}]\n{c['text']}" for c in chunks if c["text"]
    )
    # the lessons the answer was grounded in (top retrievals); the threshold gates the
    # web fallback below, not the naming
    used_lessons = list(
        dict.fromkeys(c["lesson_title"] for c in chunks if c["lesson_title"])
    )[:3]

    # 2) Weak/missing match -> web search as well, clearly marked later
    web_info = ""
    sources: List[Source] = []
    search_failed = False
    if weak:
        try:
            results = search(req.message)
            web_info, src_dicts = gather_sources(results)
            sources = [Source(title=s["title"], url=s["url"]) for s in src_dicts if s.get("url")]
        except ToolError:
            search_failed = True

    badges: List[str] = []
    if material:
        badges.append("course")
    if web_info:
        badges.append("web")

    demo_used = settings.llm_mock
    if not material and not web_info:
        # Neither source has anything — this is a local honest fallback, not a
        # live model response, so provenance must fail closed in the UI.
        demo_used = True
        answer = (
            "Live search is unavailable right now. " + prompts.HONEST_NO_ANSWER
            if search_failed else prompts.HONEST_NO_ANSWER
        )
    else:
        system = prompts.course_system(
            tutor_name,
            persona.get("system_prompt", "") + f"\n\nTeaching style/tone: {persona.get('tone', '')}",
        )
        user_block = prompts.build_user_context(material, web_info, _history_text(req.history))
        user_block += f"\n\nLEARNER QUESTION: {req.message}"
        if material and not web_info:
            user_block += "\n\n(Remember: name the lesson(s) you used, e.g. 'From Lesson 3: ...'.)"
        elif web_info:
            user_block += "\n\n(Remember: mark web-derived parts explicitly as 'Outside the course: ...'.)"
        try:
            answer = chat_completion(
                _messages_for_llm(req.history, system, user_block),
                temperature=settings.llm_temperature,
            )
        except LLMError:
            demo_used = True
            log.warning("LLM unavailable — serving labelled demo answer (course)")
            answer = demo_reply(
                _messages_for_llm(req.history, system, user_block),
                json_mode=False,
                reason="unavailable",
            )

    db.log_message(message_id, user_id, "course", req.course_id, req.tutor_id, req.message, answer,
                   [{"lesson_title": c["lesson_title"], "similarity": c["similarity"], "text": c["text"][:400]} for c in chunks])
    db.add_history(user_id, "course", req.course_id, req.tutor_id, "user", req.message)
    db.add_history(user_id, "course", req.course_id, req.tutor_id, "assistant", answer, message_id)

    return ChatResponse(
        message_id=message_id,
        answer=answer,
        sources=sources,
        used_lessons=used_lessons,
        badges=badges,
        persona_label=f"AI assistant in the style of {tutor_name}",
        offline_demo=demo_used,
    )
