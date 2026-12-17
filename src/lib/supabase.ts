/**
 * Supabase Auth client — real accounts that work on any device.
 *
 * Configured with NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
 * (the publishable key is safe in the browser; secret keys NEVER go here).
 * When unconfigured the app gracefully falls back to the original
 * device-only accounts, so nothing breaks without a backend.
 */
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';

let client: SupabaseClient | null | undefined; // undefined = not tried yet

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

export function supabaseEnabled(): boolean {
  return Boolean(URL_ && ANON);
}

export function getSupabase(): SupabaseClient | null {
  if (!supabaseEnabled()) return null;
  if (client === undefined) {
    client = createClient(URL_, ANON, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
  }
  return client;
}

export type SbUser = Pick<User, 'id' | 'email' | 'user_metadata' | 'created_at'>;

/** Human-friendly messages for common Supabase auth errors. */
export function friendlyAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes('already registered') || m.includes('already been registered'))
    return 'An account already exists for this email — sign in instead.';
  if (m.includes('invalid login credentials'))
    return 'That email or password does not match.';
  if (m.includes('email not confirmed'))
    return 'Please confirm your email first — check your inbox for the confirmation link.';
  if (m.includes('at least 6') || m.includes('password'))
    return 'Password needs at least 6 characters.';
  if (m.includes('rate limit') || m.includes('too many'))
    return 'Too many attempts — please wait a minute and try again.';
  if (m.includes('provider is not enabled') || m.includes('not configured'))
    return 'Google sign-in is not configured on the backend yet (see DEPLOY.md).';
  return message;
}
