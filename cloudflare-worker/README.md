# Uneek Academy Nova — Cloudflare Worker port

This directory is the **full Worker port** of the Nova chat backend. It keeps the
existing HTTP/JSON contract so `src/lib/chat-api.ts` and the Next.js `/api/chat/*`
rewrites can continue to work. The Python FastAPI service is intentionally left in
`chat-backend/` as a rollback option until the Worker passes the same checks.

## What is implemented

| Area | Worker implementation |
|---|---|
| Chat | `POST /chat/general`, `POST /chat/course`; router, weather/search tools, course RAG, lesson names, badges, persona labels, honest fallbacks |
| Provenance | Every chat response has an explicit boolean `offline_demo`; local honest fallbacks are also marked demo/not-live. `/health` reports configuration, not provider verification |
| Providers | OpenAI-compatible primary then fallback, retries, JSON-mode compatibility, and labelled demo responses if all providers fail |
| Course storage | D1 `course_chunks` holds canonical text/metadata; Vectorize holds only vectors and small `course_id`/lesson/chunk metadata |
| Other persistence | D1 personas, chat history, message logs, feedback/review queue, and fixed-window rate limits |
| Ingestion | Admin-only JSON and multipart text/Markdown/VTT/SRT/PDF ingestion; deterministic IDs and idempotent re-ingestion |
| Admin | `/admin/review`, `/admin/review/page`, `/admin/personas`, persona `PATCH`; additional `/admin/courses` status and course `DELETE` helpers |
| Auth | Admin Bearer token on admin/ingest routes; optional Supabase access-token verification for chat/feedback; `CHAT_REQUIRE_AUTH=1` can require it |
| Local development | Mocked D1/Vectorize/AI tests, plus an **explicit** `LOCAL_VECTORS=1` D1 vector emulator and hash embedder |

The bundled inputs are read from the existing repository, not copied into a second
corpus: `chat-backend/seed_personas.json` (8 personas) and
`chat-backend/data/course_content.json` (245 lessons, six courses). With the default
800-character/150-overlap chunker, the corpus is approximately 1,031 chunks.

## 1. Run the fast checks

From this directory:

```bash
npm ci
npm run typecheck
npm test
npm run build       # wrangler deploy --dry-run; does not deploy
npm audit --audit-level=high
```

The tests use real in-memory SQLite SQL through a D1-shaped adapter and fake
Vectorize/AI/provider fetch implementations. They do **not** prove remote D1,
Vectorize, Workers AI, Gemini, Groq, or browser behavior.

## 2. Run the complete local Worker with the explicit local adapter

Wrangler's local emulator does not provide local Vectorize or Workers AI bindings.
For local course testing, opt into the D1 vector emulator and hash embeddings. This
is a development adapter, not a production fallback.

```bash
npx wrangler d1 migrations apply uneek-academy-chat --local
npx wrangler dev --local --ip 0.0.0.0 --port 8787 \
  --var LOCAL_VECTORS:1 \
  --var EMBEDDING_PROVIDER:hash \
  --var EMBEDDING_MODEL:local-hash \
  --var EMBEDDING_DIMENSIONS:64 \
  --var ADMIN_TOKEN:local-test \
  --var LLM_MOCK:1 \
  --var RATE_LIMIT_PER_MIN:1000
```

Wrangler may still print warnings about the unused Vectorize/AI bindings and PDF
rendering polyfills. The local adapter prevents course requests from calling those
unsupported bindings. Do not set `LOCAL_VECTORS=1` in production.

In another terminal, try the actual Worker routes:

```bash
curl -sS http://127.0.0.1:8787/health

curl -sS -X POST http://127.0.0.1:8787/ingest \
  -H 'Authorization: Bearer local-test' \
  -H 'Content-Type: application/json' \
  --data '{"course_id":"psychology","lesson_title":"Day 1: What Psychology Actually Is","text":"Psychology is the careful study of how people think, feel, and behave. Psychologists observe behavior and test explanations."}'

curl -sS -X POST http://127.0.0.1:8787/chat/course \
  -H 'Content-Type: application/json' \
  -H 'X-User-Id: local-learner' \
  --data '{"message":"What does psychology study?","course_id":"psychology","tutor_id":"assistant","history":[]}'
```

The course response should contain a `course` badge, the lesson in `used_lessons`,
and `offline_demo: true` while `LLM_MOCK=1`. For multipart ingestion, use `-F`
with `course_id`, `lesson_title`, and `file=@/path/to/file.pdf` (or `.txt`, `.md`,
`.vtt`, `.srt`) plus the same admin header.

## 3. Provision the real Cloudflare resources

