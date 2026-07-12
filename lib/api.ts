import type { EmploymentRecord, Paginated, RecordFormData, Stats } from './types';

const BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000';

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail = res.statusText;
    try {
      const body = await res.json();
      detail = body.error || JSON.stringify(body);
    } catch {
      /* ignore */
    }
    throw new Error(detail);
  }
  return res.json() as Promise<T>;
}

export const api = {
  base: BASE,

  async scanDocument(file: File): Promise<{ data: RecordFormData }> {
    const form = new FormData();
    form.append('image', file);
    const res = await fetch(`${BASE}/api/scan-document/`, { method: 'POST', body: form });
    return handle(res);
  },

  async uploadPhoto(file: File): Promise<{ url: string }> {
    const form = new FormData();
    form.append('photo', file);
    const res = await fetch(`${BASE}/api/upload-photo/`, { method: 'POST', body: form });
    return handle(res);
  },

  async createRecord(payload: RecordFormData): Promise<EmploymentRecord> {
    const res = await fetch(`${BASE}/api/records/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handle(res);
  },

  async listRecords(page = 1): Promise<Paginated<EmploymentRecord>> {
    const res = await fetch(`${BASE}/api/records/?page=${page}`, { cache: 'no-store' });
    return handle(res);
  },

  async getRecord(id: number | string): Promise<EmploymentRecord> {
    const res = await fetch(`${BASE}/api/records/${id}/`, { cache: 'no-store' });
    return handle(res);
  },

  async getStats(): Promise<Stats> {
    const res = await fetch(`${BASE}/api/stats/`, { cache: 'no-store' });
    return handle(res);
  },

  exportUrl(): string {
    return `${BASE}/api/export/`;
  },
};
