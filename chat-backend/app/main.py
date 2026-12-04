"""Uneek Academy chat backend — FastAPI.

Run: uvicorn app.main:app --host 0.0.0.0 --port 8000
"""
import logging
import time

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from . import db
from .config import settings
from .rate_limit import allow
from .routers import admin, chat, feedback, ingest

logging.basicConfig(level=getattr(logging, settings.log_level.upper(), logging.INFO))
# never log headers/keys
logging.getLogger("httpx").setLevel(logging.WARNING)
log = logging.getLogger("chat")

app = FastAPI(title="Uneek Academy Chat Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # the Next.js app proxies through /api/chat/*; tighten in production
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def rate_limit_middleware(request: Request, call_next):
    if request.url.path.startswith(("/chat", "/ingest", "/feedback")):
        user_id = request.headers.get("x-user-id", "") or request.client.host if request.client else "anon"
        if not allow(user_id[:128]):
            from fastapi.responses import JSONResponse

            return JSONResponse(status_code=429, content={"detail": "rate limit exceeded — try again in a minute"})
    return await call_next(request)


@app.on_event("startup")
def startup() -> None:
    seeded = db.seed_personas()
    log.info("chat backend up — personas seeded: %d (llm_mock=%s, embeddings=%s)",
             seeded, settings.llm_mock, settings.embedding_provider)
    if settings.auto_ingest:
        import threading

        threading.Thread(target=_auto_ingest, name="auto-ingest", daemon=True).start()


def _auto_ingest() -> None:
    """Fresh deploys (empty vector store) load the course corpus automatically."""
    import json
    import os

    from . import rag

    corpus = os.path.join(os.path.dirname(__file__), "..", "data", "course_content.json")
    try:
        if rag.count() > 0:
            return
        if not os.path.isfile(corpus):
            log.warning("auto-ingest: data/course_content.json missing — course chat has no material")
            return
        with open(corpus, encoding="utf-8") as fh:
            data = json.load(fh)
        units = data.get("units", data) if isinstance(data, dict) else data
        for u in units:
            rag.ingest_lesson(u["course_id"], u["lesson_title"], u.get("text", ""), source_url=u.get("source_url"))
        log.info("auto-ingest: loaded %d units into the vector store", len(units))
    except Exception as e:  # noqa: BLE001 — never block startup
        log.warning("auto-ingest failed: %s", e)


@app.get("/health")
def health() -> dict:
    return {
        "ok": True,
        "llm_configured": bool(settings.llm_model) and (bool(settings.llm_api_key) or settings.llm_mock),
        "llm_mock": settings.llm_mock,
        "embedding_provider": settings.embedding_provider,
        "search_provider": settings.search_provider,
    }


app.include_router(chat.router)
app.include_router(ingest.router)
app.include_router(feedback.router)
app.include_router(admin.router)
