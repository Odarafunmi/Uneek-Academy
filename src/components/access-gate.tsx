'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Logo } from './illustrations';
import { useApp } from '@/lib/store';

/**
 * Full-screen gate between sign-in and the academy. Anyone can create an
 * account, but course access opens only after the academy admin approves the
 * member. Pending members can re-check their status or sign out.
 */
export function AccessGate({ children }: { children: React.ReactNode }) {
  const account = useApp((s) => s.account);
  const status = account?.accessStatus ?? 'approved';
  if (!account || status === 'approved') return <>{children}</>;
  return <AccessStatusScreen name={account.name} status={status} />;
}

function AccessStatusScreen({ name, status }: { name: string; status: 'pending' | 'denied' }) {
  const signOut = useApp((s) => s.signOut);
  const refreshAccess = useApp((s) => s.refreshAccess);
  const router = useRouter();
  const [checking, setChecking] = useState(false);

  const pending = status === 'pending';

  return (
    <div className="flex min-h-screen flex-col" style={{ background: 'var(--bg)' }}>
      <header className="border-b border-line" style={{ background: 'var(--primary)' }}>
        <div className="container-x flex h-16 items-center">
          <Logo />
        </div>
      </header>
      <main className="container-x flex flex-1 items-center justify-center py-10">
        <div
          className="w-full max-w-lg rounded-card border border-line p-7 text-center sm:p-10"
          style={{ background: 'var(--card)' }}
        >
          <div
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full text-white"
            style={{ background: 'var(--primary)', fontSize: 24 }}
            aria-hidden="true"
          >
            {pending ? '⏳' : '🔒'}
          </div>
          <h1 className="t-title mb-2" style={{ fontSize: '1.55rem' }}>
            {pending ? `You're on the list, ${name.split(' ')[0]}!` : 'Access not granted'}
          </h1>
          <p className="t-body mb-2" style={{ color: 'var(--muted)' }}>
            {pending
              ? 'Your access is awaiting approval. Uneek opens the doors as soon as the academy approves your membership — it usually doesn’t take long.'
              : 'This account doesn’t have access to the academy right now. If you think this is a mistake, please get in touch with Uneek Academy.'}
          </p>
          {pending && (
            <p className="t-body mb-6" style={{ color: 'var(--muted)' }}>
              You can safely close this page and come back — or tap below to check again.
            </p>
          )}
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            {pending && (
              <button
                className="btn-primary"
                disabled={checking}
                onClick={async () => {
                  setChecking(true);
                  const result = await refreshAccess();
                  setChecking(false);
                  // approved — send the member straight to the courses
                  if (result === 'approved') router.push('/app');
                }}
              >
                {checking ? 'Checking…' : 'Check again'}
              </button>
            )}
            <button
              className="t-label tr-micro px-4 py-2.5"
              style={{ color: 'var(--muted)' }}
              onClick={() => {
                signOut();
                window.location.href = '/';
              }}
            >
              Sign out
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
