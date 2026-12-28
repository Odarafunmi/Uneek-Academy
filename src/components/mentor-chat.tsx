'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { MessageCircle, Send, X, Sparkles, ThumbsUp, ThumbsDown, Globe, BookOpen, Loader2 } from 'lucide-react';
import { Arrow } from '@/components/ui';
import {
  STANDARD_ASSISTANT,
  getMentor,
  mentorsFor,
  type HistoryEntry,
  type MentorSource,
  type SubjectId,
  SUBJECTS,
} from '@/lib/mentor';
import {
  sendGeneralChat,
  sendCourseChat,
  sendFeedback,
  getChatHealth,
  type ChatBadge,
  type ChatReplySource,
} from '@/lib/chat-api';

type Mode = 'general' | 'course';
type Connection = 'unknown' | 'checking' | 'configured' | 'live' | 'demo' | 'offline';

interface ChatMsg {
  from: 'user' | 'mentor';
  text: string;
  sources?: MentorSource[];
  /** which mentor wrote it (for the accent bar) */
  mentorId?: string;
  badges?: ChatBadge[];
  personaLabel?: string;
  usedLessons?: string[];
  messageId?: string;
  feedback?: 'up' | 'down' | null;
  offline?: boolean;
  replySource?: ChatReplySource;
  /** reveal the text progressively on arrival (ChatGPT-style typing) */
  animate?: boolean;
}

/** tiny renderer for **bold** + line breaks */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\n)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p === '\n') return <br key={i} />;
        if (p.startsWith('**') && p.endsWith('**')) {
          return (
            <strong key={i} style={{ fontWeight: 600 }}>
              {p.slice(2, -2)}
            </strong>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

/** slice mid-reveal without showing a dangling bold marker */
function safeSlice(text: string, n: number): string {
  if (n >= text.length) return text;
  let s = text.slice(0, n);
  const opens = (s.match(/\*\*/g) ?? []).length;
  if (opens % 2 === 1) s = s.replace(/\*\*(?![\s\S]*\*\*)/, '');
  return s;
}

/** progressive, ChatGPT-style reveal of an arriving answer */
function Typed({ text, animate, onDone }: { text: string; animate: boolean; onDone: () => void }) {
  const [n, setN] = useState(() => (animate ? 0 : text.length));
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    if (!animate) {
      setN(text.length);
      return;
    }
    setN(0);
    const step = Math.max(3, Math.ceil(text.length / 100));
    const id = window.setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          window.clearInterval(id);
          doneRef.current();
          return v;
        }
        return v + step;
      });
    }, 24);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, animate]);
  return <Rich text={safeSlice(text, n)} />;
}

function BadgePill({ badge }: { badge: ChatBadge }) {
  const isCourse = badge === 'course';
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 t-label"
      style={{
        background: isCourse ? '#12B88622' : '#0EA5E922',
        color: isCourse ? '#0E9F6E' : '#0284C7',
        fontWeight: 600,
      }}
    >
      {isCourse ? <BookOpen size={10} /> : <Globe size={10} />}
      {isCourse ? 'Used course material' : 'Used web'}
    </span>
  );
}

