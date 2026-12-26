'use client';

import Link from 'next/link';
import { useApp, freezeAvailable } from '@/lib/store';
import { allCourses } from '@/lib/courses';
import { lessonsForCourse } from '@/content/psychology';
import { SnowflakeIcon } from './ui';

/**
 * Streak freeze status — one per week, renews every Monday.
 * Spending it protects the count across a missed day; it never skips the day.
 */
export function FreezeStatus({ compact = false }: { compact?: boolean }) {
  const streak = useApp((s) => s.streak);
  const available = freezeAvailable(streak);
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 t-label"
      style={{
        background: available ? 'var(--sky-tint)' : 'var(--mist)',
        color: available ? 'var(--sky-text)' : 'var(--muted)',
      }}
      title={
        available
          ? 'Streak freeze available — it protects your streak if you miss a day'
          : 'Streak freeze used this week — it renews every week'
      }
    >
      <SnowflakeIcon />
      {available
        ? compact
          ? 'Freeze ready'
          : 'Streak freeze ready'
        : compact
          ? 'Freeze used'
          : 'Streak freeze used this week'}
    </span>
  );
}

/**
 * Shown when the member comes back after a gap: says how many days were
 * missed, whether the weekly freeze was spent, and points at the day still
 * owed. The missed day is never skipped — it stays the next thing to do.
 */
export function MissedDayBanner() {
  const streak = useApp((s) => s.streak);
  const enrolled = useApp((s) => s.enrolled);
  const progress = useApp((s) => s.progress);
  if (streak.missedDays <= 0) return null;

  const usedFreeze =
    streak.freezeUsedOn !== null && streak.freezeUsedOn === streak.lastMissedDate;

  // the day still owed = the earliest unfinished lesson in any enrolled course
  let owed: { slug: string; dayIndex: number; title: string } | null = null;
  for (const c of allCourses) {
    if (!enrolled[c.slug]) continue;
    const days = progress[c.slug]?.days ?? {};
    const next = lessonsForCourse(c.slug).find((l) => !days[l.dayIndex]?.done);
    if (next && (!owed || next.dayIndex < owed.dayIndex)) {
      owed = { slug: c.slug, dayIndex: next.dayIndex, title: next.title };
    }
  }

  return (
    <section
      className="rounded-card border p-6"
      style={{ background: 'var(--mist)', borderColor: 'var(--line)' }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
          style={{ background: usedFreeze ? 'var(--sky-tint)' : 'var(--danger-tint)', color: usedFreeze ? 'var(--sky-text)' : 'var(--danger-text)' }}
        >
          <SnowflakeIcon size={16} />
        </span>
        <div className="flex-1">
          <h3 className="t-h4">
            You missed {streak.missedDays} day{streak.missedDays === 1 ? '' : 's'}
          </h3>
          <p className="t-body mt-1.5" style={{ color: 'var(--muted)' }}>
            {usedFreeze ? (
              <>
                Your <strong style={{ color: 'var(--text)' }}>{streak.current}-day streak</strong> is
                safe — this week&apos;s streak freeze was spent. You get one freeze per week, and it
                never moves you past the day you missed.
              </>
            ) : (
              <>
                Your streak restarted at 1 — the weekly freeze was already used. A freeze renews
                every week, so the next miss can be protected.
              </>
            )}
          </p>
          {owed && (
            <Link
              href={`/app/courses/${owed.slug}/day/${owed.dayIndex}`}
              className="btn btn-primary mt-4"
            >
              Do Day {owed.dayIndex} · {owed.title}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