These steps require your own Cloudflare login and account. They have not been run
by the repository tests.

```bash
cd cloudflare-worker
npx wrangler login

# 1. Create D1 and copy the returned database_id into wrangler.jsonc.
npx wrangler d1 create uneek-academy-chat

# 2. Create the fixed-dimension cosine index. The dimensions cannot be changed later.
npx wrangler vectorize create uneek-academy-course-vectors \
  --dimensions=384 --metric=cosine

# 3. Create the filter index BEFORE inserting any course vectors.
# Current Wrangler uses --propertyName (camelCase).
npx wrangler vectorize create-metadata-index uneek-academy-course-vectors \
  --propertyName=course_id --type=string

# 4. Apply both schema migrations to the remote D1 database.
npx wrangler d1 migrations apply uneek-academy-chat --remote
```

In `wrangler.jsonc`, replace `REPLACE_WITH_YOUR_D1_DATABASE_ID` with the ID from
step 1. Keep the binding names `DB`, `VECTORIZE`, and `AI`; the source uses them.
The selected embedding model is `@cf/baai/bge-small-en-v1.5`, which produces
384-dimensional vectors and accepts at most 512 input tokens. Ingestion and query
embeddings both use mean pooling. If you change models or dimensions, create a new
index and migrate deliberately; the Worker refuses to mix marked vector spaces.

### Dashboard variables and secrets

Set these in **Cloudflare Dashboard → Workers & Pages → uneek-academy-chat → Settings
→ Variables and Secrets**, or with `wrangler secret put <NAME>` for secrets.

| Name | Type | Value/meaning |
|---|---|---|
| `LLM_BASE_URL` | variable | Gemini OpenAI-compatible base: `https://generativelanguage.googleapis.com/v1beta/openai` |
| `LLM_MODEL` | variable | Current Gemini model ID from your Google AI Studio account |
| `LLM_API_KEY` | **secret** | Gemini key; never expose it in browser code or Vercel |
| `LLM_FALLBACK_BASE_URL` | variable | Groq OpenAI-compatible base: `https://api.groq.com/openai/v1` |
| `LLM_FALLBACK_MODEL` | variable | Current Groq model ID from your Groq console |
| `LLM_FALLBACK_API_KEY` | **secret** | Groq backup key |
| `ADMIN_TOKEN` | **secret** | Long random token for ingestion/admin routes |
| `CORS_ORIGIN` | variable | Your exact web origin, for example `https://uneek-academy.vercel.app`; comma-separated origins are supported |
| `SUPABASE_URL` | variable, optional | `https://<project>.supabase.co` for chat identity verification |
| `SUPABASE_ANON_KEY` | server-only secret, optional | Supabase publishable/anon key used only by the Worker's auth request |
| `CHAT_REQUIRE_AUTH` | variable | Start at `0` for migration; set `1` only after deciding how device-only accounts are handled |
| `SEARXNG_URL` | variable, optional | HTTPS SearXNG base URL if `SEARCH_PROVIDER=searxng` |

The provider order in code is always primary (`LLM_*`) then fallback
(`LLM_FALLBACK_*`). Verify current model IDs and plan eligibility in the provider
consoles; do not copy retired model examples. `LLM_MOCK=1` forces demo mode. With no
configured provider, responses are also explicitly marked demo/unavailable.

Generate an admin token locally with `openssl rand -hex 32`, then put it in the
Cloudflare secret setting. Do not paste the generated value into chat or Git.

## 4. Import course content

The preferred import is the admin-authenticated, resumable script. It reads the
existing corpus, checks `/admin/courses`, skips lessons whose expected chunk count is
already present, and retries failed lessons safely.

```bash
# Dry run: no network and no token required.
npm run seed -- --dry-run

# Deploy first, then run against the Worker origin (no /api/chat suffix).
ADMIN_TOKEN='your-server-side-token' \
CHAT_BACKEND_URL='https://<worker-host>' \
  npm run seed -- --concurrency 1
```

Useful variations:

```bash
# One course, or a deliberate full re-ingest.
npm run seed -- --course psychology
npm run seed -- --force

# If you changed the Worker chunking settings, pass the same values to the script.
npm run seed -- --chunk-size 800 --chunk-overlap 150
```

The script handles HTTP 429 with `Retry-After`; a lower `RATE_LIMIT_PER_MIN` can make
a full import take longer. Vectorize mutations are asynchronous: after import, wait
for upserts to become queryable (usually seconds, sometimes longer) before judging
retrieval. D1 chunk counts are not a Vectorize readiness guarantee.

