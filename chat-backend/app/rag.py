"""RAG: chunking (800 chars / 150 overlap), embeddings, ChromaDB store, retrieval.

Embeddings are pluggable (EMBEDDING_PROVIDER):
  st     — sentence-transformers all-MiniLM-L6-v2, run locally (default)
  openai — OpenAI-compatible embeddings endpoint on LLM_BASE_URL
  hash   — deterministic feature-hashing vectors, no model download (tests / air-gapped dev)
"""
import hashlib
import logging
import math
import re
from typing import Dict, List, Optional, Tuple

from .config import settings

log = logging.getLogger("chat.rag")


# ----------------------------- chunking -----------------------------

def chunk_text(text: str, size: Optional[int] = None, overlap: Optional[int] = None) -> List[str]:
    """Fixed-size character chunks with overlap, kept on sentence-ish boundaries."""
    size = size or settings.chunk_size
    overlap = overlap or settings.chunk_overlap
    text = re.sub(r"\s+", " ", text).strip()
    if not text:
        return []
    chunks: List[str] = []
    start = 0
    n = len(text)
    while start < n:
        end = min(start + size, n)
        if end < n:
            # prefer breaking at the last sentence end inside the window
            window = text[start:end]
            cut = max(window.rfind(". "), window.rfind("? "), window.rfind("! "), window.rfind(".\n"))
            if cut > size * 0.5:
                end = start + cut + 1
        chunk = text[start:end].strip()
        if chunk:
            chunks.append(chunk)
        if end >= n:
            break
        start = max(end - overlap, start + 1)
    return chunks


# ----------------------------- embeddings -----------------------------

try:  # chroma's interface when available (implements name/build_from_config/get_config)
    from chromadb.api.types import EmbeddingFunction  # type: ignore
except Exception:  # pragma: no cover — tests always have chroma
    class EmbeddingFunction:  # type: ignore[no-redef]
        def __init_subclass__(cls, **kw):
            super().__init_subclass__(**kw)


class HashingEmbedder(EmbeddingFunction):
    """Deterministic bag-of-feature hashing — usable similarity, zero downloads."""

    def __init__(self, dim: int = 512):
        self.dim = dim

    @staticmethod
    def _stem(t: str) -> str:
        # crude but effective for a fallback: unify simple plurals/suffixes
        for suf in ("ings", "ing", "ies", "es", "s"):
            if t.endswith(suf) and len(t) - len(suf) >= 3:
                return t[: -len(suf)] if suf != "ies" else t[:-3] + "y"
        return t

    def _vec(self, text: str) -> List[float]:
        v = [0.0] * self.dim
        toks = [self._stem(t) for t in re.findall(r"[a-z0-9']+", text.lower())]
        for i in range(len(toks)):
            for g in (toks[i], toks[i] + "|" + (toks[i + 1] if i + 1 < len(toks) else "")):
                h = int(hashlib.md5(g.encode()).hexdigest(), 16)
                v[h % self.dim] += 1.0 if h & 1 else -1.0
        norm = math.sqrt(sum(x * x for x in v)) or 1.0
        return [x / norm for x in v]

    def __call__(self, input: List[str]) -> List[List[float]]:
        return [self._vec(t) for t in input]

    @staticmethod
    def name() -> str:
        return "uneek-hashing"

    @staticmethod
    def build_from_config(config: dict) -> "HashingEmbedder":
        return HashingEmbedder(int(config.get("dim", 512)))

    def get_config(self) -> dict:
        return {"dim": self.dim}

    @staticmethod
    def validate_config(config: dict) -> None:
        return


_st_model = None


def _get_st():
    global _st_model
    if _st_model is None:
        from sentence_transformers import SentenceTransformer  # type: ignore

        _st_model = SentenceTransformer(settings.embedding_model)
    return _st_model


class STEmbedder(EmbeddingFunction):
    def __init__(self, model: str = ""):
        self.model = model or settings.embedding_model

    def __call__(self, input: List[str]) -> List[List[float]]:
        return _get_st().encode(input, normalize_embeddings=True).tolist()

    @staticmethod
    def name() -> str:
        return "uneek-sentence-transformers"

    @staticmethod
    def build_from_config(config: dict) -> "STEmbedder":
        return STEmbedder(config.get("model", ""))

    def get_config(self) -> dict:
        return {"model": self.model}

    @staticmethod
    def validate_config(config: dict) -> None:
        return


