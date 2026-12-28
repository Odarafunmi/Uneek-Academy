"""Environment-driven configuration. Keys are read from env only — never logged.

chat-backend/.env is loaded on startup (real environment variables always win),
so `cp .env.example .env` and filling in the LLM settings is all a deployment needs.
"""
import os
from dataclasses import dataclass

_ENV_PATH = os.path.join(os.path.dirname(__file__), "..", ".env")

try:
    from dotenv import load_dotenv  # type: ignore

    load_dotenv(_ENV_PATH)
except ImportError:
    # dependency-free fallback so .env works even without python-dotenv
    if os.path.isfile(_ENV_PATH):
        with open(_ENV_PATH, encoding="utf-8") as _fh:
            for _line in _fh:
                _line = _line.strip()
                if not _line or _line.startswith("#") or "=" not in _line:
                    continue
                _k, _v = _line.split("=", 1)
                os.environ.setdefault(_k.strip(), _v.strip().strip('"').strip("'"))


def _f(name: str, default: float) -> float:
    try:
        return float(os.getenv(name, default))
    except ValueError:
        return default


def _i(name: str, default: int) -> int:
    try:
        return int(os.getenv(name, default))
    except ValueError:
        return default


@dataclass
class Settings:
    # ---- LLM (OpenAI-compatible primary + optional fallback) ----
    # The primary settings retain their original names for backwards compatibility.
    # The fallback is deliberately optional so existing Ollama/Groq/OpenRouter
    # installations continue to work unchanged.
    llm_base_url: str = os.getenv("LLM_BASE_URL", "http://127.0.0.1:11434/v1")
    llm_api_key: str = os.getenv("LLM_API_KEY", "")
    llm_model: str = os.getenv("LLM_MODEL", "llama3.1:8b")
    llm_fallback_base_url: str = os.getenv("LLM_FALLBACK_BASE_URL", "")
    llm_fallback_api_key: str = os.getenv("LLM_FALLBACK_API_KEY", "")
    llm_fallback_model: str = os.getenv("LLM_FALLBACK_MODEL", "")
    llm_timeout_s: float = _f("LLM_TIMEOUT_S", 60)
    llm_retries: int = _i("LLM_RETRIES", 2)
    llm_temperature: float = _f("LLM_TEMPERATURE", 0.25)  # low for factual accuracy
    # LLM_MOCK=1 -> deterministic local mock (UI development / tests; no network)
    llm_mock: bool = os.getenv("LLM_MOCK", "0") == "1"
    # Explicit env presence distinguishes a configured provider from the
    # library's localhost default. LLM_CONFIGURED can override this for a
    # custom no-key OpenAI-compatible provider.
    llm_configured: bool = os.getenv(
        "LLM_CONFIGURED",
        "1"
        if any(
            os.getenv(name)
            for name in (
                "LLM_API_KEY",
                "LLM_BASE_URL",
                "LLM_FALLBACK_API_KEY",
                "LLM_FALLBACK_BASE_URL",
            )
        )
        else "0",
    ).lower() in ("1", "true", "yes", "on")

    @property
    def llm_has_provider(self) -> bool:
        """Whether at least one primary or fallback endpoint has a model."""
        return bool(
            (self.llm_base_url and self.llm_model)
            or (self.llm_fallback_base_url and self.llm_fallback_model)
        )

    # ---- Embeddings & vector store ----
    # EMBEDDING_PROVIDER: st (sentence-transformers, default) | openai (OpenAI-compatible
    # embeddings endpoint on LLM_BASE_URL) | hash (deterministic, no downloads — tests/dev)
    embedding_provider: str = os.getenv("EMBEDDING_PROVIDER", "st")
    embedding_model: str = os.getenv("EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2")
    chroma_dir: str = os.getenv("CHROMA_DIR", os.path.join(os.path.dirname(__file__), "..", "data", "chroma"))
    collection: str = os.getenv("CHROMA_COLLECTION", "course_material")
    chunk_size: int = _i("CHUNK_SIZE", 800)
    chunk_overlap: int = _i("CHUNK_OVERLAP", 150)
    retrieve_k: int = _i("RETRIEVE_K", 6)
    # below this similarity the web search fallback also runs.
    # hash embeddings score lower than transformer embeddings — scale the default.
    min_similarity: float = _f(
        "MIN_SIMILARITY",
        0.10 if os.getenv("EMBEDDING_PROVIDER", "st").lower() == "hash" else 0.25,
    )

    # ---- Search (swappable: ddg | searxng) ----
    search_provider: str = os.getenv("SEARCH_PROVIDER", "ddg")
    searxng_url: str = os.getenv("SEARXNG_URL", "http://127.0.0.1:8888")
    search_results: int = _i("SEARCH_RESULTS", 5)
    fetch_pages: int = _i("SEARCH_FETCH_PAGES", 2)  # pages to actually read when useful
    cache_ttl_s: int = _i("CACHE_TTL_S", 300)

    # ---- Weather (Open-Meteo, keyless) ----
    weather_ttl_s: int = _i("WEATHER_TTL_S", 300)

    auto_ingest: bool = os.getenv("AUTO_INGEST", "1") == "1"  # load course corpus on empty store at startup
    # ---- Reliability ----
    rate_limit_per_min: int = _i("RATE_LIMIT_PER_MIN", 20)
    admin_token: str = os.getenv("ADMIN_TOKEN", "")
    db_path: str = os.getenv("DB_PATH", os.path.join(os.path.dirname(__file__), "..", "data", "chat.db"))
    log_level: str = os.getenv("LOG_LEVEL", "INFO")


settings = Settings()
