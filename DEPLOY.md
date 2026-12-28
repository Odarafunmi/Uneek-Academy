# Deploy Uneek Academy — phone-ready on Vercel

The public website is **https://uneek-academy.vercel.app**. The Next.js app and
the AI chat backend are separate services:

```
phones / laptops ──► Vercel (Next.js) ──► separate FastAPI chat backend
                     website               live model + course RAG + search/weather
```

The browser only calls same-origin `/api/chat/*` URLs. Next.js proxies those
requests to `CHAT_BACKEND_URL`; browser code never needs a localhost address or
an LLM credential.

## Nova: live answers versus demo answers

The chat UI and FastAPI backend are already built. **A live model is not
configured by this repository alone.** Until a backend URL and model provider
are supplied, Nova honestly labels replies as `Demo mode` or `Offline demo`.
The header also checks the backend's public health endpoint when the chat opens.

To enable live answers:

1. **Run the existing `chat-backend/` on a Python/Docker host.** Use a free
   OpenAI-compatible provider or an open-source model such as Ollama. Examples:
   - Groq free tier: `LLM_BASE_URL=https://api.groq.com/openai/v1`,
     `LLM_MODEL=llama-3.3-70b-versatile`, and your free `LLM_API_KEY`.
   - OpenRouter free model: `LLM_BASE_URL=https://openrouter.ai/api/v1`, a free
     model name, and your free `LLM_API_KEY`.
   - Ollama: `LLM_BASE_URL=http://your-ollama-host:11434/v1`,
     `LLM_MODEL=llama3.1:8b`; no API key is needed.
2. Set these on the **chat backend**, not in the browser bundle:
   - `EMBEDDING_PROVIDER=hash` for a small host, or `st` for sharper retrieval
     with more memory.
   - `AUTO_INGEST=1` to load the bundled course corpus into an empty vector store.
   - `ADMIN_TOKEN` as a long random secret for ingest/admin endpoints.
   - `LLM_MOCK=0` for live answers. `LLM_MOCK=1` is only for development/tests.
3. In **Vercel → Project → Settings → Environment Variables**, add
   `CHAT_BACKEND_URL=https://your-chat-backend-host` (server-only; do not prefix
   it with `NEXT_PUBLIC_`). Redeploy the website.
4. Check `https://uneek-academy.vercel.app/api/chat/health`. A live setup reports
   `"ok": true`, `"llm_configured": true`, and `"llm_mock": false`. Then ask Nova
   a question and confirm the message carries the **Live AI** badge.

`LLM_API_KEY`, `ADMIN_TOKEN`, Supabase service_role/secret keys, and other
credentials must only be entered in the host's secret environment-variable
settings. Never commit them or paste them into chat. The publishable Supabase
key in `.env.production` is public-by-design and is not an LLM credential.

For local development, create `chat-backend/.venv`, install
`chat-backend/requirements-lite.txt`, copy `chat-backend/.env.example` to the
gitignored `chat-backend/.env`, and run `npm run dev`. The development script
starts both services when that virtualenv exists. Without a live provider it
uses labelled demo answers rather than pretending to be a live model.

## Supabase accounts, approval, and progress

Email + password confirmation and Google sign-in use Supabase Auth. New members
start as `pending`; the owner/admin approves each member at `/admin`. Approved
members are routed to `/app`.

The project URL and **publishable** key are committed in `.env.production` and
`.env.development`, so Vercel builds receive the public auth configuration.
Never add the service_role or secret key to either file.

Member progress is stored in the `public.profiles` JSONB columns `enrolled`,
`progress`, `streak`, `rest_ticks`, and `weak_concepts` (see
`supabase/migrations/20261022_progress_and_streaks.sql`). The browser cache is
merged with the server copy at sign-in and changes are written back, so completed
lessons, XP, fire/freeze history, and streaks survive refresh and follow the
member across devices. Existing own-row RLS policies protect these columns.

The course calendar stores a per-lesson streak result: 🔥 for an on-time active
day, ❄️ for a missed day covered by the weekly freeze, and no fire for late
catch-up. One freeze renews each Monday; a missed lesson remains owed before
the member advances.

## Environment variables

| Where | Variable | Purpose |
|---|---|---|
| chat backend | `LLM_BASE_URL` | OpenAI-compatible provider or Ollama endpoint |
| chat backend | `LLM_MODEL` | model name |
| chat backend | `LLM_API_KEY` | provider key when required; keep secret |
| chat backend | `LLM_CONFIGURED` | optional explicit health-signal override for custom no-key providers |
| chat backend | `LLM_MOCK` | `0` live, `1` labelled development demo |
| chat backend | `ADMIN_TOKEN` | secret for ingest/admin APIs |
| chat backend | `EMBEDDING_PROVIDER` | `hash` (small) or `st` (sharper) |
| chat backend | `AUTO_INGEST` | `1` loads course content into an empty store |
| Vercel web | `CHAT_BACKEND_URL` | HTTPS URL of the separate chat backend |
| Vercel web | `NEXT_PUBLIC_SUPABASE_URL` | public Supabase project URL |
| Vercel web | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | publishable/anon key only |

## Admin and verification after deployment

- Ingest/reload course content: `POST /api/chat/ingest` through the website
  proxy, with `Authorization: Bearer $ADMIN_TOKEN` (JSON or PDF/transcript).
- Review thumbs-down answers: `GET /api/chat/admin/review` with the same Bearer.
- Backend health: `GET /api/chat/health`.
- Run the backend regression tests from `chat-backend/` with its virtualenv:
  `pytest`.
- Never run a production build while `next dev` is using the same `.next`
  directory; use the repository's separate build-directory convention if needed.
