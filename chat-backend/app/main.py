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
