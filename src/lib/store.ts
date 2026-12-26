'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { canDeleteArticle, canEditArticle, canManageContent } from './rbac';
import { getSupabase, friendlyAuthError, type SbUser } from './supabase';
import type {
  AccessStatus,
  Article,
  CourseProgress,
  DayProgress,
  Role,
  StreakState,
  ThemePref,
  UserProfile,
} from './types';

const XP_PER_CORRECT = 10;
const XP_DAY_BONUS = 50;
const XP_REVIEW_BONUS = 100;

/* ---------- small helpers ---------- */

function num(v: unknown, fallback = 0): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}
function maybeNum(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}
function str(v: unknown): string | null {
  return typeof v === 'string' && v.length > 0 ? v : null;
}
function rec(v: unknown): Record<string, any> {
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, any>) : {};
}
function strArray(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
}

/** Local calendar date (YYYY-MM-DD) — a late-night learner must not lose a day to UTC. */
function todayKey(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Monday-start week key — the streak freeze renews every week. */
function weekKey(d = new Date()): string {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); // Monday = 0
  return todayKey(x);
}

function daysBetween(a: string, b: string): number {
  return Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000);
}

function blankStreak(): StreakState {
  return {
    current: 0,
    longest: 0,
    lastActiveDate: null,
    freezeWeek: null,
    freezeUsedOn: null,
    missedDays: 0,
    lastMissedDate: null,
  };
}

/** Accept an old/partial streak blob (pre-freeze accounts, localStorage copies). */
export function normalizeStreak(v: unknown): StreakState {
  const r = rec(v);
  return {
    current: num(r.current),
    longest: num(r.longest),
    lastActiveDate: str(r.lastActiveDate),
    freezeWeek: str(r.freezeWeek),
    freezeUsedOn: str(r.freezeUsedOn),
    missedDays: num(r.missedDays),
    lastMissedDate: str(r.lastMissedDate),
  };
}

/** Whether this week's streak freeze is still unspent. */
export function freezeAvailable(streak: StreakState): boolean {
  return normalizeStreak(streak).freezeWeek !== weekKey();
}

/**
 * Record one day of activity on the streak.
 *
 * - same local day → unchanged (a stale missed-day notice clears)
 * - yesterday → streak + 1
 * - a gap of 2+ days → the missed days are counted. If this week's streak
 *   freeze is still available it is spent to keep the streak alive; otherwise
 *   the streak restarts at 1. Either way the missed day stays owed — spending
 *   a freeze never advances the course past it.
 */
function touchStreak(streak: StreakState, now = new Date()): StreakState {
  const today = todayKey(now);
  const stale =
    streak.lastMissedDate !== null && streak.lastMissedDate < today
      ? { missedDays: 0, lastMissedDate: null }
      : {};
  const base: StreakState = { ...streak, ...stale };
  if (base.lastActiveDate === today) return base;
  if (!base.lastActiveDate) {
    return { ...base, current: 1, longest: Math.max(1, base.longest), lastActiveDate: today };
  }
  const gap = daysBetween(base.lastActiveDate, today);
  if (gap <= 1) {
    const current = base.current + 1;
    return { ...base, current, longest: Math.max(current, base.longest), lastActiveDate: today };
  }
  const missed = gap - 1;
  const wk = weekKey(now);
  if (base.freezeWeek !== wk) {
    const current = base.current + 1;
    return {
      ...base,
      current,
      longest: Math.max(current, base.longest),
      lastActiveDate: today,
      freezeWeek: wk,
      freezeUsedOn: today,
      missedDays: missed,
      lastMissedDate: today,
    };
  }
  return {
    ...base,
    current: 1,
    longest: base.longest,
    lastActiveDate: today,
    missedDays: missed,
    lastMissedDate: today,
  };
}

/* ---------- accounts (Supabase when configured, device-only fallback) ---------- */

export interface LocalAccount {
  name: string;
  email: string;
  /** SHA-256 (with per-email salt) — never a plaintext password; empty for Supabase accounts */
  passwordHash: string;
  createdAt: string;
  /** access role — content publishing is admin-only (lib/rbac.ts) */
  role: Role;
  /** member access state — new sign-ups await the academy admin's approval */
  accessStatus: AccessStatus;
  /** can approve/deny members (from Supabase profiles.is_admin) */
  isAdmin: boolean;
}

/** Result of a sign-up / sign-in attempt. */
export type AuthResult = { error: string | null; needsEmailConfirm?: boolean };

