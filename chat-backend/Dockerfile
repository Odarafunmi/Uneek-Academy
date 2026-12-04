# Uneek Academy — AI chat backend (FastAPI)
#
#   docker build -t uneek-chat ./chat-backend
#   docker run -p 8000:8000 --env-file chat-backend/.env uneek-chat
#
# EMBEDDINGS=lite skips sentence-transformers + torch (much smaller image) for
# small/free hosts — pair it with EMBEDDING_PROVIDER=hash in the environment:
#   docker build --build-arg EMBEDDINGS=lite -t uneek-chat ./chat-backend
FROM python:3.11-slim

ARG EMBEDDINGS=full
WORKDIR /app

# libgomp: chromadb's onnxruntime; build-essential: any sdist fallbacks
RUN apt-get update \
    && apt-get install -y --no-install-recommends libgomp1 build-essential \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt requirements-lite.txt ./
RUN if [ "$EMBEDDINGS" = "lite" ]; then \
        pip install --no-cache-dir -r requirements-lite.txt ; \
    else \
        pip install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cpu \
        && pip install --no-cache-dir -r requirements.txt ; \
    fi

COPY app ./app
COPY scripts ./scripts
COPY data ./data
COPY seed_personas.json ./

# the container is disposable: on every fresh start the course corpus is
# ingested automatically if the vector store is empty (see AUTO_INGEST)
ENV PYTHONUNBUFFERED=1 AUTO_INGEST=1

EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
