"""Admin: review queue (thumbs-down with question + retrieved chunks) and persona editing."""
import json
from typing import Dict

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from .. import db
from .ingest import require_admin

router = APIRouter()


class PersonaPatch(BaseModel):
    name: str | None = None
    title: str | None = None
    tone: str | None = None
    system_prompt: str | None = None
    language: str | None = None
    greeting: str | None = None


@router.get("/admin/review", dependencies=[Depends(require_admin)])
def review() -> Dict:
    """Thumbs-down answers joined with the question and the retrieved chunks that produced them."""
    return {"items": db.review_queue()}


@router.get("/admin/review/page", dependencies=[Depends(require_admin)])
def review_page() -> str:
    """Tiny built-in HTML view of the review queue (no extra frontend needed)."""
    items = db.review_queue()
    rows = "".join(
        f"<tr><td>{i.get('mode','')}</td><td>{i.get('course_id','')}</td>"
        f"<td>{(i.get('question') or '')[:200]}</td><td>{(i.get('answer') or '')[:300]}</td>"
        f"<td>{len(i.get('retrieved') or [])} chunks</td><td>{i.get('comment') or ''}</td></tr>"
        for i in items
    )
    return (
        "<html><head><meta charset='utf-8'><title>Uneek chat — review queue</title></head>"
        "<body style='font-family:system-ui;margin:2rem'>"
        "<h1>Thumbs-down review queue</h1>"
        "<p>Fix or add course content for these, then re-ingest.</p>"
        "<table border=1 cellpadding=6 style='border-collapse:collapse'>"
        "<tr><th>Mode</th><th>Course</th><th>Question</th><th>Answer</th><th>Retrieved</th><th>Comment</th></tr>"
        f"{rows}</table></body></html>"
    )


@router.get("/admin/personas", dependencies=[Depends(require_admin)])
def personas() -> Dict:
    return {"tutors": db.list_personas()}


@router.patch("/admin/personas/{tutor_id}", dependencies=[Depends(require_admin)])
def patch_persona(tutor_id: str, patch: PersonaPatch) -> Dict:
    fields = {k: v for k, v in patch.model_dump().items() if v is not None}
    if not db.update_persona(tutor_id, fields):
        raise HTTPException(status_code=404, detail="tutor not found or nothing to update")
    return {"ok": True, "tutor": db.get_persona(tutor_id)}