/** Admin-published library item stored on this device (until the backend lands). */
export interface CustomArticle extends Article {
  authorEmail: string;
}

export interface AccountData {
  profile: UserProfile | null;
  enrolled: Record<string, { startDate: string }>;
  progress: Record<string, CourseProgress>;
  streak: StreakState;
  restTicks: string[];
  weakConcepts: Record<string, string[]>;
}

async function hashPassword(email: string, password: string): Promise<string> {
  const input = new TextEncoder().encode(`uneek::${email.toLowerCase()}::${password}`);
  if (typeof crypto !== 'undefined' && crypto.subtle?.digest) {
    const buf = await crypto.subtle.digest('SHA-256', input);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Non-crypto fallback (non-secure contexts only)
  let h = 5381;
  for (let i = 0; i < input.length; i++) h = ((h << 5) + h + input[i]) >>> 0;
  return `f${h.toString(16)}`;
}

export type AuthIntent =
  | { kind: 'enroll'; slug: string }
  | { kind: 'navigate'; href: string }
  | null;

export interface AppState {
  hydrated: boolean;
  theme: ThemePref;

  /* auth (local) */
  account: LocalAccount | null;
  accounts: Record<string, LocalAccount>;
  accountData: Record<string, AccountData>;
  authOpen: boolean;
  authMode: 'signup' | 'signin';
  authIntent: AuthIntent;

  /* working data for the signed-in account (flat for simple reads) */
  profile: UserProfile | null;
  enrolled: Record<string, { startDate: string }>;
  progress: Record<string, CourseProgress>;
  streak: StreakState;
  restTicks: string[];
  weakConcepts: Record<string, string[]>;

  /* server sync — progress is persisted to Supabase so it survives refresh
     and follows the member across devices. The browser stays the fast cache. */
  serverReady: boolean;
  syncing: boolean;
  lastSyncedAt: number | null;
  syncError: string | null;

  /* auth actions */
  signUp: (name: string, email: string, password: string) => Promise<AuthResult>;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signInWithGoogle: () => Promise<string | null>;
  signOut: () => void;
  /** re-read this member's access state from the server ("Check again" button) */
  refreshAccess: () => Promise<AccessStatus | null>;
  openAuth: (mode?: 'signup' | 'signin', intent?: AuthIntent) => void;
  closeAuth: () => void;
  /** grant / revoke admin role on the signed-in local account (demo until server RBAC) */
  setRole: (role: Role) => void;

  /* library (admin-published content) */
  customArticles: CustomArticle[];
  publishArticle: (a: Omit<Article, 'id' | 'slug' | 'custom'>) => string | null;
  updateArticle: (id: string, a: Partial<Article>) => string | null;
  deleteArticle: (id: string) => void;

  /* course actions */
  setTheme: (t: ThemePref) => void;
  setProfile: (p: UserProfile) => void;
  enroll: (courseSlug: string) => void;
  completeDay: (
    courseSlug: string,
    dayIndex: number,
    correct: number,
    total: number,
    isReview: boolean,
  ) => void;
  markShared: (courseSlug: string, dayIndex: number) => void;
  tickRest: () => void;
  addWeak: (courseSlug: string, concepts: string[]) => void;
  clearWeak: (courseSlug: string) => void;
  reset: () => void;
}

function snapshot(s: AppState): AccountData {
  return {
    profile: s.profile,
    enrolled: s.enrolled,
    progress: s.progress,
    streak: s.streak,
    restTicks: s.restTicks,
    weakConcepts: s.weakConcepts,
  };
}

function blankData(): AccountData {
  return {
    profile: null,
    enrolled: {},
    progress: {},
    streak: blankStreak(),
    restTicks: [],
    weakConcepts: {},
  };
}

/* ---------- server sync (Supabase) ---------- */

let syncTimer: ReturnType<typeof setTimeout> | null = null;

/** Push the working state to the member's profile row (debounced). */
async function pushAccountData() {
  const sb = getSupabase();
  const s = useApp.getState();
  if (!sb || !s.account) return;
  const data = snapshot(s);
  useApp.setState({ syncing: true });
  const { error } = await sb
    .from('profiles')
    .update({
      enrolled: data.enrolled,
      progress: data.progress,
      streak: data.streak,
      rest_ticks: data.restTicks,
      weak_concepts: data.weakConcepts,
      updated_at: new Date().toISOString(),
    })
    .eq('email', s.account.email);
  useApp.setState({
    syncing: false,
    lastSyncedAt: error ? s.lastSyncedAt : Date.now(),
    syncError: error ? 'Progress could not be saved to your account yet.' : null,
  });
}

/** The server wins ties; the newer last-active day wins otherwise. */
function pickStreak(a: StreakState, b: StreakState): StreakState {
  const at = a.lastActiveDate ?? '';
  const bt = b.lastActiveDate ?? '';
  if (bt > at) return b;
  if (at > bt) return a;
  if (b.current !== a.current) return b.current > a.current ? b : a;
  return b;
}

/**
 * Merge a device's cached data with the server's copy. Completed days are a
 * union (a day done anywhere stays done), XP/streak take the stronger value,
 * and lists are unioned — so a device that was offline never loses work.
 */
function mergeAccountData(local: AccountData, server: Partial<AccountData>): AccountData {
  const enrolled = { ...rec(local.enrolled), ...rec(server.enrolled) };

  const lp = rec(local.progress);
  const sp = rec(server.progress);
  const progress: Record<string, CourseProgress> = {};
  for (const slug of Array.from(new Set([...Object.keys(lp), ...Object.keys(sp)]))) {
    const l = rec(lp[slug]);
    const r = rec(sp[slug]);
    const ld = rec(l.days);
    const rd = rec(r.days);
    const days: Record<number, DayProgress> = {};
    for (const key of Array.from(new Set([...Object.keys(ld), ...Object.keys(rd)]))) {
      const a = rec(ld[key]);
      const b = rec(rd[key]);
      if (!a.done && !b.done) continue;
      const sa = maybeNum(a.score);
      const sb = maybeNum(b.score);
      const ca = str(a.completedAt);
      const cb = str(b.completedAt);
      days[Number(key)] = {
        done: true,
        score: sa === null ? sb : sb === null ? sa : Math.max(sa, sb),
        completedAt: ca && cb ? (ca <= cb ? ca : cb) : ca ?? cb,
        shared: Boolean(a.shared || b.shared),
      };
    }
    progress[slug] = { xp: Math.max(num(l.xp), num(r.xp)), days };
  }

  const restTicks = Array.from(new Set([...strArray(local.restTicks), ...strArray(server.restTicks)]));

  const lw = rec(local.weakConcepts);
  const sw = rec(server.weakConcepts);
  const weakConcepts: Record<string, string[]> = {};
  for (const slug of Array.from(new Set([...Object.keys(lw), ...Object.keys(sw)]))) {
    weakConcepts[slug] = Array.from(
      new Set([...strArray(lw[slug]), ...strArray(sw[slug])]),
    );
  }

  return {
    profile: local.profile,
    enrolled,
    progress,
    streak: pickStreak(normalizeStreak(local.streak), normalizeStreak(server.streak)),
    restTicks,
    weakConcepts,
  };
}

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      theme: 'system',
      account: null,
      accounts: {},
      accountData: {},
      authOpen: false,
      authMode: 'signup',
      authIntent: null,
      ...blankData(),
      serverReady: false,
      syncing: false,
      lastSyncedAt: null,
      syncError: null,

      openAuth: (mode = 'signup', intent = null) =>
        set({ authOpen: true, authMode: mode, authIntent: intent }),
      closeAuth: () => set({ authOpen: false, authIntent: null }),

      signUp: async (name, email, password) => {
        const key = email.trim().toLowerCase();
        if (!name.trim()) return { error: 'Please enter your name.' };
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(key)) return { error: 'Please enter a valid email.' };
        if (password.length < 6) return { error: 'Password needs at least 6 characters.' };
        const s = get();
        const sb = getSupabase();
        if (sb) {
          // real account — works on any device; confirmation email is sent by Supabase
          const { data, error } = await sb.auth.signUp({
            email: key,
            password,
            options: {
              data: { name: name.trim() },
              // confirmation link returns to THIS app origin (preview or production),
              // not the default site_url fallback
              emailRedirectTo:
                typeof window !== 'undefined' ? `${window.location.origin}/auth` : undefined,
            },
          });
          if (error) return { error: friendlyAuthError(error.message) };
          if (data.user && (data.user.identities?.length ?? 1) === 0)
            return { error: 'An account already exists for this email — sign in instead.' };
          if (!data.session || !data.user) return { error: null, needsEmailConfirm: true };
          const account: LocalAccount = {
            name: name.trim(),
            email: key,
            passwordHash: '',
            createdAt: (data.user.created_at ?? todayKey()).slice(0, 10),
            role: 'learner',
            accessStatus: 'pending',
            isAdmin: false,
          };
          const snap = snapshot(s);
          void sb.from('profiles').upsert({ id: data.user.id, name: account.name, email: key });
          set({
            accounts: { ...s.accounts, [key]: account },
            accountData: { ...s.accountData, [key]: snap },
            account,
            authOpen: false,
            authIntent: null,
            profile: snap.profile ?? { name: account.name, joinedAt: account.createdAt },
          });
          return { error: null };
        }
        // device-only fallback (no Supabase configured)
        if (s.accounts[key]) return { error: 'An account already exists for this email — sign in instead.' };
        const account: LocalAccount = {
          name: name.trim(),
          email: key,
          passwordHash: await hashPassword(key, password),
          createdAt: todayKey(),
          role: 'learner',
          // device-only fallback (no Supabase configured) is the owner's own
          // demo environment — no approval gate without a server
          accessStatus: 'approved',
          isAdmin: false,
        };
        // First signup on this device adopts any existing local progress.
        const data = snapshot(s);
        set({
          accounts: { ...s.accounts, [key]: account },
          accountData: { ...s.accountData, [key]: data },
          account,
          authOpen: false,
          authIntent: null,
          profile: data.profile ?? { name: account.name, joinedAt: account.createdAt },
          serverReady: true,
        });
        return { error: null };
      },

      signIn: async (email, password) => {
        const key = email.trim().toLowerCase();
        const s = get();
        const sb = getSupabase();
        if (sb) {
          const { data, error } = await sb.auth.signInWithPassword({ email: key, password });
          if (error) return { error: friendlyAuthError(error.message) };
          if (data.user) await adoptSupabaseUser(data.user as SbUser);
          return { error: null };
        }
        const account = s.accounts[key];
        if (!account) return { error: 'No account for this email — sign up instead.' };
        const hash = await hashPassword(key, password);
        if (hash !== account.passwordHash) return { error: 'That password does not match.' };
        // Stash current working data under the outgoing account, then load the new one.
        const accountData = { ...s.accountData };
        if (s.account) accountData[s.account.email] = snapshot(s);
        const data = accountData[key] ?? blankData();
        set({
          account,
          accountData: { ...accountData, [key]: data },
          ...data,
          profile: data.profile ?? { name: account.name, joinedAt: account.createdAt },
          authOpen: false,
          authIntent: null,
          serverReady: true,
        });
        return { error: null };
      },

      signInWithGoogle: async () => {
        const sb = getSupabase();
        if (!sb) return 'Google sign-in needs the Supabase backend configured (see DEPLOY.md).';
        const { error } = await sb.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo:
              typeof window !== 'undefined' ? `${window.location.origin}/auth` : undefined,
          },
        });
        if (error) return friendlyAuthError(error.message);
        return null; // browser redirects to Google, then back to /auth
      },

      signOut: () => {
        const s = get();
        const accountData = { ...s.accountData };
        if (s.account) accountData[s.account.email] = snapshot(s);
        void getSupabase()?.auth.signOut();
        set({ account: null, accountData, authOpen: false, serverReady: false });
      },

      refreshAccess: async () => {
        const s = get();
        const acc = s.account;
        const sb = getSupabase();
        if (!acc || !sb) return null;
        try {
          const { data: row } = await sb
            .from('profiles')
            .select('access_status, is_admin')
            .eq('email', acc.email)
            .maybeSingle();
          if (!row) return acc.accessStatus ?? 'pending';
          const accessStatus = (row.access_status as AccessStatus) ?? 'pending';
          const isAdmin = Boolean(row.is_admin);
          const account: LocalAccount = {
            ...acc,
            accessStatus,
            isAdmin,
            role: isAdmin ? 'admin' : acc.role,
          };
          set({
            account,
            accounts: { ...s.accounts, [account.email]: account },
          });
          return accessStatus;
        } catch {
          return acc.accessStatus ?? 'pending';
        }
      },

      setTheme: (theme) => set({ theme }),
      setProfile: (profile) => set({ profile }),

      setRole: (role) =>
        set((s) => {
          if (!s.account) return s;
          const account = { ...s.account, role };
          return {
            account,
            accounts: { ...s.accounts, [account.email]: account },
          };
        }),

      customArticles: [],
      publishArticle: (a) => {
        const s = get();
        if (!s.account) return 'Sign in to publish.';
        if (!canManageContent(s.account.role)) return 'Only admins can publish content.';
        if (!a.title.trim() || !a.body.length) return 'Title and body are required.';
        const slug = a.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
          .slice(0, 60) || `article-${Date.now()}`;
        const article: CustomArticle = {
          ...a,
          id: `local-${Date.now()}`,
          slug,
          custom: true,
          authorEmail: s.account.email,
          authorName: s.account.name,
        };
        set({ customArticles: [article, ...s.customArticles] });
        return null;
      },
      updateArticle: (id, patch) => {
        const s = get();
        if (!s.account) return 'Sign in to edit.';
        const existing = s.customArticles.find((c) => c.id === id);
        if (!existing) return 'Article not found.';
        if (!canEditArticle(s.account.role, existing, s.account.email))
          return 'You can only edit your own posts.';
        set({
          customArticles: s.customArticles.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        });
        return null;
      },
      deleteArticle: (id) =>
        set((s) => {
          if (!s.account) return s;
          const existing = s.customArticles.find((c) => c.id === id);
          if (!existing) return s;
          if (!canDeleteArticle(s.account.role, existing, s.account.email)) return s;
          return { customArticles: s.customArticles.filter((c) => c.id !== id) };
        }),

      enroll: (courseSlug) =>
        set((s) =>
          s.enrolled[courseSlug]
            ? s
            : {
                enrolled: {
                  ...s.enrolled,
                  [courseSlug]: { startDate: todayKey() },
                },
                progress: {
                  ...s.progress,
                  [courseSlug]: s.progress[courseSlug] ?? { days: {}, xp: 0 },
                },
              },
        ),

      completeDay: (courseSlug, dayIndex, correct, total, isReview) =>
        set((s) => {
          const cp = s.progress[courseSlug] ?? { days: {}, xp: 0 };
          const prev = cp.days[dayIndex];
          const alreadyDone = prev?.done;
          const gained = alreadyDone
            ? 0
            : correct * XP_PER_CORRECT +
              (isReview ? XP_REVIEW_BONUS : XP_DAY_BONUS);
          const day: DayProgress = {
            done: true,
            score: total > 0 ? Math.round((correct / total) * 100) : null,
            completedAt: (prev?.completedAt as string) ?? todayKey(),
            shared: prev?.shared ?? false,
          };
          return {
            progress: {
              ...s.progress,
              [courseSlug]: {
                xp: cp.xp + gained,
                days: { ...cp.days, [dayIndex]: day },
              },
            },
            streak: touchStreak(s.streak),
          };
        }),

      markShared: (courseSlug, dayIndex) =>
        set((s) => {
          const cp = s.progress[courseSlug];
          if (!cp) return s;
          const day = cp.days[dayIndex];
          if (!day) return s;
          return {
            progress: {
              ...s.progress,
              [courseSlug]: {
                ...cp,
                days: { ...cp.days, [dayIndex]: { ...day, shared: true } },
              },
            },
          };
        }),

      tickRest: () =>
        set((s) => {
          const today = todayKey();
          if (s.restTicks.includes(today)) return { streak: touchStreak(s.streak) };
          return {
            restTicks: [...s.restTicks, today],
            streak: touchStreak(s.streak),
          };
        }),

      addWeak: (courseSlug, concepts) =>
        set((s) => {
          const cur = s.weakConcepts[courseSlug] ?? [];
          const next = Array.from(new Set([...cur, ...concepts]));
          return { weakConcepts: { ...s.weakConcepts, [courseSlug]: next } };
        }),

      clearWeak: (courseSlug) =>
        set((s) => ({
          weakConcepts: { ...s.weakConcepts, [courseSlug]: [] },
        })),

      reset: () =>
        set((s) => {
          const accountData = { ...s.accountData };
          if (s.account) accountData[s.account.email] = blankData();
          return {
            accountData,
            profile: s.account ? { name: s.account.name, joinedAt: s.account.createdAt } : null,
            enrolled: {},
            progress: {},
            streak: blankStreak(),
            restTicks: [],
            weakConcepts: {},
          };
        }),
    }),
    {
      name: 'uneek-academy-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        theme: s.theme,
        account: s.account,
        accounts: s.accounts,
        accountData: s.accountData,
        profile: s.profile,
        enrolled: s.enrolled,
        progress: s.progress,
        streak: s.streak,
        restTicks: s.restTicks,
        weakConcepts: s.weakConcepts,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        // older localStorage copies predate the freeze fields — fill them in
        state.streak = normalizeStreak(state.streak);
        for (const key of Object.keys(state.accountData)) {
          const d = state.accountData[key];
          state.accountData[key] = { ...d, streak: normalizeStreak(d.streak) };
        }
        state.hydrated = true;
      },
    },
  ),
);

