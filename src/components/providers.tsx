'use client';

import { AuthModal, SupabaseAuthBridge } from './auth';
import { AccessGate } from './access-gate';

/** Mounts global client UI (auth pop-up + Supabase session bridge) on every page. */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AccessGate>{children}</AccessGate>
      <SupabaseAuthBridge />
      <AuthModal />
    </>
  );
}
