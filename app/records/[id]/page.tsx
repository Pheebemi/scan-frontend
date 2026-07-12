'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { ALL_FIELDS } from '@/lib/fields';
import type { EmploymentRecord } from '@/lib/types';

export default function RecordDetailPage() {
  const params = useParams<{ id: string }>();
  const [record, setRecord] = useState<EmploymentRecord | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!params?.id) return;
    api
      .getRecord(params.id)
      .then(setRecord)
      .catch((e) => setError(e.message));
  }, [params?.id]);

  if (error) return <div className="error">{error}</div>;
  if (!record) return <div className="muted">Loading…</div>;

  return (
    <div>
      <Link href="/records" className="muted">
        ‹ Back to records
      </Link>
      <h1 style={{ marginTop: 12 }}>{record.full_name || 'Unnamed'}</h1>

      <div className="card" style={{ textAlign: 'center' }}>
        {record.passport_photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={record.passport_photo}
            alt={record.full_name}
            style={{ width: 140, height: 140, borderRadius: 12, objectFit: 'cover' }}
          />
        ) : (
          <div className="muted">No passport photo</div>
        )}
      </div>

      <div className="card">
        <dl className="dl">
          {ALL_FIELDS.map((f) => {
            const value = (record as unknown as Record<string, unknown>)[f.name];
            const val = value == null || value === '' ? '—' : String(value);
            return (
              <div key={f.name} style={{ display: 'contents' }}>
                <dt>{f.label}</dt>
                <dd>{val}</dd>
              </div>
            );
          })}
          <div style={{ display: 'contents' }}>
            <dt>Entered</dt>
            <dd>{new Date(record.created_at).toLocaleString()}</dd>
          </div>
        </dl>
      </div>

      {record.document_image && (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Original Form</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="preview" src={record.document_image} alt="Original form" />
        </div>
      )}
    </div>
  );
}
