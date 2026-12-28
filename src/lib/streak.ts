import type { DayProgress, StreakMark, StreakState } from './types';

/**
 * Streak date rules are deliberately based on local calendar dates, not UTC
 * timestamps. A learner who finishes at 23:50 keeps that day's fire.
 */
export function todayKey(d = new Date()): string {
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

function dateParts(key: string): [number, number, number] | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function utcDay(key: string): number | null {
  const parts = dateParts(key);
  return parts ? Date.UTC(parts[0], parts[1] - 1, parts[2]) : null;
}

/** Add calendar days to a YYYY-MM-DD key without DST/UTC surprises. */
export function addDays(key: string, amount: number): string {
  const timestamp = utcDay(key);
  if (timestamp === null) return key;
  const d = new Date(timestamp + amount * 86_400_000);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(a: string, b: string): number {
  const left = utcDay(a);
  const right = utcDay(b);
  return left === null || right === null ? 0 : Math.round((right - left) / 86_400_000);
}

/** Monday-start week key — the single freeze renews every week. */
export function weekKey(d = new Date()): string {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return todayKey(x);
}

export function weekKeyForDate(key: string): string {
  const parts = dateParts(key);
  return parts ? weekKey(new Date(parts[0], parts[1] - 1, parts[2], 12)) : '';
}

/** The scheduled local date of a lesson in an enrolled course. */
export function lessonDueDate(startDate: string | null | undefined, dayIndex: number): string | null {
  if (!startDate || !dateParts(startDate) || !Number.isInteger(dayIndex) || dayIndex < 1) return null;
  return addDays(startDate, dayIndex - 1);
}

export function blankStreak(): StreakState {
  return {
    current: 0,
    longest: 0,
    lastActiveDate: null,
    lastFireDate: null,
    freezeWeek: null,
    freezeUsedOn: null,
    missedDays: 0,
    lastMissedDate: null,
  };
}

function num(v: unknown, fallback = 0): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}
function str(v: unknown): string | null {
  return typeof v === 'string' && v.length > 0 ? v : null;
}
function rec(v: unknown): Record<string, unknown> {
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
}

/** Accept old/partial streak blobs from localStorage and Supabase. */
export function normalizeStreak(v: unknown): StreakState {
  const r = rec(v);
  const current = num(r.current);
  const lastActiveDate = str(r.lastActiveDate);
  const freezeUsedOn = str(r.freezeUsedOn);
  return {
    current,
    longest: num(r.longest),
    lastActiveDate,
    // Pre-fire-history accounts used lastActiveDate for the latest fire.
    lastFireDate: str(r.lastFireDate) ?? (current > 0 ? lastActiveDate : null),
    freezeWeek: str(r.freezeWeek) ?? (freezeUsedOn ? weekKeyForDate(freezeUsedOn) : null),
    freezeUsedOn,
    missedDays: num(r.missedDays),
    lastMissedDate: str(r.lastMissedDate),
  };
}

/** Whether this week's single streak freeze is still unspent. */
export function freezeAvailable(streak: StreakState, now = new Date()): boolean {
  return normalizeStreak(streak).freezeWeek !== weekKey(now);
}

/** Current fire run as of now, including a miss that has already elapsed. */
export function currentFireStreak(streak: StreakState, now = new Date()): number {
  const base = normalizeStreak(streak);
  if (base.current <= 0 || !base.lastFireDate) return 0;
  // A late event after the last fire pauses the run even if an older cached
  // copy still contains a positive current value.
  if (base.lastActiveDate && base.lastActiveDate > base.lastFireDate) return 0;
  return daysBetween(base.lastFireDate, todayKey(now)) <= 1 ? base.current : 0;
}

export interface StreakTouchResult {
  streak: StreakState;
  /** true only when this activity earns the fire for a new local date */
  earnedFire: boolean;
}

/**
 * Whether a first-time lesson completion is late. The day immediately after a
 * late catch-up is a resume day: once all earlier lessons are done, it may
 * start the new fire run even though the course's original schedule is behind.
 */
export function isLateCompletion(
  streak: StreakState,
  dueDate: string | null,
  now = new Date(),
): boolean {
  const today = todayKey(now);
  if (!dueDate || dueDate >= today) return false;
  const base = normalizeStreak(streak);
  const resumeAfterLate =
    base.current === 0 &&
    base.lastActiveDate !== null &&
    daysBetween(base.lastActiveDate, today) === 1;
  return !resumeAfterLate;
}

/**
 * Record an on-time activity. A gap records the missed date(s), spends at most
 * one freeze in the current week, and starts a new fire run on the return day.
 * A late lesson uses registerLateDay instead and never earns a fire.
 */
export function touchStreak(streak: StreakState, now = new Date()): StreakTouchResult {
  const base = normalizeStreak(streak);
  const today = todayKey(now);
  if (base.lastActiveDate === today) return { streak: base, earnedFire: false };

  if (!base.lastActiveDate) {
    const next: StreakState = {
      ...base,
      current: 1,
      longest: Math.max(1, base.longest),
      lastActiveDate: today,
      lastFireDate: today,
      missedDays: 0,
      lastMissedDate: null,
    };
    return { streak: next, earnedFire: true };
  }

  const gap = daysBetween(base.lastActiveDate, today);
  if (gap < 1) return { streak: base, earnedFire: false };
  if (gap === 1) {
    const current = base.current + 1;
    return {
      streak: {
        ...base,
        current,
        longest: Math.max(current, base.longest),
        lastActiveDate: today,
        lastFireDate: today,
        missedDays: 0,
        lastMissedDate: null,
      },
      earnedFire: true,
    };
  }

  const firstMissed = addDays(base.lastActiveDate, 1);
  const missed = gap - 1;
  const currentWeek = weekKey(now);
  const canFreeze =
    base.freezeWeek !== currentWeek && weekKeyForDate(firstMissed) === currentWeek;
  const current = 1;
  return {
    streak: {
      ...base,
      current,
      longest: Math.max(current, base.longest),
      lastActiveDate: today,
      lastFireDate: today,
      freezeWeek: canFreeze ? currentWeek : base.freezeWeek,
      freezeUsedOn: canFreeze ? firstMissed : base.freezeUsedOn,
      missedDays: missed,
      lastMissedDate: firstMissed,
    },
    earnedFire: true,
  };
}

export interface LateDayResult {
  streak: StreakState;
  mark: Extract<StreakMark, 'frozen' | 'missed'>;
}

/**
 * Record a lesson completed after its scheduled day. The missed lesson keeps
 * its freeze/missed marker and earns no fire. The current run is paused at
 * zero so another lesson completed later that same day cannot incorrectly
 * restart it; the next active day can.
 */
export function registerLateDay(
  streak: StreakState,
  dueDate: string | null,
  now = new Date(),
): LateDayResult {
  const base = normalizeStreak(streak);
  const today = todayKey(now);
  const currentWeek = weekKey(now);
  const canFreeze = Boolean(
    dueDate && weekKeyForDate(dueDate) === currentWeek && base.freezeWeek !== currentWeek,
  );
  const freezeAlreadyApplied = Boolean(dueDate && base.freezeUsedOn === dueDate);
  return {
    mark: canFreeze || freezeAlreadyApplied ? 'frozen' : 'missed',
    streak: {
      ...base,
      current: 0,
      lastActiveDate: today,
      freezeWeek: canFreeze
        ? currentWeek
        : freezeAlreadyApplied && !base.freezeWeek && dueDate
          ? weekKeyForDate(dueDate)
          : base.freezeWeek,
      freezeUsedOn: canFreeze && dueDate ? dueDate : base.freezeUsedOn,
      missedDays: Math.max(1, base.missedDays),
      lastMissedDate: dueDate ?? today,
    },
  };
}

/** Fallback for records created before per-lesson streak markers existed. */
export function legacyStreakMark(day: DayProgress, dueDate: string | null): StreakMark {
  if (day.streak === 'fire' || day.streak === 'frozen' || day.streak === 'missed' || day.streak === 'none') {
    return day.streak;
  }
  if (!day.done) return 'none';
  const completed = day.completedAt?.slice(0, 10);
  return completed && dueDate && completed === dueDate ? 'fire' : 'none';
}