function ConnectionStatus({ status }: { status: Connection }) {
  const config = {
    unknown: { label: 'Live status appears after your first message', color: 'var(--muted)', bg: 'var(--mist)' },
    checking: { label: 'Checking Nova connection…', color: 'var(--muted)', bg: 'var(--mist)' },
    configured: { label: 'Live provider configured — verification pending', color: 'var(--muted)', bg: 'var(--mist)' },
    live: { label: 'Live AI response verified', color: 'var(--success-text)', bg: 'var(--success-tint)' },
    demo: { label: 'Demo mode — not live AI', color: 'var(--danger-text)', bg: 'var(--danger-tint)' },
    offline: { label: 'Offline demo fallback', color: 'var(--muted)', bg: 'var(--mist)' },
  }[status];
  return (
    <div
      className="flex items-center gap-1.5 border-b border-line px-4 py-1.5 t-label"
      style={{ background: config.bg, color: config.color }}
      title={
        status === 'live'
          ? 'A response was explicitly marked as non-demo by the backend. Each answer is still labelled by its actual source.'
          : status === 'configured'
            ? 'The backend reports a configured provider, but no live response has been verified yet. Send a message to check its provenance.'
            : status === 'demo'
              ? 'The backend is reachable, but it is in demo mode or has no live model configured.'
              : status === 'offline'
                ? 'The chat backend could not be reached. Replies use the clearly labelled browser fallback.'
                : 'Nova checks the backend when the chat opens and after each reply.'
      }
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${status === 'checking' ? 'animate-pulse' : ''}`}
        style={{ background: 'currentColor' }}
        aria-hidden="true"
      />
      {config.label}
    </div>
  );
}

export function MentorChat() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>('general');
  const [subject, setSubject] = useState<SubjectId>('all');
  const [mentorId, setMentorId] = useState<string>('assistant');
  /** 'pick' = show the mentor list (only when the subject has dedicated mentors) */
  const [stage, setStage] = useState<'pick' | 'chat'>('chat');
  const [sessions, setSessions] = useState<Record<string, ChatMsg[]>>({});
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [typingHint, setTypingHint] = useState<'typing' | 'looking'>('typing');
  const [connection, setConnection] = useState<Connection>('unknown');
  const hintTimer = useRef<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const greeted = useRef<Set<string>>(new Set());

  const mentor = getMentor(mode === 'general' ? 'assistant' : mentorId);
  const sessionKey = mode === 'general' ? 'general' : `c:${subject}:${mentorId}`;
  const msgs = sessions[sessionKey] ?? [];
  const subjectMentors = mentorsFor(subject);
  const isCourse = mode === 'course';

  // subject change → mentor-selection step when dedicated mentors exist
  function chooseSubject(next: SubjectId) {
    setSubject(next);
    const list = mentorsFor(next);
    if (list.length > 0) {
      setStage('pick');
    } else {
      setMentorId('assistant');
      setStage('chat');
    }
  }

  function switchMode(next: Mode) {
    setMode(next);
    if (next === 'general') {
      setStage('chat');
    } else {
      const list = mentorsFor(subject);
      setStage(list.length > 0 ? 'pick' : 'chat');
    }
  }

  function startWith(id: string) {
    setMentorId(id);
    setStage('chat');
    const key = `c:${subject}:${id}`;
    if (!greeted.current.has(key)) {
      greeted.current.add(key);
      const g = getMentor(id).greeting;
      setSessions((s) => ({ ...s, [key]: [...(s[key] ?? []), { from: 'mentor', text: g, mentorId: id }] }));
    }
  }

  // greeting when a session opens directly
  useEffect(() => {
    if (!open || stage !== 'chat') return;
    const key = sessionKey;
    if (!greeted.current.has(key)) {
      greeted.current.add(key);
      const g = mode === 'general' ? STANDARD_ASSISTANT.greeting : getMentor(mentorId).greeting;
      setSessions((s) => ({
        ...s,
        [key]: [...(s[key] ?? []), { from: 'mentor', text: g, mentorId: mode === 'general' ? 'assistant' : mentorId }],
      }));
    }
    inputRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, stage, sessionKey, mode]);

  // Public health only: this reports configuration, never credentials.
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setConnection('checking');
    void getChatHealth().then((health) => {
      if (cancelled) return;
      if (!health?.ok) setConnection('offline');
      else if (health.llm_mock || !health.llm_configured) setConnection('demo');
      else setConnection('configured');
    });
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing, open, stage]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || typing) return;
    const key = sessionKey;
    const history: HistoryEntry[] = (sessions[key] ?? []).map((m) => ({
      from: m.from,
      text: m.text,
    }));
    setSessions((s) => ({ ...s, [key]: [...(s[key] ?? []), { from: 'user', text: q }] }));
    setInput('');
    setTyping(true);
    setTypingHint('typing');
    // if it takes a beat (live lookups), show that we're fetching — feels honest
    if (hintTimer.current) window.clearTimeout(hintTimer.current);
    hintTimer.current = window.setTimeout(() => setTypingHint('looking'), 1300);
    let reply;
    try {
      reply =
        mode === 'general'
          ? await sendGeneralChat(q, history)
          : await sendCourseChat(q, subject, mentorId, history);
    } catch {
      setConnection('offline');
      reply = {
        text: 'Oops — something glitched on my end just then. Say that again for me?',
        sources: [],
        badges: [] as ChatBadge[],
      };
    }
    if (reply.reply_source === 'live') setConnection('live');
    else if (reply.reply_source === 'backend_demo') setConnection('demo');
    else if (reply.reply_source === 'local_demo') setConnection('offline');
    if (hintTimer.current) window.clearTimeout(hintTimer.current);
    // Keep a tiny render beat, but do not add an artificial multi-second delay
    // on top of the real network/model time.
    const delay = 120;
    window.setTimeout(() => {
      setTyping(false);
      setSessions((s) => ({
        ...s,
        [key]: [
          ...(s[key] ?? []),
          {
            from: 'mentor',
            text: reply.text,
            animate: true,
            sources: reply.sources,
            badges: reply.badges,
            personaLabel: reply.persona_label,
            usedLessons: reply.used_lessons,
            messageId: reply.message_id,
            offline: reply.offline_demo,
            replySource: reply.reply_source,
            mentorId: mode === 'general' ? 'assistant' : mentorId,
          },
        ],
      }));
    }, delay);
  }

  function rate(m: ChatMsg, i: number, rating: 'up' | 'down') {
    if (!m.messageId || m.feedback) return;
    sendFeedback(m.messageId, rating);
    setSessions((s) => {
      const list = [...(s[sessionKey] ?? [])];
      list[i] = { ...list[i], feedback: rating };
      return { ...s, [sessionKey]: list };
    });
  }

  function clearAnimate(i: number) {
    setSessions((s) => {
      const list = [...(s[sessionKey] ?? [])];
      if (list[i]?.animate) list[i] = { ...list[i], animate: false };
      return { ...s, [sessionKey]: list };
    });
  }

  return (
    <>
      {/* launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="mentor-launcher fixed z-[300] flex h-14 w-14 items-center justify-center rounded-full shadow-md tr-micro hover:scale-105"
        style={{ background: 'var(--primary)', color: '#fff' }}
        aria-label={open ? 'Close mentor chat' : 'Open mentor chat'}
        title="Chat with Nova"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* panel — sized to sit below the navbar at every viewport */}
      {open && (
        <div
          className="mentor-panel fixed right-2 z-[300] flex w-[calc(100vw-1rem)] max-w-[420px] flex-col overflow-hidden rounded-card shadow-md sm:right-5"
          style={{
            background: 'var(--bg)',
            border: '1px solid var(--line)',
          }}
          role="dialog"
          aria-label="Companion chat"
        >
          {/* header */}
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg"
              style={{ background: mentor.accent + '22' }}
              aria-hidden="true"
            >
              {mentor.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <p className="t-label truncate" style={{ fontWeight: 700 }}>
                {stage === 'pick' && isCourse ? 'Choose your mentor' : mentor.name}
              </p>
              <p className="t-label truncate" style={{ color: 'var(--muted)' }}>
                {stage === 'pick' && isCourse
                  ? 'Dedicated tutors for this subject'
                  : isCourse
                    ? `AI assistant in the style of ${mentor.name}`
                    : mentor.title}
              </p>
            </div>
            {isCourse && (
              <select
                value={subject}
                onChange={(e) => chooseSubject(e.target.value as SubjectId)}
                className="t-label rounded-full border border-line px-2 py-1"
                style={{ background: 'var(--bg)', color: 'var(--text)' }}
                aria-label="Course"
              >
                {SUBJECTS.filter((s) => s.id !== 'all').map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* mode tabs — General | Course */}
          <div className="flex gap-2 border-b border-line px-4 py-2">
            {(
              [
                ['general', 'General'],
                ['course', 'Course'],
              ] as [Mode, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => switchMode(id)}
                className="rounded-full border px-3.5 py-1.5 t-label tr-micro"
                style={{
                  borderColor: mode === id ? 'var(--primary)' : 'var(--line)',
                  background: mode === id ? 'var(--primary-tint)' : 'transparent',
                  color: mode === id ? 'var(--primary)' : 'var(--muted)',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <ConnectionStatus status={connection} />

          {isCourse && stage === 'pick' ? (
            /* ---------- mentor selection (only when mentors exist) ---------- */
            <div className="flex-1 space-y-2.5 overflow-y-auto px-4 py-4 nice-scroll">
              <p className="t-small" style={{ color: 'var(--muted)' }}>
                Pick the mentor you’d like to learn with — each has their own style.
                <span style={{ color: 'var(--soft)' }}> (AI tutor assistant in their teaching style.)</span>
              </p>
              {subjectMentors.map((m) => (
                <button
                  key={m.id}
                  onClick={() => startWith(m.id)}
                  className="flex w-full items-start gap-3 rounded-card border border-line p-3.5 text-left tr-micro hover:border-primary"
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl"
                    style={{ background: m.accent + '22' }}
                    aria-hidden="true"
                  >
                    {m.emoji}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="t-label block" style={{ fontWeight: 700 }}>
                      {m.name}
                    </span>
                    <span className="t-label block" style={{ color: m.accent }}>
                      {m.title}
                    </span>
                    <span className="t-small mt-1 block" style={{ color: 'var(--muted)' }}>
                      {m.blurb}
                    </span>
                  </span>
                  <Arrow size={15} />
                </button>
              ))}
              <button
                onClick={() => startWith('assistant')}
                className="t-label w-full rounded-card border border-dashed border-line px-3.5 py-3 tr-micro hover:border-primary"
                style={{ color: 'var(--muted)' }}
              >
                ✨ Just chat with Nova instead
              </button>
            </div>
          ) : (
            /* ---------- conversation ---------- */
            <>
              {isCourse && subjectMentors.length > 0 && (
                <button
                  onClick={() => setStage('pick')}
                  className="t-label flex items-center gap-1.5 border-b border-line px-4 py-2 tr-micro"
                  style={{ color: 'var(--muted)' }}
                >
                  <Arrow size={12} /> Switch mentor
                </button>
              )}
              <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 nice-scroll">
                {msgs.map((m, i) => (
                  <div key={i} className={m.from === 'user' ? 'flex justify-end' : ''}>
                    <div
                      className="max-w-[88%] rounded-2xl px-3.5 py-2.5 t-small"
                      style={
                        m.from === 'user'
                          ? { background: 'var(--primary)', color: '#fff', borderBottomRightRadius: 6 }
                          : {
                              background: 'var(--surface)',
                              color: 'var(--text)',
                              borderBottomLeftRadius: 6,
                              borderLeft: `3px solid ${getMentor(m.mentorId ?? (mode === 'general' ? 'assistant' : mentorId)).accent}`,
                            }
                      }
                    >
                      <Typed text={m.text} animate={!!m.animate} onDone={() => clearAnimate(i)} />

                      {/* badges + persona label */}
                      {m.from === 'mentor' && (m.badges?.length || m.offline || m.replySource === 'live') ? (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          {m.badges?.map((b) => (
                            <BadgePill key={b} badge={b} />
                          ))}
                          {m.replySource === 'live' && (
                            <span
                              className="rounded-full px-2 py-0.5 t-label"
                              style={{ background: 'var(--success-tint)', color: 'var(--success-text)' }}
                              title="This answer came from the configured live model."
                            >
                              Live AI
                            </span>
                          )}
                          {m.offline && (
                            <span
                              className="rounded-full px-2 py-0.5 t-label"
                              style={{ background: 'var(--line)', color: 'var(--muted)' }}
                              title={
                                m.replySource === 'backend_demo'
                                  ? 'The backend served this answer from its demo engine; no live model produced it.'
                                  : 'The AI backend is offline — this reply comes from the built-in browser demo tutor.'
                              }
                            >
                              {m.replySource === 'backend_demo' ? 'demo answer' : 'offline demo'}
                            </span>
                          )}
                        </div>
                      ) : null}

                      {/* course lessons used */}
                      {m.usedLessons && m.usedLessons.length > 0 && (
                        <div className="mt-1.5 space-y-0.5">
                          {m.usedLessons.map((l) => {
                            const day = /day\s*(\d+)/i.exec(l)?.[1];
                            return day ? (
                              <Link
                                key={l}
                                href={`/app/courses/${subject}/day/${day}`}
                                className="block t-label underline tr-micro"
                                style={{ color: 'var(--primary)' }}
                              >
                                → {l}
                              </Link>
                            ) : (
                              <span key={l} className="block t-label" style={{ color: 'var(--muted)' }}>
                                → {l}
                              </span>
                            );
                          })}
                        </div>
                      )}

                      {/* web sources */}
                      {m.sources && m.sources.length > 0 && (
                        <div className="mt-2 space-y-1 border-t pt-2" style={{ borderColor: 'var(--line)' }}>
                          {m.sources.map((s) =>
                            /^https?:\/\//.test(s.href) ? (
                              <a
                                key={s.href + s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block t-label underline tr-micro"
                                style={{ color: 'var(--primary)' }}
                              >
                                ↗ {s.label}
                              </a>
                            ) : (
                              <Link
                                key={s.href + s.label}
                                href={s.href}
                                onClick={() => setOpen(false)}
                                className="block t-label underline tr-micro"
                                style={{ color: 'var(--primary)' }}
                              >
                                → {s.label}
                              </Link>
                            ),
                          )}
                        </div>
                      )}

                      {/* thumbs up/down — feeds the admin review queue */}
                      {m.from === 'mentor' && m.messageId && (
                        <div className="mt-2 flex items-center gap-2 border-t pt-1.5" style={{ borderColor: 'var(--line)' }}>
                          <button
                            onClick={() => rate(m, i, 'up')}
                            className="rounded-full p-1 tr-micro"
                            style={{ color: m.feedback === 'up' ? '#12B886' : 'var(--soft)' }}
                            aria-label="Helpful"
                            title="Helpful"
                          >
                            <ThumbsUp size={13} />
                          </button>
                          <button
                            onClick={() => rate(m, i, 'down')}
                            className="rounded-full p-1 tr-micro"
                            style={{ color: m.feedback === 'down' ? '#E5484D' : 'var(--soft)' }}
                            aria-label="Not helpful"
                            title="Not helpful"
                          >
                            <ThumbsDown size={13} />
                          </button>
                          {m.feedback && (
                            <span className="t-label" style={{ color: 'var(--soft)' }}>
                              Thanks — this helps improve the tutor.
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {typing && (
                  <p className="t-label flex items-center gap-1.5" style={{ color: 'var(--muted)' }}>
                    <Loader2 size={12} className="animate-spin" />
                    {typingHint === 'looking' ? `${mentor.name} is looking that up…` : `${mentor.name} is typing…`}
                  </p>
                )}
                {msgs.filter((m) => m.from === 'user').length === 0 && !typing && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {mentor.suggested.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="rounded-full border border-line px-3 py-1.5 t-label tr-micro hover:border-primary"
                        style={{ color: 'var(--muted)' }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <form
                className="flex items-center gap-2 border-t border-line p-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isCourse ? `Ask ${mentor.name} about this course…` : `Talk to ${mentor.name}…`}
                  className="t-body min-w-0 flex-1 rounded-full border border-line px-4 py-2.5"
                  style={{ background: 'var(--bg)', color: 'var(--text)' }}
                  aria-label="Message"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full tr-micro disabled:opacity-40"
                  style={{ background: 'var(--primary)', color: '#fff' }}
                  aria-label="Send"
                >
                  <Send size={16} />
                </button>
              </form>
              <p className="flex items-center gap-1 px-4 pb-2 t-label" style={{ color: 'var(--soft)' }}>
                <Sparkles size={11} />
                {isCourse
                  ? `AI tutor assistant — in the style of ${mentor.name}, not the real person`
                  : 'A little companion — not a therapist'}
              </p>
            </>
          )}
        </div>
      )}
    </>
  );
}