class OpenAICompatEmbedder(EmbeddingFunction):
    def __init__(self, model: str = ""):
        self.model = model or settings.embedding_model

    def __call__(self, input: List[str]) -> List[List[float]]:
        import httpx

        base = settings.llm_base_url.rstrip("/")
        if not base.endswith("/v1"):
            base += "/v1"
        headers = {"Content-Type": "application/json"}
        if settings.llm_api_key:
            headers["Authorization"] = f"Bearer {settings.llm_api_key}"
        out: List[List[float]] = []
        for text in input:
            r = httpx.post(
                base + "/embeddings",
                headers=headers,
                json={"model": self.model, "input": text},
                timeout=30,
            )
            r.raise_for_status()
            out.append(r.json()["data"][0]["embedding"])
        return out

    @staticmethod
    def name() -> str:
        return "uneek-openai-embeddings"

    @staticmethod
    def build_from_config(config: dict) -> "OpenAICompatEmbedder":
        return OpenAICompatEmbedder(config.get("model", ""))

    def get_config(self) -> dict:
        return {"model": self.model}

    @staticmethod
    def validate_config(config: dict) -> None:
        return


def get_embedder():
    p = settings.embedding_provider.lower()
    if p == "hash":
        return HashingEmbedder()
    if p == "openai":
        return OpenAICompatEmbedder()
    try:
        return STEmbedder()
    except Exception as e:  # noqa: BLE001 — e.g. model download impossible in sandbox
        log.warning("sentence-transformers unavailable (%s); falling back to hashing embedder", e)
        return HashingEmbedder()


# ----------------------------- store -----------------------------

_client = None
_collection = None


def _get_collection():
    global _client, _collection
    if _collection is None:
        import chromadb  # type: ignore

        _client = chromadb.PersistentClient(path=settings.chroma_dir)
        try:
            _collection = _client.get_or_create_collection(
                name=settings.collection,
                embedding_function=get_embedder(),
                metadata={"hnsw:space": "cosine"},
            )
        except Exception:
            # collection exists with a different embedder — recreate for consistency
            _client.delete_collection(settings.collection)
            _collection = _client.get_or_create_collection(
                name=settings.collection,
                embedding_function=get_embedder(),
                metadata={"hnsw:space": "cosine"},
            )
    return _collection


def _doc_id(course_id: str, lesson_title: str, idx: int) -> str:
    raw = f"{course_id}|{lesson_title}|{idx}".encode()
    return hashlib.sha1(raw).hexdigest()


def ingest_lesson(course_id: str, lesson_title: str, text: str, source_url: Optional[str] = None) -> int:
    """Chunk and upsert one lesson/text unit. Returns the chunk count."""
    chunks = chunk_text(text)
    if not chunks:
        return 0
    col = _get_collection()
    ids = [_doc_id(course_id, lesson_title, i) for i in range(len(chunks))]
    metadatas = [
        {"course_id": course_id, "lesson_title": lesson_title, "chunk_index": i, "source_url": source_url or ""}
        for i in range(len(chunks))
    ]
    col.upsert(ids=ids, documents=chunks, metadatas=metadatas)
    return len(chunks)


def retrieve(course_id: str, query: str, k: Optional[int] = None) -> List[dict]:
    """Top-k chunks for a course. Returns [{text, lesson_title, source_url, similarity}].

    Similarity is cosine similarity in [0,1] (chroma returns cosine distance).
    """
    k = k or settings.retrieve_k
    col = _get_collection()
    try:
        res = col.query(
            query_texts=[query],
            n_results=k,
            where={"course_id": course_id},
            include=["documents", "metadatas", "distances"],
        )
    except Exception as e:  # noqa: BLE001 — empty collection etc.
        log.warning("retrieve failed: %s", e)
        return []
    out: List[dict] = []
    docs = (res.get("documents") or [[]])[0]
    metas = (res.get("metadatas") or [[]])[0]
    dists = (res.get("distances") or [[]])[0]
    for doc, meta, dist in zip(docs, metas, dists):
        sim = max(0.0, 1.0 - float(dist))
        out.append(
            {
                "text": doc,
                "lesson_title": (meta or {}).get("lesson_title", ""),
                "source_url": (meta or {}).get("source_url", ""),
                "similarity": sim,
            }
        )
    return out


def best_similarity(chunks: List[dict]) -> float:
    return max((c["similarity"] for c in chunks), default=0.0)


def delete_course(course_id: str) -> int:
    """Remove all chunks for a course (used when re-ingesting)."""
    col = _get_collection()
    try:
        col.delete(where={"course_id": course_id})
        return 1
    except Exception as e:  # noqa: BLE001
        log.warning("delete_course failed: %s", e)
        return 0
