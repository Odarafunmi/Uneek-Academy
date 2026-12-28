"""Offline tests for provider URL handling and primary -> fallback failover."""
import copy

import httpx
import pytest

from app import llm
from app.config import settings


class FakeClient:
    """Small httpx.Client substitute; no network access is possible."""

    responses = []
    calls = []

    def __init__(self, *args, **kwargs):
        pass

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        return False

    def post(self, url, headers, json):
        # Copy the body because the client intentionally removes response_format
        # after a 400 response for providers without JSON-mode support.
        self.calls.append({
            "url": url,
            "headers": dict(headers),
            "json": copy.deepcopy(json),
        })
        if not self.responses:
            raise AssertionError("Unexpected HTTP request in offline test")
        result = self.responses.pop(0)
        if isinstance(result, Exception):
            raise result
        return result


@pytest.fixture
def fake_http(monkeypatch):
    FakeClient.responses = []
    FakeClient.calls = []
    monkeypatch.setattr(llm.httpx, "Client", FakeClient)
    return FakeClient


@pytest.fixture
def provider_settings(monkeypatch):
    monkeypatch.setattr(settings, "llm_mock", False)
    monkeypatch.setattr(settings, "llm_retries", 0)
    monkeypatch.setattr(settings, "llm_base_url", "https://gemini.test/v1beta/openai/")
    monkeypatch.setattr(settings, "llm_api_key", "primary-test-key")
    monkeypatch.setattr(settings, "llm_model", "gemini-test-model")
    monkeypatch.setattr(settings, "llm_fallback_base_url", "https://groq.test/openai/v1")
    monkeypatch.setattr(settings, "llm_fallback_api_key", "fallback-test-key")
    monkeypatch.setattr(settings, "llm_fallback_model", "groq-test-model")


def response(status, text=None):
    payload = (
        {"choices": [{"message": {"content": text}}]}
        if text is not None
        else {"error": "simulated provider failure"}
    )
    return httpx.Response(
        status,
        json=payload,
        request=httpx.Request("POST", "https://provider.test"),
    )


def test_url_helper_preserves_gemini_and_adds_ollama_v1():
    assert llm._url("https://gemini.test/v1beta/openai/") == (
        "https://gemini.test/v1beta/openai/chat/completions"
    )
    assert llm._url("http://127.0.0.1:11434") == (
        "http://127.0.0.1:11434/v1/chat/completions"
    )
    assert llm.openai_compatible_url(
        "https://gemini.test/v1beta/openai/", "embeddings"
    ) == "https://gemini.test/v1beta/openai/embeddings"


def test_primary_success_does_not_call_fallback(fake_http, provider_settings):
    fake_http.responses = [response(200, "primary answer")]

    answer = llm.chat_completion([{"role": "user", "content": "hello"}])

    assert answer == "primary answer"
    assert len(fake_http.calls) == 1
    assert fake_http.calls[0]["url"] == (
        "https://gemini.test/v1beta/openai/chat/completions"
    )
    assert fake_http.calls[0]["json"]["model"] == "gemini-test-model"


def test_primary_failure_uses_fallback_with_its_own_model_and_key(
    fake_http, provider_settings
):
    fake_http.responses = [response(429), response(200, "fallback answer")]

    answer = llm.chat_completion([{"role": "user", "content": "hello"}])

    assert answer == "fallback answer"
    assert [call["url"] for call in fake_http.calls] == [
        "https://gemini.test/v1beta/openai/chat/completions",
        "https://groq.test/openai/v1/chat/completions",
    ]
    assert [call["json"]["model"] for call in fake_http.calls] == [
        "gemini-test-model",
        "groq-test-model",
    ]
    assert fake_http.calls[0]["headers"]["Authorization"] == "Bearer primary-test-key"
    assert fake_http.calls[1]["headers"]["Authorization"] == "Bearer fallback-test-key"


def test_all_providers_failing_raises_for_labelled_demo(fake_http, provider_settings):
    fake_http.responses = [response(500), response(503)]

    with pytest.raises(llm.LLMError):
        llm.chat_completion([{"role": "user", "content": "hello"}])

    assert len(fake_http.calls) == 2


def test_json_mode_retry_removes_response_format_only_for_that_attempt(
    fake_http, provider_settings
):
    fake_http.responses = [response(400), response(200, '{"tool":"none"}')]

    answer = llm.chat_completion(
        [{"role": "user", "content": "hello"}], json_mode=True
    )

    assert answer == '{"tool":"none"}'
    assert fake_http.calls[0]["json"]["response_format"] == {"type": "json_object"}
    assert "response_format" not in fake_http.calls[1]["json"]


def test_route_marks_successful_backup_as_live(fake_http, provider_settings, client):
    fake_http.responses = [
        response(429),
        response(200, '{"tool":"none"}'),
        response(429),
        response(200, "Live backup answer"),
    ]

    result = client.post(
        "/chat/general",
        json={"message": "hello", "history": []},
        headers={"x-user-id": "failover-live-route"},
    )

    assert result.status_code == 200
    assert result.json()["answer"] == "Live backup answer"
    assert result.json()["offline_demo"] is False


def test_route_marks_two_failed_providers_as_demo(fake_http, provider_settings, client):
    fake_http.responses = [
        response(500), response(503),
        response(500), response(503),
    ]

    result = client.post(
        "/chat/general",
        json={"message": "hello", "history": []},
        headers={"x-user-id": "failover-demo-route"},
    )

    assert result.status_code == 200
    assert result.json()["offline_demo"] is True
    assert "demo answer" in result.json()["answer"].lower()
