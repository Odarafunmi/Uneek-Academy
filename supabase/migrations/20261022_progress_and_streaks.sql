-- Per-member learning progress, persisted server-side.
--
-- Why: progress used to live only in the browser (localStorage), so a refresh
-- on another device — or a cleared browser — wiped completed days and streaks.
-- These columns make the server the source of truth; the browser keeps a local
-- cache for instant loads and offline use, and syncs both ways.
--
-- RLS: profiles already has profiles_select_own / profiles_insert_own /
-- profiles_update_own (auth.uid() = id), and the protect_access_columns trigger
-- stops non-admins from touching access_status / is_admin. No new policy needed.

ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS enrolled jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS progress jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS streak jsonb NOT NULL DEFAULT '{"current":0,"longest":0,"lastActiveDate":null,"freezeWeek":null,"freezeUsedOn":null,"missedDays":0,"lastMissedDate":null}'::jsonb;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS rest_ticks jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS weak_concepts jsonb NOT NULL DEFAULT '{}'::jsonb;

COMMENT ON COLUMN public.profiles.enrolled IS 'course slug -> { startDate }';
COMMENT ON COLUMN public.profiles.progress IS 'course slug -> { xp, days: { <dayIndex>: { done, score, completedAt, shared } } }';
COMMENT ON COLUMN public.profiles.streak IS 'daily streak + weekly streak-freeze state (see lib/store.ts touchStreak)';
COMMENT ON COLUMN public.profiles.rest_ticks IS 'local date keys (YYYY-MM-DD) on which a rest day was ticked';
COMMENT ON COLUMN public.profiles.weak_concepts IS 'course slug -> concept names flagged on weekly reviews';
