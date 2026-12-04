"""OpenAI-compatible chat LLM client with timeout, retry, JSON mode and a mock provider.

The endpoint is configured by LLM_BASE_URL / LLM_API_KEY / LLM_MODEL so providers can be
swapped (local Ollama, Groq, OpenRouter free models, HF Inference) without code changes.
API keys are never logged.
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


def _headers() -> Dict[str, str]:
    h = {"Content-Type": "application/json"}
    if settings.llm_api_key:
        h["Authorization"] = f"Bearer {settings.llm_api_key}"
    return h


def _url() -> str:
    base = settings.llm_base_url.rstrip("/")
    # accept both http://host:11434 and http://host:11434/v1
    if not base.endswith("/v1"):
        base += "/v1"
    return base + "/chat/completions"


def chat_completion(
    messages: List[Dict[str, str]],
    *,
    temperature: Optional[float] = None,
    json_mode: bool = False,
    max_tokens: int = 1200,
) -> str:
    """Returns the assistant text. Raises LLMError after retries are exhausted."""
    if settings.llm_mock:
        return _mock_reply(messages, json_mode=json_mode)

    body: Dict[str, Any] = {
        "model": settings.llm_model,
        "messages": messages,
        "temperature": settings.llm_temperature if temperature is None else temperature,
        "max_tokens": max_tokens,
    }
    if json_mode:
        body["response_format"] = {"type": "json_object"}

    last_err: Optional[Exception] = None
    for attempt in range(settings.llm_retries + 1):
        try:
            with httpx.Client(timeout=settings.llm_timeout_s) as client:
                r = client.post(_url(), headers=_headers(), json=body)
            if r.status_code == 400 and json_mode:
                # some providers reject response_format — retry without it
                body.pop("response_format", None)
                r = httpx.post(_url(), headers=_headers(), json=body, timeout=settings.llm_timeout_s)
            r.raise_for_status()
            data = r.json()
            text = data["choices"][0]["message"]["content"]
            if not isinstance(text, str) or not text.strip():
                raise LLMError("empty completion")
            return text.strip()
        except Exception as e:  # noqa: BLE001 — retry then surface
            last_err = e
            if attempt < settings.llm_retries:
                time.sleep(0.6 * (attempt + 1))
    raise LLMError(f"LLM call failed after retries: {last_err}")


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
# Mock provider — deterministic, offline. For UI development and tests only;
# every mock answer is clearly labelled so it can never be mistaken for real.
# --------------------------------------------------------------------------

def _mock_reply(messages: List[Dict[str, str]], *, json_mode: bool) -> str:
    system = " ".join(m.get("content", "") for m in messages if m.get("role") == "system")
    user = next((m.get("content", "") for m in reversed(messages) if m.get("role") == "user"), "")
    if "routing classifier" in system:
        lu = user.lower()
        if "weather" in lu or "temperature" in lu:
            place = "Lagos"
            m = re.search(r"in ([A-Za-z \-']{2,40})", user)
            if m:
                place = m.group(1).strip()
            return json.dumps({"tool": "weather", "arg": place})
        if re.search(r"\b(latest|current|news|price|won|score|today|who is|202\d)\b", lu):
            return json.dumps({"tool": "search", "arg": user.strip()[:120]})
        return json.dumps({"tool": "none"})
    # answer-shaped replies: grounded in any provided material, else honest no-answer
    has_material = "COURSE MATERIAL" in system or "COURSE MATERIAL" in user
    has_web = "WEB INFO" in user
    if has_material or has_web:
        anchor = "the course material" if has_material else "the web results"
        return (
            f"[mock LLM — set LLM_BASE_URL/LLM_MODEL for real answers] "
            f"Based on {anchor}: {user.splitlines()[-1][:160]} … "
            f"(This is a deterministic mock response used for development and tests.)"
        )
    return (
        "[mock LLM — set LLM_BASE_URL/LLM_MODEL for real answers] "
        "I don't have reliable information on that. "
        "(This is a deterministic mock response used for development and tests.)"
    )