`AUTO_INGEST=1` is available for an empty store, but remains `0` by default. The
explicit script is easier to monitor and retry; automatic background seeding starts
only after an identified chat request or admin-authorized ingest, resumes complete
lessons, and should not be enabled on a production deploy unless you intentionally
want that work.

### Migrate legacy FastAPI SQLite records

The legacy database can be exported without sending its contents to a third party:

```bash
npm run migrate:sqlite -- /path/to/chat-backend/data/chat.db /tmp/uneek-chat-migration.sql
# Review the generated file; it contains chat content and is chmod 600.
npx wrangler d1 execute uneek-academy-chat --remote --file /tmp/uneek-chat-migration.sql
```

Run this before making new persona edits, and back up D1 first. The export covers
personas, history, feedback, and message logs. Chroma vectors are not portable as
SQLite rows: re-ingest the bundled corpus and any custom lessons through `/ingest`.
[D1 auto-commits imports and requires SQLite dump transaction wrappers to be removed](https://developers.cloudflare.com/d1/best-practices/import-export-data/),
so the exporter emits no `BEGIN`/`COMMIT`; its `INSERT OR REPLACE` statements are
independently retryable, but a failed import is not rolled back as one transaction.
Inspect the generated file and verify counts before and after. Delete the temporary
SQL file securely after the migration.

## 5. Deploy and verify before cutover

```bash
npm run typecheck && npm test && npm run build
npx wrangler deploy
curl -sS https://<worker-host>/health
```

`ok: true` means the Worker responded. `llm_configured: true` and binding fields mean
configuration is present; neither proves a successful AI request. Check an actual
message and its `offline_demo` value:

- `offline_demo: false` plus a non-demo answer is the only acceptable Live AI result.
- `offline_demo: true` means demo/local/honest fallback wording was used; never relabel
  it as Live AI.
- A weather/search source can be live data even when the wording is generated by the
  demo engine; the boolean describes the answer engine, not every tool.

Run the existing 30-question suite against the Worker origin:

```bash
cd ../chat-backend
python evals/run_evals.py https://<worker-host>
```

Also verify in staging:

1. General stable question, current search, and Open-Meteo weather; inspect source
   badges and URLs.
2. Every course, lesson grounding, `course`/`web` badges, and `Outside the course`
   labeling when web fallback is used.
3. JSON, text, transcript, and PDF ingestion; re-ingest and delete a test course.
4. Persona list/PATCH, feedback, thumbs-down review JSON and HTML page.
5. D1 persistence after a Worker restart/redeploy, including history and review data.
6. Invalid admin token returns 401; missing admin configuration returns 503; rate
   limiting returns 429 with `Retry-After`.
7. Force Gemini to fail while Groq succeeds (staging secrets), then force both to
   fail. The first case must produce a real non-demo fallback answer; the second must
   produce `offline_demo: true`. Do not perform this test with production user data.
8. Supabase sign-in/token verification, expired tokens, and your chosen policy for
   device-only accounts before setting `CHAT_REQUIRE_AUTH=1`.

## 6. Cut over Vercel only after parity

In **Vercel → Project → Settings → Environment Variables**, set only the server-only
chat origin:

```text
CHAT_BACKEND_URL=https://<worker-host>
```

Do **not** append `/api/chat`; `next.config.js` already maps `/api/chat/health` to
`/health`, `/api/chat/general` to `/chat/general`, and the other routes. Do not put
Gemini, Groq, admin, or Supabase secret keys in Vercel. Redeploy the frontend, then
check `https://<web-host>/api/chat/health` and send real test messages through the
UI. Keep the FastAPI deployment and its old `CHAT_BACKEND_URL` value recorded so you
can roll back quickly.

## Operational notes and limits

- D1 and Vectorize are separate systems, so ingestion is idempotent rather than a
  distributed transaction. A failed request returns an error and can be retried;
  retrieval always joins vector IDs back to D1 text.
- Vectorize metadata indexes must exist before insertion. Chunk text is deliberately
  kept out of Vectorize metadata; only small filter/display fields are sent.
- DuckDuckGo HTML search is keyless but can rate-limit or change its markup. SearXNG
  is the configurable alternative. Tool failure produces an honest unavailable
  message, never fabricated current facts.
- The local hash embedder and D1 vector emulator are for development/tests only;
  production uses Workers AI + Vectorize. No silent hash fallback is allowed when a
  production embedding request fails.
- The frontend now fails closed if a backend omits `offline_demo`, and forwards a
  Supabase access token when one is available. Device-only compatibility remains
  until you explicitly require auth.
- Keep `chat-backend/` and its evaluation suite until remote persistence, provider
  failover, and the complete evaluation have been observed successfully.
