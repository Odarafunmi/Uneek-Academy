"""POST /ingest — admin-only content ingestion (JSON text or PDF/transcript upload).

Accepts BOTH shapes at the same endpoint:
- application/json       -> {course_id, lesson_title, text, source_url?}
- multipart/form-data    -> course_id, lesson_title, file (.pdf/.txt/.md/.vtt/.srt), source_url?
"""
import logging
import re
from typing import Optional

from fastapi import APIRouter, Depends, Header, HTTPException, Request
from pydantic import ValidationError

from .. import rag
from ..config import settings
from ..schemas import IngestResponse, IngestTextRequest

log = logging.getLogger("chat.ingest")
router = APIRouter()


def require_admin(authorization: str = Header(default="")) -> None:
    if not settings.admin_token:
        raise HTTPException(status_code=503, detail="ADMIN_TOKEN is not configured")
    if authorization != f"Bearer {settings.admin_token}":
        raise HTTPException(status_code=401, detail="admin token required")


@router.post("/ingest", response_model=IngestResponse, dependencies=[Depends(require_admin)])
async def ingest(request: Request) -> IngestResponse:
    ctype = request.headers.get("content-type", "")

    if ctype.startswith("application/json"):
        try:
            payload = IngestTextRequest(**(await request.json()))
        except (ValidationError, ValueError):
            raise HTTPException(status_code=422, detail="invalid JSON payload — expected {course_id, lesson_title, text}")
        n = rag.ingest_lesson(payload.course_id, payload.lesson_title, payload.text, source_url=payload.source_url)
        return IngestResponse(chunks_ingested=n, course_id=payload.course_id, lesson_title=payload.lesson_title)

    if ctype.startswith("multipart/form-data"):
        form = await request.form()
        course_id = str(form.get("course_id") or "")
        lesson_title = str(form.get("lesson_title") or "")
        source_url = str(form.get("source_url") or "") or None
        file = form.get("file")
        if not course_id or not lesson_title or file is None:
            raise HTTPException(status_code=422, detail="course_id, lesson_title and file are required")
        raw = await file.read()  # type: ignore[union-attr]
        name = (getattr(file, "filename", "") or "").lower()
        if name.endswith(".pdf"):
            text = _pdf_to_text(raw)
        else:
            text = raw.decode("utf-8", errors="replace")
        if name.endswith((".vtt", ".srt")):
            text = _strip_timestamps(text)
        n = rag.ingest_lesson(course_id, lesson_title, text, source_url=source_url)
        return IngestResponse(chunks_ingested=n, course_id=course_id, lesson_title=lesson_title)

    raise HTTPException(status_code=415, detail="use application/json or multipart/form-data")


def _pdf_to_text(raw: bytes) -> str:
    try:
        import io

        from pypdf import PdfReader  # type: ignore

        reader = PdfReader(io.BytesIO(raw))
        return "\n".join((page.extract_text() or "") for page in reader.pages)
    except ImportError:
        raise HTTPException(status_code=500, detail="pypdf is not installed — pip install pypdf")
    except Exception as e:  # noqa: BLE001
        raise HTTPException(status_code=422, detail=f"could not read PDF: {e}")


def _strip_timestamps(text: str) -> str:
    t = re.sub(r"^\d{2}:\d{2}:\d{2}[.,]\d{3}\s+-->\s+\d{2}:\d{2}:\d{2}[.,]\d{3}.*$", "", text, flags=re.M)
    t = re.sub(r"^\d+$", "", t, flags=re.M)
    return re.sub(r"\n{2,}", "\n", t).strip()
