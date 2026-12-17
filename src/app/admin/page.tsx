'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/illustrations';
import { useApp } from '@/lib/store';
import { getSupabase } from '@/lib/supabase';
import type { AccessStatus } from '@/lib/types';

interface MemberRow {
  id: string;
  name: string | null;
  email: string | null;
  joined_at: string | null;
  access_status: AccessStatus;
}

const STATUS_LABEL: Record<AccessStatus, string> = {
  pending: 'Awaiting approval',
  approved: 'Approved',
  denied: 'Denied',
};

/** Academy admin page: approve or deny members. Admin-only (profiles.is_admin). */
export default function AdminPage() {
  const account = useApp((s) => s.account);
  const hydrated = useApp((s) => s.hydrated);
  const [members, setMembers] = useState<MemberRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const sb = getSupabase();
    if (!sb) {
      setError('Member management needs the Supabase backend configured.');
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error: err } = await sb
      .from('profiles')
      .select('id, name, email, joined_at, access_status')
      .order('joined_at', { ascending: false });
    if (err) setError(err.message);
    else setMembers((data ?? []) as MemberRow[]);
    setLoading(false);
  }

  useEffect(() => {
    if (hydrated && account?.isAdmin) void load();
    else if (hydrated) setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, account?.isAdmin]);

  async function setAccess(id: string, accessStatus: AccessStatus) {
    const sb = getSupabase();
    if (!sb) return;
    setBusyId(id);
    setError(null);
    const { error: err } = await sb
      .from('profiles')
      .update({ access_status: accessStatus, updated_at: new Date().toISOString() })
      .eq('id', id);
    setBusyId(null);
    if (err) setError(err.message);
    else
      setMembers((m) =>
        m.map((row) => (row.id === id ? { ...row, access_status: accessStatus } : row)),
      );
  }

  if (!hydrated) return <AdminShell loading />;

  if (!account) {
    return (
      <AdminShell>
        <p className="t-body" style={{ color: 'var(--muted)' }}>
          Sign in as the academy admin to manage members.
        </p>
      </AdminShell>
    );
  }

  if (!account.isAdmin) {
    return (
      <AdminShell>
        <p className="t-body" style={{ color: 'var(--muted)' }}>
          This page is for the academy admin only.
        </p>
        <Link href="/app" className="btn-primary mt-5 inline-block">
          Back to the academy
        </Link>
      </AdminShell>
    );
  }

  const pendingCount = members.filter((m) => m.access_status === 'pending').length;

  return (
    <AdminShell>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="t-title" style={{ fontSize: '1.55rem' }}>
            Members
          </h1>
          <p className="t-body" style={{ color: 'var(--muted)' }}>
            {pendingCount > 0
              ? `${pendingCount} member${pendingCount === 1 ? '' : 's'} awaiting your approval.`
              : 'Everyone who asked for access has been handled.'}
          </p>
        </div>
        <button className="btn-primary" onClick={() => void load()}>
          Refresh
        </button>
      </div>

      {error && (
        <p className="t-body mb-4 rounded-card border border-line p-3" style={{ color: 'var(--danger, #b3261e)' }}>
          {error}
        </p>
      )}

      {loading ? (
        <p className="t-body" style={{ color: 'var(--muted)' }}>
          Loading members…
        </p>
      ) : members.length === 0 ? (
        <p className="t-body" style={{ color: 'var(--muted)' }}>
          No members yet — they will appear here as people sign up.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {members.map((m) => (
            <li
              key={m.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line p-4"
              style={{ background: 'var(--card)' }}
            >
              <div className="min-w-0">
                <p className="t-label truncate" style={{ color: 'var(--text)' }}>
                  {m.name || 'Unnamed'}{' '}
                  <span style={{ color: 'var(--muted)', fontWeight: 400 }}>· {m.email}</span>
                </p>
                <p className="t-label" style={{ color: 'var(--muted)', fontWeight: 400 }}>
                  Joined {String(m.joined_at ?? '').slice(0, 10)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="rounded-full px-3 py-1 text-white t-label"
                  style={{
                    background:
                      m.access_status === 'approved'
                        ? 'var(--primary)'
                        : m.access_status === 'denied'
                          ? 'var(--danger, #b3261e)'
                          : 'var(--muted)',
                    fontSize: 12,
                  }}
                >
                  {STATUS_LABEL[m.access_status] ?? m.access_status}
                </span>
                {m.access_status !== 'approved' && (
                  <button
                    className="btn-primary"
                    disabled={busyId === m.id}
                    onClick={() => void setAccess(m.id, 'approved')}
                  >
                    {busyId === m.id ? '…' : 'Approve'}
                  </button>
                )}
                {m.access_status !== 'denied' && (
                  <button
                    className="rounded-card border border-line px-4 py-2 t-label tr-micro"
                    style={{ color: 'var(--muted)' }}
                    disabled={busyId === m.id}
                    onClick={() => void setAccess(m.id, 'denied')}
                  >
                    Deny
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}

function AdminShell({ children, loading }: { children?: React.ReactNode; loading?: boolean }) {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: 'var(--bg)' }}>
      <header className="border-b border-line" style={{ background: 'var(--primary)' }}>
        <div className="container-x flex h-16 items-center justify-between">
          <Link href="/app" aria-label="Academy home">
            <Logo />
          </Link>
          <Link href="/app" className="t-label tr-micro" style={{ color: '#fff' }}>
            Back to the academy
          </Link>
        </div>
      </header>
      <main className="container-x flex-1 py-8 md:py-10">
        {loading ? (
          <p className="t-body" style={{ color: 'var(--muted)' }}>
            Loading…
          </p>
        ) : (
          children
        )}
      </main>
    </div>
  );
}
