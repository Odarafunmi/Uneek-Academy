# Uneek Academy — AI Chat Backend

Free / open-source chat backend for the course app's chat box. Two modes:

- **General chat** (`POST /chat/general`) — answers anything; routes to a **weather**
  tool (Open-Meteo, live data), a **web search** tool (duckduckgo-search, swappable to
  self-hosted SearXNG), or direct answering for stable knowledge/advice.
- **Course tutor** (`POST /chat/course`) — retrieves the course's own content from a
  ChromaDB vector store (chunked ~800 chars / 150 overlap), answers in the **teaching
  style of the chosen tutor** (personas in `seed_personas.json`, admin-editable),
  names the lessons it used, and marks web-sourced additions as **"Outside the course: …"**.

Accuracy rules (answer only from provided material; never invent; honest “I don’t have
reliable information on that”; lead with the answer; professional referrals for
health/legal/money; same language as the user; temperature 0.2–0.3) are baked into
every system prompt.

## Stack (all free / open source)

| Piece | Choice | Configured by |
|---|---|---|
| LLM | OpenAI-compatible primary plus optional fallback (Gemini, Groq, Ollama, OpenRouter) | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`; optional `LLM_FALLBACK_*` |
| Embeddings | sentence-transformers `all-MiniLM-L6-v2` (local; `hash` fallback for tests) | `EMBEDDING_PROVIDER`, `EMBEDDING_MODEL` |
| Vector store | ChromaDB (persistent, local) | `CHROMA_DIR` |
| Web search | `duckduckgo-search` (keyless) — swap to SearXNG | `SEARCH_PROVIDER`, `SEARXNG_URL` |
| Weather | Open-Meteo geocoding + forecast (keyless) | — |
| Backend | FastAPI | `uvicorn app.main:app` |

## Setup

```bash
cd chat-backend
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
cp .env.example .env              # fill in primary LLM_* values (+ key if needed)
# Optional backup: fill LLM_FALLBACK_BASE_URL/LLM_FALLBACK_MODEL/LLM_FALLBACK_API_KEY.
# Example primary: Gemini's https://generativelanguage.googleapis.com/v1beta/openai/
# Example backup:  Groq's https://api.groq.com/openai/v1
# Use the exact active model IDs from your provider consoles; never commit keys.
# set ADMIN_TOKEN to something long and random — /ingest and /admin need it
.venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000
```

The client tries the primary provider first. After its configured retries are
exhausted, it tries the optional `LLM_FALLBACK_*` provider with that provider's
own model and key. If both fail, the existing routes return their clearly
labelled demo/unavailable answer; a successful backup response remains a live
response. Provider response bodies and credentials are not included in client
error logs.

For UI development without any LLM key: run with `LLM_MOCK=1` (answers are clearly
labelled as mock). The app's chat box falls back to its built-in demo tutor whenever
the backend is unreachable, so nothing breaks either way.

### Ingest the course content (RAG)

```bash
# from the app root — exports every lesson to chat-backend/data/course_content.json
npx tsx scripts/export-course-content.ts
# chunk + embed + upsert into Chroma
chat-backend/.venv/bin/python chat-backend/scripts/ingest_all.py
```

Run the ingest **before** starting the backend (or restart it afterwards) — the
vector store is single-process; ingesting while the server is live can confuse it.

Ad-hoc content (admin): `POST /ingest` with `Authorization: Bearer $ADMIN_TOKEN`
either as JSON `{"course_id","lesson_title","text","source_url"?}` or as
`multipart/form-data` with a `.pdf` / `.txt` / `.md` / `.vtt` / `.srt` file.

### Point the web app at the backend

**Deploying to the internet (phones anywhere)? See [DEPLOY.md](../DEPLOY.md)** —
the website is on Vercel and this Python service runs separately; set the web
app's server-only `CHAT_BACKEND_URL` to its HTTPS address.

`npm run dev` in the app root starts **both** the web app and this backend when
`chat-backend/.venv` exists (`scripts/dev-with-chat.mjs` — set `CHAT_BACKEND=0`
for web-only). The Next.js app proxies `/api/chat/general` and `/course` to the
matching `/chat/*` routes, plus health, feedback, ingest, and admin routes to
their root paths, using `CHAT_BACKEND_URL` (default `http://127.0.0.1:8000`).
The browser only ever calls same-origin URLs. If no LLM is configured the
backend serves answers flagged `offline_demo: true`, and the chat UI falls back
to its built-in demo tutor if the backend is down — the box never breaks and
never labels a demo as live AI.

## Endpoints

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/chat/general` | — | `{message, history[]}` — router → weather / search / none → grounded answer + sources |
| POST | `/chat/course` | — | `{message, course_id, tutor_id, history[]}` — RAG + persona, `used_lessons`, badges |
| POST | `/ingest` | Bearer `ADMIN_TOKEN` | JSON text or PDF/transcript upload |
| POST | `/feedback` | — | `{message_id, rating: up\|down, comment?}` |
| GET | `/admin/review` | Bearer | thumbs-down queue with question + retrieved chunks |
| GET | `/admin/review/page` | Bearer | tiny HTML view of the queue |
| GET/PATCH | `/admin/personas[/{id}]` | Bearer | view / edit tutor personas (name, style, tone, language) |
| GET | `/health` | — | liveness + which providers are configured |

Rate limiting: `RATE_LIMIT_PER_MIN` per user (`X-User-Id` header). Search and weather
results are cached (`CACHE_TTL_S` / `WEATHER_TTL_S`). LLM and search calls have
timeouts + retries; when live search fails the answer says so instead of guessing.
API keys are read from environment variables and never logged.

## Reliability & improvement loop

- Thumbs-down answers land in `/admin/review` together with the question and the
  retrieved chunks that produced them → fix/add course content → re-ingest.
- `evals/test_questions.json` — 30 regression questions (weather, news, advice,
  course-covered, course-uncovered, honest-unknown, follow-ups, tutor-switch).
  Re-run after every change: `python evals/run_evals.py http://127.0.0.1:8000`
- `tests/` — 30 offline unit tests (mocked LLM/tools): router selection and its
  JSON-parse fallback, RAG grounding + lesson naming, “Outside the course” marking,
  honest no-answer, persona labelling, ingest/chunking, feedback/admin, rate limiting,
  caching, weather-failure honesty, provider URL handling, and primary/fallback
  failover. Run: `.venv/bin/python -m pytest tests/`

## Files

```
app/config.py        env-driven settings (keys never logged)
app/llm.py           OpenAI-compatible client: timeout, retry, JSON mode, mock provider
app/tools.py         search (ddg/searxng, swappable), page reader, Open-Meteo, TTL caches
app/rag.py           chunking 800/150, embeddings (st|openai|hash), ChromaDB, retrieval
app/db.py            SQLite: personas, chat history, feedback + message log (review queue)
app/prompts.py       system prompts — accuracy rules in every one
app/routers/chat.py  /chat/general (router step) + /chat/course (RAG + persona)
app/routers/ingest.py, feedback.py, admin.py
evals/               30-question regression list + runner
tests/               offline pytest suite
seed_personas.json   tutor personas exported from the web app (src/lib/mentor.ts)
```
