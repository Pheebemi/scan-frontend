'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { EmploymentRecord } from '@/lib/types';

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

export default function RecordsPage() {
  const [records, setRecords] = useState<EmploymentRecord[]>([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .listRecords(page)
      .then((r) => {
        setRecords(r.results);
        setCount(r.count);
        setHasNext(Boolean(r.next));
      })
      .catch((e) => setError(e.message));
  }, [page]);

  return (
    <div>
      <h1>Records ({count.toLocaleString()})</h1>
      {error && <div className="error">{error}</div>}
      <div className="card">
        {records.length === 0 && <div className="muted">No records yet.</div>}
        {records.map((r) => (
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
                  {r.position_applied || '—'} · {r.phone_number || 'no phone'}
                </div>
              </div>
            </div>
            <span className="chev">›</span>
          </Link>
        ))}
      </div>

      <div className="btn-row">
        <button
          className="btn secondary"
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
        >
          ‹ Prev
        </button>
        <button className="btn secondary" disabled={!hasNext} onClick={() => setPage((p) => p + 1)}>
          Next ›
        </button>
      </div>
    </div>
  );
}
