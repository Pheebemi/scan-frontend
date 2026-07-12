'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { EmploymentRecord, Stats } from '@/lib/types';

function initials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || '?'
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recent, setRecent] = useState<EmploymentRecord[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.getStats(), api.listRecords(1)])
      .then(([s, r]) => {
        setStats(s);
        setRecent(r.results.slice(0, 5));
      })
      .catch((e) => setError(e.message));
  }, []);

  const pct = stats ? Math.min(stats.percent, 100) : 0;

  return (
    <div>
      <h1>Dashboard</h1>
      <p className="subtitle">Employment form data entry progress</p>

      {error && <div className="error">Could not reach the backend: {error}</div>}

      <div className="card hero-stat">
        <div className="big">{stats ? stats.total.toLocaleString() : '—'}</div>
        <div className="sub">
          of {stats ? stats.target.toLocaleString() : '5,000'} forms completed
        </div>
        <div className="progress">
          <span style={{ width: `${pct}%` }} />
        </div>
        <div className="sub" style={{ fontSize: '0.85rem' }}>
          {stats ? `${stats.percent}% done · ${stats.today} entered today` : 'Loading…'}
        </div>
      </div>

      <Link href="/entry" className="btn" style={{ marginBottom: 26 }}>
        ＋ New Entry
      </Link>

      <h2>Recent Entries</h2>
      <div className="card">
        {recent.length === 0 && <div className="muted">No records yet.</div>}
        {recent.map((r) => (
          <Link key={r.id} href={`/records/${r.id}`} className="record-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {r.passport_photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="avatar" src={r.passport_photo} alt={r.full_name} />
              ) : (
                <div className="avatar placeholder">{initials(r.full_name || '?')}</div>
              )}
              <div>
                <div style={{ fontWeight: 600 }}>{r.full_name || 'Unnamed'}</div>
                <div className="muted" style={{ fontSize: '0.85rem' }}>
                  {r.position_applied || '—'}
                </div>
              </div>
            </div>
            <span className="chev">›</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
