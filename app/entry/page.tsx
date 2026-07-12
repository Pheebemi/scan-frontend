'use client';

import { useState } from 'react';
import ImagePicker from '@/app/components/ImagePicker';
import { api } from '@/lib/api';
import { FIELD_GROUPS } from '@/lib/fields';
import type { RecordFormData } from '@/lib/types';

type Step = 1 | 2 | 3;

const EMPTY: RecordFormData = {};

export default function EntryPage() {
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<RecordFormData>(EMPTY);
  const [docFile, setDocFile] = useState<File | null>(null);
  const [docPreview, setDocPreview] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState<{ n: number; target: number } | null>(null);

  function reset() {
    setStep(1);
    setForm(EMPTY);
    setDocFile(null);
    setDocPreview('');
    setPhotoFile(null);
    setPhotoPreview('');
    setError('');
    setSaved(null);
  }

  function onDocPicked(file: File) {
    setDocFile(file);
    setDocPreview(URL.createObjectURL(file));
    setError('');
  }

  async function extract() {
    if (!docFile) return;
    setLoading(true);
    setError('');
    try {
      const { data } = await api.scanDocument(docFile);
      setForm(data);
      setStep(2);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function onPhotoPicked(file: File) {
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  }

  function updateField(name: string, value: string) {
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function save() {
    setLoading(true);
    setError('');
    try {
      const payload: RecordFormData = { ...form };
      if (photoFile) {
        const { url } = await api.uploadPhoto(photoFile);
        payload.passport_photo = url;
      }
      await api.createRecord(payload);
      const stats = await api.getStats();
      setSaved({ n: stats.total, target: stats.target });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  if (saved) {
    return (
      <div className="card success-screen">
        <div className="check">✓</div>
        <h1>Record saved!</h1>
        <p className="muted">
          {saved.n.toLocaleString()} of {saved.target.toLocaleString()} forms completed
        </p>
        <div style={{ marginTop: 20 }}>
          <button className="btn success" onClick={reset}>
            ＋ Next Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1>New Entry</h1>
      <p className="subtitle">
        {step === 1 && 'Scan or upload the employment form.'}
        {step === 2 && 'Review the extracted details.'}
        {step === 3 && 'Add a passport photo and save.'}
      </p>

      <div className="steps">
        {[1, 2, 3].map((s, i) => (
          <div key={s} style={{ display: 'contents' }}>
            <div className={`dot ${step === s ? 'active' : step > s ? 'done' : ''}`}>
              {step > s ? '✓' : s}
            </div>
            {i < 2 && <div className={`bar ${step > s ? 'active' : ''}`} />}
          </div>
        ))}
      </div>

      {error && <div className="error">{error}</div>}

      {step === 1 && (
        <div className="card">
          <ImagePicker
            onPick={onDocPicked}
            preview={docPreview}
            cameraLabel="Snap Form"
            uploadLabel="Upload Form"
            cameraFacing="environment"
          />
          <div style={{ marginTop: 18 }}>
            <button className="btn" onClick={extract} disabled={!docFile || loading}>
              {loading ? (
                <>
                  <span className="spinner" /> Reading document…
                </>
              ) : (
                '✨ Extract Data'
              )}
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          {FIELD_GROUPS.map((group) => (
            <div className="card" key={group.title}>
              <h2 style={{ marginTop: 0 }}>{group.title}</h2>
              {group.fields.map((field) => {
                const value = (form as Record<string, unknown>)[field.name];
                const val = value == null ? '' : String(value);
                return (
                  <div className="field" key={field.name}>
                    <label htmlFor={field.name}>{field.label}</label>
                    {field.type === 'textarea' ? (
                      <textarea
                        id={field.name}
                        rows={2}
                        value={val}
                        onChange={(e) => updateField(field.name, e.target.value)}
                      />
                    ) : field.type === 'select' ? (
                      <select
                        id={field.name}
                        value={val}
                        onChange={(e) => updateField(field.name, e.target.value)}
                      >
                        {field.options?.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={field.name}
                        type={field.type}
                        value={val}
                        onChange={(e) => updateField(field.name, e.target.value)}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          ))}
          <div className="btn-row">
            <button className="btn secondary" onClick={() => setStep(1)}>
              ‹ Back
            </button>
            <button className="btn" onClick={() => setStep(3)}>
              Next: Add Photo ›
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <div className="card">
            <ImagePicker
              onPick={onPhotoPicked}
              preview={photoPreview}
              previewClassName="preview avatar-preview"
              cameraLabel="Take Photo"
              uploadLabel="Upload Photo"
              cameraFacing="user"
            />
            <p className="muted" style={{ fontSize: '0.85rem', marginBottom: 0 }}>
              Photo is optional — you can save without one.
            </p>
          </div>
          <div className="btn-row">
            <button className="btn secondary" onClick={() => setStep(2)}>
              ‹ Back
            </button>
            <button className="btn success" onClick={save} disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" /> Saving…
                </>
              ) : (
                '✓ Save Record'
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
