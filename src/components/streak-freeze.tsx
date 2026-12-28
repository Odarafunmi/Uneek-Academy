'use client';

import Link from 'next/link';
import { useApp } from '@/lib/store';
import { freezeAvailable, lessonDueDate, todayKey, weekKey, weekKeyForDate } from '@/lib/streak';
import { allCourses } from '@/lib/courses';
import { lessonsForCourse } from '@/content/psychology';
import { SnowflakeIcon } from './ui';

/**
 * Streak freeze status — one per week, renewing every Monday.
 * The freeze marks a missed day and protects the member's place in the
 * course; it never moves them past the day or awards that day a fire.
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
          ? 'One streak freeze is available this week. A missed day stays frozen until you complete it; late completion earns no fire.'
          : 'This week’s streak freeze has been used. It renews every Monday.'
      }
    >
      <SnowflakeIcon />
      {available
        ? compact
          ? 'Freeze ready'
          : '1 streak freeze ready'
        : compact
          ? 'Freeze used'
          : 'Streak freeze used this week'}
    </span>
  );
}

interface OwedDay {
  slug: string;
  dayIndex: number;
  title: string;
  dueDate: string;
}

/**
 * Shown when a scheduled lesson is past due. The missed day remains the next
 * thing to do; completing it late keeps its ❄️/missed marker and earns no 🔥.
 */
export function MissedDayBanner() {
  const streak = useApp((s) => s.streak);
  const enrolled = useApp((s) => s.enrolled);
  const progress = useApp((s) => s.progress);
  const today = todayKey();
  const owed: OwedDay[] = [];

  for (const course of allCourses) {
    const enrollment = enrolled[course.slug];
    if (!enrollment) continue;
    const days = progress[course.slug]?.days ?? {};
    for (const lesson of lessonsForCourse(course.slug)) {
      if (days[lesson.dayIndex]?.done) continue;
      const dueDate = lessonDueDate(enrollment.startDate, lesson.dayIndex);
      if (dueDate && dueDate < today) {
        owed.push({
          slug: course.slug,
          dayIndex: lesson.dayIndex,
          title: lesson.title,
          dueDate,
        });
      }
    }
  }
  owed.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.dayIndex - b.dayIndex);
  const next = owed[0];
  if (!next) return null;

  const freezeUsed = streak.freezeUsedOn === next.dueDate;
  const freezePending =
    !freezeUsed &&
    freezeAvailable(streak) &&
    weekKeyForDate(next.dueDate) === weekKey();
  const covered = freezeUsed || freezePending;

  return (
    <section
      className="rounded-card border p-6"
      style={{ background: 'var(--mist)', borderColor: 'var(--line)' }}
      aria-live="polite"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
          style={{
            background: covered ? 'var(--sky-tint)' : 'var(--danger-tint)',
            color: covered ? 'var(--sky-text)' : 'var(--danger-text)',
          }}
        >
          <SnowflakeIcon size={16} />
        </span>
        <div className="flex-1">
          <h3 className="t-h4">
            {owed.length === 1 ? 'One day is waiting for you' : `${owed.length} missed days are waiting`}
          </h3>
          <p className="t-body mt-1.5" style={{ color: 'var(--muted)' }}>
            {freezeUsed ? (
              <>
                Day {next.dayIndex} is marked <strong style={{ color: 'var(--text)' }}>❄️ frozen</strong>.
                Complete it to catch up — it will not gain a 🔥 retroactively. Your next active day
                starts a new fire streak.
              </>
            ) : freezePending ? (
              <>
                Day {next.dayIndex} was missed. Your <strong style={{ color: 'var(--text)' }}>one
                weekly freeze</strong> is reserved for it while it is owed. Completing it late keeps
                the ❄️ marker and earns no 🔥; the next active day starts a new streak.
              </>
            ) : (
              <>
                Day {next.dayIndex} was missed and no freeze is available for that week. Complete it
                to catch up — it will not earn a 🔥. Your next active day starts a new fire streak.
              </>
            )}
          </p>
          <Link
            href={`/app/courses/${next.slug}/day/${next.dayIndex}`}
            className="btn btn-primary mt-4"
          >
            Do Day {next.dayIndex} · {next.title}
          </Link>
        </div>
      </div>
    </section>
  );
}
