"""Course mode: RAG grounding, lesson naming, web fallback labels, honesty, personas."""
import pytest

from app import rag
from app.routers import chat as chat_mod

COURSE = "test-course-rag"

LESSON_A = """Day 3: Subnetting by Hand.
Summary: Subnetting splits one network into smaller networks by borrowing host bits.
Concepts: subnet mask, CIDR, network address, broadcast address, usable hosts.
To subnet a /24 into four equal parts, borrow two host bits: the mask becomes /26 and the four
networks are .0, .64, .128 and .192. Each has 62 usable host addresses."""

LESSON_B = """Day 7: DNS in the Web Request.
Summary: DNS translates names to IP addresses through a chain of resolvers and authoritative servers.
Concepts: resolver, authoritative server, A record, TTL, caching."""


@pytest.fixture(autouse=True)
def seed_store(clean_course_store):
    clean_course_store(COURSE)
    rag.ingest_lesson(COURSE, "Day 3: Subnetting by Hand", LESSON_A, source_url="/app/courses/test/day/3")
    rag.ingest_lesson(COURSE, "Day 7: DNS in the Web Request", LESSON_B, source_url="/app/courses/test/day/7")
    yield
    rag.delete_course(COURSE)


def test_answer_from_course_material_names_lesson(capture_llm, client):
    capture_llm.set_replies("From Day 3: Subnetting by Hand — borrow two host bits for a /26...")
    r = client.post("/chat/course", json={
        "message": "How do I split a /24 into four subnets?",
        "course_id": COURSE, "tutor_id": "zainab", "history": [],
    }, headers={"x-user-id": "s1"})
    data = r.json()
    assert r.status_code == 200
    assert data["badges"] == ["course"]
    assert any("Subnetting" in l for l in data["used_lessons"])
    assert data["persona_label"] == "AI assistant in the style of Zainab"
    assert data["offline_demo"] is False
    # the prompt told it to name lessons and gave the material
    user_block = capture_llm.user_of()
    assert "COURSE MATERIAL" in user_block and "Day 3: Subnetting by Hand" in user_block
    assert "name the lesson" in capture_llm.system_of() or "name the lesson" in user_block.lower()


def test_uncovered_question_uses_web_and_marks_outside_course(capture_llm, client, monkeypatch):
    monkeypatch.setattr(chat_mod, "search", lambda q, **k: [
        type("R", (), {"title": "Space news", "url": "https://space.test/x", "snippet": "Mars sample return delayed"})(),
    ])
    monkeypatch.setattr(chat_mod, "gather_sources", lambda rs, **k: (
        "[1] Space news\nMars sample return delayed",
        [{"title": "Space news", "url": "https://space.test/x"}],
    ))
    rag.delete_course(COURSE)  # nothing retrievable -> weak
    capture_llm.set_replies(
        "Brief answer... Outside the course: the Mars sample return has been delayed (source: Space news).")
    r = client.post("/chat/course", json={
        "message": "What is the latest news on the Mars sample return mission?",
        "course_id": COURSE, "tutor_id": "zainab", "history": [],
    }, headers={"x-user-id": "s2"})
    data = r.json()
    assert data["badges"] == ["web"]
    assert data["sources"] and data["sources"][0]["url"] == "https://space.test/x"
    user_block = capture_llm.user_of()
    assert "WEB INFO" in user_block and "Outside the course" in user_block


def test_no_answer_anywhere_is_honest(client, monkeypatch):
    monkeypatch.setattr(chat_mod, "search", lambda q, **k: [])
    monkeypatch.setattr(chat_mod, "gather_sources", lambda rs, **k: ("", []))
    rag.delete_course(COURSE)
    r = client.post("/chat/course", json={
        "message": "What is the airspeed velocity of an unladen swallow?",
        "course_id": COURSE, "tutor_id": "zainab", "history": [],
    }, headers={"x-user-id": "s3"})
    assert r.status_code == 200
    assert "I don't have reliable information" in r.json()["answer"]


def test_switching_tutor_changes_style_label_not_facts(capture_llm, client):
    capture_llm.set_replies("From Day 3: Subnetting by Hand — borrow two host bits...", "From Day 3: same facts.")
    a = client.post("/chat/course", json={
        "message": "How do I subnet?", "course_id": COURSE, "tutor_id": "zainab", "history": [],
    }, headers={"x-user-id": "s4"}).json()
    b = client.post("/chat/course", json={
        "message": "How do I subnet?", "course_id": COURSE, "tutor_id": "ada", "history": [],
    }, headers={"x-user-id": "s4"}).json()
    assert a["persona_label"] == "AI assistant in the style of Zainab"
    assert b["persona_label"] == "AI assistant in the style of Coach Ada"
    # facts come from the same material both times
    assert a["used_lessons"] == b["used_lessons"]


def test_history_is_sent_for_followups(capture_llm, client):
    capture_llm.set_replies("From Day 7: DNS stands for Domain Name System...")
    client.post("/chat/course", json={
        "message": "What is DNS?", "course_id": COURSE, "tutor_id": "zainab",
        "history": [{"role": "user", "content": "What is DNS?"}, {"role": "assistant", "content": "From Day 7..."}],
    }, headers={"x-user-id": "s5"})
    user_block = capture_llm.user_of()
    assert "RECENT CHAT HISTORY" in user_block
