"""Feedback storage + admin review queue + persona editing."""
from app import db


def test_feedback_roundtrip(client, admin_headers, capture_llm):
    capture_llm.set_replies('{"tool":"none"}', "An answer.")
    r = client.post("/chat/general", json={"message": "hello there", "history": []},
                    headers={"x-user-id": "f1"})
    mid = r.json()["message_id"]

    fb = client.post("/feedback", json={"message_id": mid, "rating": "down", "comment": "wrong tone"})
    assert fb.status_code == 200 and fb.json()["saved"]

    q = client.get("/admin/review", headers=admin_headers)
    assert q.status_code == 200
    items = q.json()["items"]
    assert any(i["message_id"] == mid and i["comment"] == "wrong tone" for i in items)


def test_review_queue_contains_question_and_chunks(client, admin_headers):
    # course answers log retrieved chunks for the review queue
    r = client.post("/ingest", json={
        "course_id": "test-review", "lesson_title": "Day 9: Review lesson",
        "text": "Neural plasticity is the brain's ability to reorganise itself. " * 40,
    }, headers=admin_headers)
    assert r.status_code == 200

    cr = client.post("/chat/course", json={
        "message": "What is neural plasticity?", "course_id": "test-review",
        "tutor_id": "ayo", "history": [],
    }, headers={"x-user-id": "f2"}).json()
    client.post("/feedback", json={"message_id": cr["message_id"], "rating": "down"})

    items = client.get("/admin/review", headers=admin_headers).json()["items"]
    mine = [i for i in items if i["message_id"] == cr["message_id"]]
    assert mine and mine[0]["question"] == "What is neural plasticity?"
    assert isinstance(mine[0]["retrieved"], list)


def test_admin_persona_edit(client, admin_headers):
    p = client.patch("/admin/personas/zainab",
                     json={"tone": "Calm, methodical, systems-first — with a career lens (edited)"},
                     headers=admin_headers)
    assert p.status_code == 200
    assert "edited" in p.json()["tutor"]["tone"]
    # unauthed rejected
    assert client.patch("/admin/personas/zainab", json={"tone": "x"}).status_code in (401, 403)