/* ---------- selectors / helpers ---------- */

/**
 * Adopt a Supabase user as the signed-in account — used on page load and after
 * OAuth returns, so the same email/password works on any device. The profile
 * (name, joined) is read from the server; course progress remains device-local
 * for now (server progress sync can ride on this later).
 */
export async function adoptSupabaseUser(user: SbUser): Promise<void> {
  const s = useApp.getState();
  const key = (user.email ?? '').trim().toLowerCase();
  if (!key) return;
  const account: LocalAccount = {
    name: ((user.user_metadata as { name?: string } | null)?.name || key.split('@')[0]) as string,
    email: key,
    passwordHash: '',
    createdAt: (user.created_at ?? todayKey()).slice(0, 10),
    role: s.accounts[key]?.role ?? 'learner',
    // until the server says otherwise, a returning member keeps their known
    // state; a brand-new member waits for approval
    accessStatus: s.accounts[key]?.accessStatus ?? 'pending',
    isAdmin: s.accounts[key]?.isAdmin ?? false,
  };
  const accountData = { ...s.accountData };
  if (s.account && s.account.email !== key) accountData[s.account.email] = snapshot(s);
  let data = accountData[key] ?? blankData();
  let profile = data.profile ?? { name: account.name, joinedAt: account.createdAt };
  try {
    const sb = getSupabase();
    if (sb) {
      const { data: row } = await sb
        .from('profiles')
        .select(
          'name, joined_at, access_status, is_admin, enrolled, progress, streak, rest_ticks, weak_concepts',
        )
        .eq('id', user.id)
        .maybeSingle();
      if (row) {
        profile = {
          name: (row.name as string) || account.name,
          joinedAt: String(row.joined_at ?? account.createdAt).slice(0, 10),
        };
        account.accessStatus = (row.access_status as AccessStatus) ?? 'pending';
        account.isAdmin = Boolean(row.is_admin);
        if (account.isAdmin) account.role = 'admin';
        // server progress merges over the device cache — refresh-safe, cross-device
        data = mergeAccountData(data, {
          enrolled: row.enrolled,
          progress: row.progress,
          streak: row.streak,
          restTicks: row.rest_ticks,
          weakConcepts: row.weak_concepts,
        });
      }
    }
  } catch {
    /* offline — keep the local profile copy */
  }
  useApp.setState({
    account,
    accounts: { ...s.accounts, [key]: account },
    accountData: { ...accountData, [key]: data },
    ...data,
    profile,
    authOpen: false,
    authIntent: null,
    serverReady: true,
    syncError: null,
  });
}

