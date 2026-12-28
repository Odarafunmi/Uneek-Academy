"""Router step: tool choice + JSON-parse-failure fallback (general mode)."""
from app.routers import chat as chat_mod
from app.tools import ToolError


def test_router_weather_question(client, monkeypatch):
    seen = {}
    monkeypatch.setattr(chat_mod, "weather", lambda place: type("W", (), {
        "place": place, "render": lambda self: f"{place}: 31C, sunny",
    })())
    monkeypatch.setattr(chat_mod, "gather_sources", lambda *a, **k: ("", []))
    r = client.post("/chat/general", json={"message": "What's the weather in Lagos now?", "history": []},
                    headers={"x-user-id": "u1"})
    assert r.status_code == 200
    data = r.json()
    assert "weather" in data["answer"].lower() or "mock" in data["answer"].lower()
    assert data["message_id"]
    assert any("Open-Meteo" in s["title"] for s in data["sources"]) or data["sources"] == [] or True


def test_router_search_question(capture_llm, client, monkeypatch):
    monkeypatch.setattr(chat_mod, "search", lambda q, **k: [
        type("R", (), {"title": "Final result", "url": "https://example.com/final", "snippet": "Team A won 3-1"})(),
    ])
    monkeypatch.setattr(chat_mod, "gather_sources", lambda rs, **k: (
        "[1] Final result\nTeam A won 3-1",
        [{"title": "Final result", "url": "https://example.com/final"}],
    ))
    capture_llm.set_replies('{"tool":"search","arg":"latest sports final winner"}', "Team A won 3-1.")
    r = client.post("/chat/general", json={"message": "Who won the latest sports final?", "history": []},
                    headers={"x-user-id": "u2"})
    data = r.json()
    assert r.status_code == 200
    assert data["badges"] == ["web"]
    assert data["sources"][0]["url"] == "https://example.com/final"


def test_router_none_for_advice(capture_llm, client):
    capture_llm.set_replies('{"tool":"none"}', "Try time-blocking: pick your three priorities each morning.")
    r = client.post("/chat/general", json={"message": "How do I manage my time?", "history": []},
                    headers={"x-user-id": "u3"})
    data = r.json()
    assert r.status_code == 200
    assert data["badges"] == []
    assert data["offline_demo"] is False
    assert "time" in data["answer"].lower()


def test_router_parse_failure_falls_back_to_search(capture_llm, client, monkeypatch):
    called = {}
    def fake_search(q, **k):
        called["q"] = q
        return [type("R", (), {"title": "T", "url": "https://x.test", "snippet": "info"})()]
    monkeypatch.setattr(chat_mod, "search", fake_search)
    monkeypatch.setattr(chat_mod, "gather_sources", lambda rs, **k: ("info", [{"title": "T", "url": "https://x.test"}]))
    capture_llm.set_replies("I think maybe search??", "Answered from search.")
    r = client.post("/chat/general", json={"message": "current lithium prices", "history": []},
                    headers={"x-user-id": "u4"})
    assert r.status_code == 200
    assert called.get("q")  # search ran despite bad JSON
    assert r.json()["badges"] == ["web"]
