"""POST /feedback — thumbs up/down with optional comment."""
from fastapi import APIRouter

from .. import db
from ..schemas import FeedbackRequest, FeedbackResponse

router = APIRouter()


@router.post("/feedback", response_model=FeedbackResponse)
def feedback(req: FeedbackRequest) -> FeedbackResponse:
    saved = db.save_feedback(req.message_id, req.rating, req.comment)
    return FeedbackResponse(ok=True, saved=saved)
