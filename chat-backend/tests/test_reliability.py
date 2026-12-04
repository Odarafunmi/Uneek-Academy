"""Reliability: rate limiting, LLM failure -> labelled demo answer, tool caching, weather failure honesty."""
from app import tools
from app.routers import chat as chat_mod


def test_rate_limit(client, monkeypatch):
    monkeypatch.setattr("app.rate_limit.settings.rate_limit_per_min", 3)
    import app.rate_limit as rl
    rl._hits.clear()
    codes = []
    for i in range(5):
        r = client.post("/chat/general", json={"message": "hi", "history": []},
                        headers={"x-user-id": "rl-user"})
        codes.append(r.status_code)
    assert 429 in codes


def test_llm_failure_degrades_to_labeled_demo(client, monkeypatch):
    def boom(*a, **k):
        from app.llm import LLMError
        raise LLMError("down")
    monkeypatch.setattr(chat_mod, "chat_completion", boom)
    r = client.post("/chat/general", json={"message": "hello", "history": []},
                    headers={"x-user-id": "x1"})
    assert r.status_code == 200  # chat keeps working — never a dead box
    answer = r.json()["answer"].lower()
    assert "demo answer" in answer  # clearly labelled
    assert "unavailable" in answer  # honest about the live AI being down


def test_search_cache_hits_once(monkeypatch):
    calls = {"n": 0}

    def fake_ddg(query, n):
        calls["n"] += 1
        return [tools.SearchResult(title="T", url="https://x.test", snippet="s")]

    monkeypatch.setattr(tools, "_search_ddg", fake_ddg)
    tools._search_cache._store.clear()
    tools.search("cache me", max_results=3)
    tools.search("cache me", max_results=3)
    assert calls["n"] == 1  # second call served from the TTL cache


def test_tools_ttl_cache_direct():
    c = tools._TTLCache(ttl_s=60)
    c.set("k", [1, 2])
    assert c.get("k") == [1, 2]
    c2 = tools._TTLCache(ttl_s=0.0)
    c2.set("k", 1)
    import time as _t
    _t.sleep(0.01)
    assert c2.get("k") is None


def test_weather_failure_is_honest(client, monkeypatch, capture_llm):
    def boom(place):
        raise tools.ToolError("weather unavailable")
    monkeypatch.setattr(chat_mod, "weather", boom)
    capture_llm.set_replies(
        '{"tool":"weather","arg":"Lagos"}',
        "Live weather is unavailable right now — I can't fetch current conditions.")
    r = client.post("/chat/general", json={"message": "weather in Lagos?", "history": []},
                    headers={"x-user-id": "w1"})
    assert r.status_code == 200
    assert "unavailable" in r.json()["answer"].lower()