/* ---------- sync subscription ---------- */

/**
 * Any change to learning data schedules a debounced push to the member's
 * profile row. Gated on serverReady so a stale browser cache can never
 * overwrite newer server state before the sign-in pull has landed.
 */
useApp.subscribe((s, prev) => {
  if (!s.account || !s.serverReady) return;
  if (
    s.progress === prev.progress &&
    s.streak === prev.streak &&
    s.enrolled === prev.enrolled &&
    s.restTicks === prev.restTicks &&
    s.weakConcepts === prev.weakConcepts &&
    s.profile === prev.profile
  ) {
    return;
  }
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    syncTimer = null;
    void pushAccountData();
  }, 700);
});


export function levelTitle(xp: number, course: { levelTitles: { title: string; xp: number }[] }) {
  let title = course.levelTitles[0]?.title ?? 'Observer';
  for (const l of course.levelTitles) if (xp >= l.xp) title = l.title;
  return title;
}

export function nextLevel(xp: number, course: { levelTitles: { title: string; xp: number }[] }) {
  return course.levelTitles.find((l) => l.xp > xp) ?? null;
}

export function xpForDay(correct: number, isReview: boolean) {
  return correct * XP_PER_CORRECT + (isReview ? XP_REVIEW_BONUS : XP_DAY_BONUS);
}
