export type LessonType = 'reading' | 'video' | 'interactive' | 'review' | 'rest';

/** Account role — content publishing is admin-only (see lib/rbac.ts). */
export type Role = 'learner' | 'admin';

/** Member access state — new sign-ups wait for the academy admin's approval. */
export type AccessStatus = 'pending' | 'approved' | 'denied';

export type QuestionKind = 'mcq' | 'truefalse' | 'scenario';

export interface ExerciseQuestion {
  kind: QuestionKind;
  question: string;
  options: string[];
  /** index of the correct option */
  answer: number;
  /** one-line explanation shown on feedback */
  explanation: string;
  /** concept tag used for weak-topic tracking on weekly review */
  concept: string;
}

export type CardKind =
  | 'hook'
  | 'text'
  | 'definition'
  | 'example'
  | 'practice'
  | 'story'
  | 'list'
  | 'quote'
  | 'illustration';

export interface ContentCard {
  kind: CardKind;
  title?: string;
  body?: string;
  items?: string[];
  /** key of the flat-vector illustration to render (see components/illustrations) */
  illustration?: string;
}

export interface SharePosts {
  reflective: string;
  direct: string;
  story: string;
}

export interface LessonShare {
  /** short hook used by the Hook Card templates */
  hook: string;
  /** concept name for the "Concept + definition" template */
  concept?: string;
  definition?: string;
  /** question hook template */
  question?: string;
  posts: SharePosts;
}

export interface Lesson {
  id: string;
  month: number;
  week: number;
  /** 1-7 within the week (Mon-Sun) */
  day: number;
  /** 1-based absolute day index across the whole course */
  dayIndex: number;
  type: LessonType;
  title: string;
  duration: string;
  summary: string;
  cards: ContentCard[];
  questions: ExerciseQuestion[];
  /** reflection prompt (video days) */
  reflection?: string;
  /** real-world exercise prompt (applied days) */
  exercise?: string;
  /**
   * Daily hands-on "try-on": one concrete, low-stakes action the learner does
   * themselves — with exact words where possible (timid-user friendly).
   */
  tryOn?: string;
  /** video days: the curated YouTube lesson */
  video?: LessonVideo;
  /** concept names covered this day (used by the weekly review) */
  concepts: string[];
  share?: LessonShare;
  /** review days: the five concepts of the week */
  reviewTopics?: string[];
  /** rest days */
  restMessage?: string;
}

/** Curated external video lesson (YouTube), matched to this day's topic. */
export interface LessonVideo {
  /** YouTube video ID (watch?v=…) */
  youtubeId: string;
  title: string;
  by: string;
  /** why this video fits the day */
  note: string;
}

/** Library content kind. */
export type ArticleKind = 'blog' | 'paper' | 'guide';

/** Academic library item — blog, research-paper summary, or study guide. */
export interface Article {
  id: string;
  slug: string;
  title: string;
  kind: ArticleKind;
  /** publication / journal / author line */
  source: string;
  /** paper authors / byline, when applicable */
  authors?: string;
  date: string;
  /** estimated reading time in minutes */
  minutes: number;
  /** verifiable source URL (DOI, journal page, or publisher page) */
  link?: string;
  excerpt: string;
  /** body as simple paragraphs */
  body: string[];
  tags: string[];
  /** related course slug, when the piece maps to one */
  courseSlug?: string;
  /** user-created (admin) content, stored locally */
  custom?: boolean;
  authorName?: string;
}

export interface CourseMonth {
  title: string;
  weeks: number;
  topics: string;
  /** month accent from the style guide */
  accent: string;
  accentText: 'white' | 'ink';
}

export interface CourseConfig {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  level: string;
  totalWeeks: number;
  totalDays: number;
  levelTitles: { title: string; xp: number }[];
  months: CourseMonth[];
  status: 'live' | 'coming_soon';
  coverIllustration: string;
  /** realistic cover photography used on course cards */
  coverImage: string;
}

export interface DayProgress {
  done: boolean;
  score: number | null;
  completedAt: string | null;
  shared: boolean;
}

export interface CourseProgress {
  days: Record<number, DayProgress>;
  xp: number;
}

/**
 * Daily streak with the weekly streak freeze.
 *
 * A "day" is a local calendar date with activity (a completed lesson or a
 * ticked rest day). Missing a day would restart the streak — unless the weekly
 * freeze is spent, which keeps the count but never advances the course: the
 * missed day stays owed.
 */
export interface StreakState {
  current: number;
  longest: number;
  /** local date (YYYY-MM-DD) of the last active day */
  lastActiveDate: string | null;
  /** Monday-start week key (YYYY-MM-DD) when the freeze was last spent */
  freezeWeek: string | null;
  /** local date the freeze was last spent (for "you used it on …" messaging) */
  freezeUsedOn: string | null;
  /** calendar days missed in the most recent gap (0 = none) */
  missedDays: number;
  /** local date that gap was noticed */
  lastMissedDate: string | null;
}

export interface UserProfile {
  name: string;
  joinedAt: string;
}

export type ThemePref = 'light' | 'dark' | 'system';
