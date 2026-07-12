'use client';

import { api } from '@/lib/api';

export default function ExportPage() {
  return (
    <div>
      <h1>Export</h1>
      <div className="card">
        <p className="muted" style={{ marginTop: 0 }}>
          Download all employment records as an Excel (.xlsx) file. One row per record, with the
          passport photo URL included.
        </p>
        <a className="btn" href={api.exportUrl()}>
          ⬇ Download Excel
        </a>
      </div>
    </div>
  );
}
