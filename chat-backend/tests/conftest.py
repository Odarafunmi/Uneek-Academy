"""Shared fixtures: isolated temp DB + chroma, mock LLM, TestClient."""
import os
import sys
import tempfile

import pytest

# environment must be set before importing the app
_TMP = tempfile.mkdtemp(prefix="uneek-chat-test-")
os.environ["DB_PATH"] = os.path.join(_TMP, "chat.db")
os.environ["CHROMA_DIR"] = os.path.join(_TMP, "chroma")
os.environ["EMBEDDING_PROVIDER"] = "hash"
os.environ["LLM_MOCK"] = "1"
os.environ["ADMIN_TOKEN"] = "test-admin-token"
os.environ["RATE_LIMIT_PER_MIN"] = "1000"
os.environ["AUTO_INGEST"] = "0"
os.environ["CACHE_TTL_S"] = "300"

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from fastapi.testclient import TestClient  # noqa: E402

from app.main import app  # noqa: E402
from app import db, rag  # noqa: E402


@pytest.fixture(scope="session")
def client():
    db.seed_personas(os.path.join(os.path.dirname(__file__), "..", "seed_personas.json"))
    return TestClient(app)


@pytest.fixture()
def admin_headers():
    return {"Authorization": "Bearer test-admin-token"}


@pytest.fixture()
def clean_course_store():
    """fresh-ish store marker per test using a unique course id"""
    def _mk(course_id: str):
        rag.delete_course(course_id)
        return course_id
    return _mk


@pytest.fixture()
def capture_llm(monkeypatch):
    """Spy on the LLM: returns scripted replies and records the messages sent."""
    from app.routers import chat as chat_mod
    from app.config import settings

    # This fixture scripts a real provider response, so do not label it as the
    # globally enabled mock provider used by the other tests.
    monkeypatch.setattr(settings, "llm_mock", False)

    calls = []
    replies = []

    def fake(messages, *, temperature=None, json_mode=False, max_tokens=1200):
        calls.append({"messages": messages, "json_mode": json_mode, "temperature": temperature})
        if replies:
            return replies.pop(0)
        # default: behave like the mock provider
        from app.llm import _mock_reply
        return _mock_reply(messages, json_mode=json_mode)

    monkeypatch.setattr(chat_mod, "chat_completion", fake)

    class Spy:
        def set_replies(self, *texts):
            replies.clear()
            replies.extend(texts)

        @property
        def calls(self):
            return calls

        def system_of(self, i=-1):
            return calls[i]["messages"][0]["content"]

        def user_of(self, i=-1):
            return calls[i]["messages"][-1]["content"]

    return Spy()
