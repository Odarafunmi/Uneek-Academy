/**
 * Chat API client — talks to the FastAPI or Cloudflare Worker chat backend through
 * the Next.js proxy (/api/chat/* -> CHAT_BACKEND_URL, see next.config.js).
 *
 * If the backend is unreachable or unconfigured (no LLM key), every call falls back
 * to the local on-device engine (lib/mentor.ts) so the chat box always works —
 * fallback replies are flagged `offline_demo` so the UI can label them honestly.
 */
import { askMentor, type HistoryEntry, type MentorSource } from '@/lib/mentor';
import { getSupabase } from '@/lib/supabase';

export type ChatBadge = 'course' | 'web';
export type ChatReplySource = 'live' | 'backend_demo' | 'local_demo';

export interface ChatHealth {
  ok: boolean;
  llm_configured: boolean;
  llm_mock: boolean;
}

export interface ChatReply {
  text: string;
  sources: MentorSource[];
  badges: ChatBadge[];
  message_id?: string;
  persona_label?: string;
  /** course-mode: lesson titles the answer drew from */
  used_lessons?: string[];
  /** true when any part of this answer came from a demo engine */
  offline_demo?: boolean;
  /** distinguishes a live model, a backend demo, and the browser fallback */
  reply_source?: ChatReplySource;
}

interface ApiSource {
  title: string;
  url: string;
}

interface ApiReply {
  message_id: string;
  answer: string;
  sources: ApiSource[];
  used_lessons: string[];
  badges: ChatBadge[];
  persona_label?: string | null;
  /** Required from both backends; mapReply fails closed if an old proxy omits it. */
  offline_demo: boolean;
}

const TIMEOUT_MS = 90_000;

async function userId(): Promise<string> {
  // signed-in Supabase accounts get their real user id — chat history and the
  // feedback/review loop follow the account across devices
  try {
    const sb = getSupabase();
    if (sb) {
      const { data } = await sb.auth.getSession();
      if (data.session?.user?.id) return 'sb:' + data.session.user.id;
    }
    const raw = localStorage.getItem('uneek-academy-v1') ?? '';
    const email = /"email":"([^"]+)"/.exec(raw)?.[1] ?? '';
    if (!email) return 'anonymous';
    // short non-reversible id — raw emails are never sent to the backend
    let h = 5381;
    for (let i = 0; i < email.length; i++) h = ((h << 5) + h + email.charCodeAt(i)) >>> 0;
    return 'u' + h.toString(36);
  } catch {
    return 'anonymous';
  }
}

async function authHeaders(): Promise<Record<string, string>> {
  try {
    const sb = getSupabase();
    if (!sb) return {};
    const { data } = await sb.auth.getSession();
    const token = data.session?.access_token;
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}

async function postChat(path: string, body: unknown): Promise<ApiReply | null> {
  const ctrl = new AbortController();
  const t = window.setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(`/api/chat/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-User-Id': await userId(), ...(await authHeaders()) },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    if (!r.ok) return null;
    return (await r.json()) as ApiReply;
  } catch {
    return null;
  } finally {
    window.clearTimeout(t);
  }
}

/** Read public backend status; never sends or exposes credentials. */
export async function getChatHealth(): Promise<ChatHealth | null> {
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), 8_000);
  try {
    const response = await fetch('/api/chat/health', {
      cache: 'no-store',
      signal: ctrl.signal,
    });
    if (!response.ok) return null;
    const data = (await response.json()) as Partial<ChatHealth>;
    return {
      ok: data.ok === true,
      llm_configured: data.llm_configured === true,
      llm_mock: data.llm_mock === true,
    };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

function mapReply(api: ApiReply): ChatReply {
  // Fail closed: a missing/legacy provenance field must never turn a demo or
  // failed provider response into a "Live AI" label in the UI.
  const demo = api.offline_demo !== false;
  return {
    text: api.answer,
    sources: (api.sources ?? []).map((s) => ({ label: s.title, href: s.url })),
    badges: api.badges ?? [],
    message_id: api.message_id,
    persona_label: api.persona_label ?? undefined,
    used_lessons: api.used_lessons ?? [],
    offline_demo: demo,
    reply_source: demo ? 'backend_demo' : 'live',
  };
}

function toRoles(history: HistoryEntry[]): { role: 'user' | 'assistant'; content: string }[] {
  return history.map((h) => ({ role: h.from === 'user' ? 'user' : 'assistant', content: h.text }));
}

/** MODE 1 — general assistant (router: weather / search / none). */
export async function sendGeneralChat(
  message: string,
  history: HistoryEntry[],
): Promise<ChatReply> {
  const uid = await userId();
  const api = await postChat('general', { message, history: toRoles(history), user_id: uid });
  if (api) return mapReply(api);
  const local = await askMentor(message, 'assistant', 'all', history);
  return { ...local, badges: [], offline_demo: true, reply_source: 'local_demo' };
}

/** MODE 2 — course tutor (RAG over the course's own content + tutor persona). */
export async function sendCourseChat(
  message: string,
  courseId: string,
  tutorId: string,
  history: HistoryEntry[],
): Promise<ChatReply> {
  const uid = await userId();
  const api = await postChat('course', {
    message,
    course_id: courseId,
    tutor_id: tutorId,
    history: toRoles(history),
    user_id: uid,
  });
  if (api) return mapReply(api);
  const local = await askMentor(message, tutorId, courseId, history);
  return { ...local, badges: [], offline_demo: true, reply_source: 'local_demo' };
}

/** Thumbs up/down — feeds the admin review queue. */
export async function sendFeedback(
  messageId: string,
  rating: 'up' | 'down',
  comment?: string,
): Promise<boolean> {
  try {
    const r = await fetch('/api/chat/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-User-Id': await userId(), ...(await authHeaders()) },
      body: JSON.stringify({ message_id: messageId, rating, comment }),
    });
    return r.ok;
  } catch {
    return false;
  }
}
