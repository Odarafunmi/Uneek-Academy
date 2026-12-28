"""Pydantic request/response models."""
from typing import List, Literal, Optional
from pydantic import BaseModel, Field


class HistoryMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class GeneralChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    history: List[HistoryMessage] = []
    user_id: str = Field(default="anonymous", max_length=128)


class CourseChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    course_id: str = Field(min_length=1, max_length=64)
    tutor_id: str = Field(default="assistant", max_length=64)
    history: List[HistoryMessage] = []
    user_id: str = Field(default="anonymous", max_length=128)


class IngestTextRequest(BaseModel):
    course_id: str = Field(min_length=1, max_length=64)
    lesson_title: str = Field(min_length=1, max_length=300)
    text: str = Field(min_length=1)
    source_url: Optional[str] = None


class FeedbackRequest(BaseModel):
    message_id: str = Field(min_length=1, max_length=64)
    rating: Literal["up", "down"]
    comment: Optional[str] = Field(default=None, max_length=2000)


class Source(BaseModel):
    title: str
    url: str


class ChatResponse(BaseModel):
    message_id: str
    answer: str
    sources: List[Source] = []
    used_lessons: List[str] = []
    badges: List[Literal["course", "web"]] = []
    persona_label: Optional[str] = None
    # True whenever any part of the answer came from the built-in demo engine.
    # The frontend also sets this for its own fallback when the backend is unreachable.
    offline_demo: bool = False


class IngestResponse(BaseModel):
    chunks_ingested: int
    course_id: str
    lesson_title: str


class FeedbackResponse(BaseModel):
    ok: bool
    saved: bool
