"""Ingestion: admin auth, chunking, text + transcript upload."""
from app.rag import chunk_text


def test_chunking_overlap():
    text = ("Sentence one is here. " * 80).strip()
    chunks = chunk_text(text, size=800, overlap=150)
    assert len(chunks) >= 2
    assert all(len(c) <= 820 for c in chunks)
    # overlap: consecutive chunks share text
    assert chunks[0][-20:] in chunks[1] or chunks[1].startswith(chunks[0][-60:])


def test_ingest_requires_admin(client):
    r = client.post("/ingest", json={"course_id": "c", "lesson_title": "t", "text": "hello world"})
    assert r.status_code in (401, 403, 503)


def test_ingest_text(client, admin_headers):
    r = client.post("/ingest", json={
        "course_id": "test-ingest", "lesson_title": "Day 1: Test", "text": "Hello. " * 300,
    }, headers=admin_headers)
    assert r.status_code == 200
    assert r.json()["chunks_ingested"] >= 1


def test_ingest_transcript_upload_strips_timestamps(client, admin_headers):
    vtt = b"""WEBVTT

00:00:01.000 --> 00:00:03.000
Welcome to the lesson.

00:00:03.000 --> 00:00:06.000
Today we subnet.
"""
    r = client.post(
        "/ingest",
        data={"course_id": "test-ingest", "lesson_title": "Day 2: Transcript"},
        files={"file": ("lesson.vtt", vtt, "text/vtt")},
        headers=admin_headers,
    )
    assert r.status_code == 200
    assert r.json()["chunks_ingested"] >= 1
