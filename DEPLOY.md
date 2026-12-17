# Deploy Uneek Academy — so it works on any phone, anywhere

The website and the AI chat backend are two small services. This repo is set up to
put both online **without touching code** — one click on Render, or any Docker host.
Everything uses free/open-source components; the only thing you supply is a **free**
LLM key (or run without one and the chat serves labelled demo answers).

```
 phones / laptops  ──►  uneek-web (Next.js)  ──►  uneek-chat (FastAPI + course RAG)
                        the website            answers, searches, weather, tutoring
```

Your phone is only a viewer — the AI runs on the server, so nothing is installed or
configured on the phone itself.

---

## The few-clicks path (Render, free tier)

1. **Push this repo to your GitHub** (it already is: `Odarafunmi/Uneek-Academy`).
2. **Get a free LLM key** (2 minutes) — pick one:
   - **Groq** (fast, feels like ChatGPT): sign up at `console.groq.com` → API Keys →
     Create. Model name: `llama-3.3-70b-versatile`.
   - **OpenRouter free models**: `openrouter.ai` → Keys. Model example:
     `meta-llama/llama-3.3-70b-instruct:free`.
   - **No key at all**: the chat runs its built-in labelled demo engine.
3. **Deploy**: Render dashboard → **New → Blueprint** → select the repo. It reads
   `render.yaml` and creates both services (`uneek-chat`, `uneek-web`).
4. In the blueprint's environment step, fill:
   - `LLM_BASE_URL` = `https://api.groq.com/openai/v1`
   - `LLM_MODEL` = `llama-3.3-70b-versatile`
   - `LLM_API_KEY` = your free key
   (`ADMIN_TOKEN` is generated automatically; the web service finds the backend
   automatically.)
5. **Open the `uneek-web` URL on your phone** → sign up (takes seconds) → tap the
   chat bubble. Full AI: course tutoring, live weather, web search, follow-ups.

That's it — every phone that opens the URL gets the same experience.

### What to expect on the free tier

- **Cold starts**: free services sleep after ~15 min idle; the first visit takes
  ~30–60 seconds to wake. Later visits are instant. (Upgrade to a paid instance
  for always-on — the software itself costs nothing either way.)
- **Data resets when you redeploy** (free tier has no persistent disk): the course
  corpus is re-loaded automatically at startup (`AUTO_INGEST=1`), tutor personas are
  re-seeded, so nothing breaks. Chat history and the thumbs-down review queue reset
  with it. To keep them across deploys: attach a persistent disk on the chat service
  and set `DB_PATH` + `CHROMA_DIR` to paths inside the mount (e.g. `/data/chat.db`,
  `/data/chroma`).
- **`EMBEDDING_PROVIDER=hash`** is set for the free tier's 512MB RAM (no model
  download). On any bigger instance switch it to `st` for sharper lesson retrieval.

---

## Other hosts (all work — pick any)

Both services have plain Dockerfiles:

```bash
# backend (chat + course RAG)
docker build -t uneek-chat ./chat-backend
docker run -p 8000:8000 -e LLM_BASE_URL=... -e LLM_MODEL=... -e LLM_API_KEY=... uneek-chat

# web (set CHAT_BACKEND_URL to wherever the backend runs)
docker build -t uneek-web .
docker run -p 3000:3000 -e CHAT_BACKEND_URL=https://your-chat-host uneek-web
```

- **Railway / Fly.io / any VPS**: point at the two Dockerfiles, paste the same env
  vars as above. Small VPS (1–2GB RAM) can run both services side by side and use
  `EMBEDDING_PROVIDER=st`.
- **Tiny/free hosts with 512MB**: build the backend with
  `docker build --build-arg EMBEDDINGS=lite ./chat-backend` and keep
  `EMBEDDING_PROVIDER=hash`.
- **Just home use**: run `npm run dev` on a laptop — the phone on the same Wi-Fi
  opens `http://<laptop-ip>:3000` and gets the full experience with zero hosting.

## Accounts & sign-in (Supabase)

The app signs users in with **email + password (with a confirmation email)** and
**Google (Gmail)** via Supabase Auth — the same account works on every phone and
computer. The Supabase project (`uneek-academy`) already has:

- `profiles` table with row-level security (each user sees only their own row),
  auto-created on signup by a database trigger
- email confirmations **on** (Supabase mails the confirmation link automatically)
- redirect allow-list for localhost + preview hosts

**Wire the web app to it:** nothing to do — the project URL + **publishable** key
are committed in `.env.production` and `.env.development`, so every `next build`
(Vercel, Render, local) connects automatically. These two values are public by
design (they ship in every visitor's browser); to point the app at a *different*
Supabase project, override them with environment variables on the web service or
edit those two files. The secret/service_role key never belongs in the app or
the repo — if it ever leaks, rotate it in the Supabase dashboard.

**Member approval (the door policy):** anyone can create an account (Google or
email), but every new member starts as `access_status = 'pending'` and sees a
"awaiting approval" screen until the academy admin approves them at
`https://YOUR-SITE/admin` (also linked in the app menu). The admin's own email is
auto-approved + admin on signup via the `handle_new_user` trigger (see
`supabase/migrations/20261021_member_access_approval.sql`); every other email
waits. Approve/deny lives in the `profiles.access_status` column; RLS lets only
the admin read/update all rows, and a trigger stops members from granting
themselves access.

**Turn on the Google button** (one-time, needs your Google account):

1. `console.cloud.google.com` → APIs & Services → Credentials → **Create OAuth
   client ID** (Web). Add the authorized redirect URI
   `https://YOUR-PROJECT-REF.supabase.co/auth/v1/callback`.
2. Supabase dashboard → **Authentication → Providers → Google**: paste the
   client ID + secret and enable.
3. Done — "Continue with Google" in the sign-in pop-up now works.

Notes: course progress is stored per device for now (the account, profile and
chat history already follow the user); server-side progress sync can be added on
top of the same `profiles` setup. Users who signed up before confirm-email was
on can be confirmed from Authentication → Users in the dashboard.

## Environment variables (the whole list)

| Where | Variable | Value |
|---|---|---|
| chat service | `LLM_BASE_URL` | e.g. `https://api.groq.com/openai/v1` (or Ollama `http://host:11434/v1`) |
| chat service | `LLM_MODEL` | e.g. `llama-3.3-70b-versatile` |
| chat service | `LLM_API_KEY` | your free key (omit for Ollama) |
| chat service | `ADMIN_TOKEN` | long random string (ingest/admin API) |
| chat service | `EMBEDDING_PROVIDER` | `hash` (small) or `st` (sharper, needs ~1GB RAM) |
| chat service | `AUTO_INGEST` | `1` = load course corpus when the store is empty |
| web service | `CHAT_BACKEND_URL` | the chat service URL (Render fills this automatically) |
| web service | `NEXT_PUBLIC_SUPABASE_URL` | accounts — baked into `.env.production`, override only for a different project |
| web service | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | publishable/anon key — baked in the same way (never the secret key) |

Keys live only in environment variables — never in code, never in git, never logged.

## Admin after deployment

- Re-load/fix course content: `POST https://your-chat-host/ingest` with
  `Authorization: Bearer $ADMIN_TOKEN` (JSON or PDF/transcript upload), or re-run
  `python scripts/ingest_all.py` against the deployed `DB_PATH`/`CHROMA_DIR`.
- Review thumbs-down answers: `GET /admin/review` (same Bearer) — question, comment,
  and the retrieved chunks that produced the answer.
- Test the 30-question regression list: `python evals/run_evals.py https://your-chat-host`
