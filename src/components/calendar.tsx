'use client';

import Link from 'next/link';
import { lessonsForCourse } from '@/content/psychology';
import {
  freezeAvailable,
  legacyStreakMark,
  lessonDueDate,
  todayKey,
  weekKey,
  weekKeyForDate,
} from '@/lib/streak';
import type { DayProgress, Lesson, StreakMark, StreakState } from '@/lib/types';
import { Check, Lock, Moon } from 'lucide-react';
import { SnowflakeIcon } from './ui';

/**
 * Course calendar with persistent Duolingo-style streak history.
 * Fire = an on-time active day; snowflake = a missed day covered by the
 * weekly freeze; a late completed day keeps its freeze/missed marker and
 * never gains a fire retroactively.
 */
export function CourseCalendar({
  slug,
  days,
  restTicks: _restTicks,
  startDate,
  streak,
}: {
  slug: string;
  days: Record<number, DayProgress>;
  /** retained for compatibility with the existing course-page caller */
  restTicks: string[];
  startDate?: string | null;
  streak: StreakState;
}) {
  const lessons = lessonsForCourse(slug);
  const todayLesson = lessons.find((l) => !days[l.dayIndex]?.done);
  const today = todayKey();
  const currentWeek = weekKey();
  const missedLessons = lessons.filter((lesson) => {
    if (days[lesson.dayIndex]?.done) return false;
    const due = lessonDueDate(startDate, lesson.dayIndex);
    return due !== null && due < today;
  });
  const firstMissed = missedLessons[0];
  const firstMissedDue = firstMissed ? lessonDueDate(startDate, firstMissed.dayIndex) : null;
  // Only the earliest currently owed day can reserve this week's one freeze.
  // Older weeks cannot consume a newly renewed freeze retroactively.
  const pendingFreezeDay =
    firstMissed &&
    firstMissedDue &&
    weekKeyForDate(firstMissedDue) === currentWeek &&
    freezeAvailable(streak)
      ? firstMissed.dayIndex
      : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Legend />
      </div>
      {groupByWeek(lessons).map(({ week, month, items }) => (
        <div key={week}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="t-label" style={{ color: 'var(--muted)' }}>
              Week {week} · Month {month}
            </h3>
          </div>
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {items.map((lesson) => {
              const dueDate = lessonDueDate(startDate, lesson.dayIndex);
              const progress = days[lesson.dayIndex];
              const done = Boolean(progress?.done);
              const mark = done && progress ? legacyStreakMark(progress, dueDate) : 'none';
              const pastDue = !done && dueDate !== null && dueDate < today;
              const frozen =
                pastDue &&
                (streak.freezeUsedOn === dueDate || pendingFreezeDay === lesson.dayIndex);
              return (
                <DayCell
                  key={lesson.dayIndex}
                  lesson={lesson}
                  progress={progress}
                  mark={mark}
                  dueDate={dueDate}
                  isToday={dueDate === today}
                  isNext={todayLesson?.dayIndex === lesson.dayIndex}
                  isMissed={pastDue && !frozen}
                  isFrozen={pastDue && frozen}
                  slug={slug}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function FireEmoji({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`streak-flame ${small ? 'streak-flame-small' : ''}`}
      role="img"
      aria-label="Fire streak"
      title="Fire streak — an on-time active day"
    >
      🔥
    </span>
  );
}

function DayCell({
  lesson,
  progress,
  mark,
  dueDate,
  isToday,
  isNext,
  isMissed,
  isFrozen,
  slug,
}: {
  lesson: Lesson;
  progress?: DayProgress;
  mark: StreakMark;
  dueDate: string | null;
  isToday: boolean;
  isNext: boolean;
  isMissed: boolean;
  isFrozen: boolean;
  slug: string;
}) {
  const locked = lesson.cards.length === 0 && lesson.type !== 'rest';
  const isRest = lesson.type === 'rest';
  const done = Boolean(progress?.done);
  const lateDone = done && (mark === 'frozen' || mark === 'missed');
  const fireDone = done && mark === 'fire';
  const current = isToday || isNext;

  let cls = 'day-upcoming';
  let icon: React.ReactNode = <span className="day-upcoming-dot" aria-hidden="true" />;
  let status = 'Upcoming';

  if (locked && !done) {
    cls = 'day-locked';
    icon = <Lock size={13} strokeWidth={1.5} />;
    status = 'Locked';
  } else if (done && fireDone) {
    cls = isRest ? 'day-rest day-fire' : 'day-done day-fire';
    icon = (
      <span className="streak-fire-wrap">
        <FireEmoji small />
        <Check className="streak-fire-check" size={9} strokeWidth={3} aria-hidden="true" />
      </span>
    );
    status = 'Completed — fire streak earned';
  } else if (done && mark === 'frozen') {
    cls = 'day-frozen day-frozen-done';
    icon = (
      <span className="streak-fire-wrap">
        <SnowflakeIcon size={15} />
        <Check className="streak-fire-check" size={9} strokeWidth={3} aria-hidden="true" />
      </span>
    );
    status = 'Completed late — freeze used, no fire earned';
  } else if (done && isRest) {
    cls = 'day-rest';
    icon = <Moon size={13} strokeWidth={1.5} />;
    status = lateDone ? 'Completed late — no fire earned' : 'Rest day completed';
  } else if (done) {
    cls = lateDone ? 'day-done day-late' : 'day-done';
    icon = (
      <span className="relative inline-flex">
        <Check size={14} strokeWidth={2.5} />
        {mark === 'missed' && <span className="late-dot" aria-hidden="true" />}
      </span>
    );
    status = lateDone ? 'Completed late — no fire earned' : 'Completed';
  } else if (isFrozen) {
    cls = 'day-frozen';
    icon = <SnowflakeIcon size={15} />;
    status = 'Missed — streak freeze reserved; complete this day to catch up';
  } else if (isMissed) {
    cls = 'day-missed';
    icon = <span className="missed-dot" aria-hidden="true" />;
    status = 'Missed — no fire on this day';
  } else if (current) {
    cls = 'day-today';
    icon = <span className="today-dot" aria-hidden="true" />;
    status = 'Today — complete this lesson to earn a fire';
  } else if (isRest) {
    cls = 'day-rest';
    icon = <Moon size={13} strokeWidth={1.5} />;
    status = 'Rest day';
  }

  const label = `Day ${lesson.dayIndex}: ${lesson.title} — ${status}${
    dueDate ? ` (scheduled ${dueDate})` : ''
  }`;
  const inner = (
    <div
      className={`relative flex aspect-square flex-col items-center justify-center gap-0.5 rounded-[10px] tr-micro hover:opacity-85 sm:gap-1 ${cls} ${
        current && !done ? 'day-current' : ''
      }`}
      title={label}
    >
      {progress?.shared && (
        <span
          className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full"
          style={{ background: '#FFB020' }}
          aria-label="Shared"
        />
      )}
      {icon}
      <span className="text-[10px] font-medium leading-none sm:text-[11px]">{lesson.dayIndex}</span>
    </div>
  );

  if (locked && !done) return <div aria-label={label}>{inner}</div>;
  return (
    <Link href={`/app/courses/${slug}/day/${lesson.dayIndex}`} aria-label={label}>
      {inner}
    </Link>
  );
}

function Legend() {
  const items: [string, React.ReactNode][] = [
    ['Fire streak', <FireEmoji key="fire" small />],
    ['Frozen', <SnowflakeIcon key="frozen" size={12} />],
    ['Done', <Check key="done" size={11} strokeWidth={2.5} />],
    ['Rest', <Moon key="rest" size={11} strokeWidth={1.5} />],
    ['Missed', <span key="missed" className="missed-dot" aria-hidden="true" />],
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="Calendar legend">
      {items.map(([label, icon]) => (
        <span key={label} className="t-label flex items-center gap-1.5" style={{ color: 'var(--muted)' }}>
          <span className="flex h-4 w-4 items-center justify-center">{icon}</span>
          {label}
        </span>
      ))}
    </div>
  );
}

function groupByWeek(lessons: Lesson[]) {
  const map = new Map<number, { week: number; month: number; items: Lesson[] }>();
  for (const l of lessons) {
    if (!map.has(l.week)) map.set(l.week, { week: l.week, month: l.month, items: [] });
    map.get(l.week)!.items.push(l);
  }
  return Array.from(map.values());
}
