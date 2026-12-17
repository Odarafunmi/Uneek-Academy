'use client';

import { AuthModal, SupabaseAuthBridge } from './auth';

/** Mounts global client UI (auth pop-up + Supabase session bridge) on every page. */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SupabaseAuthBridge />
      <AuthModal />
    </>
  );
}
