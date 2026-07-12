# CLAUDE.md — Frontend (Document Data Entry System)

## Project Overview
The frontend for an AI-powered **employment form** scanning and data entry system designed to process 5,000 physical forms efficiently. It provides a mobile-first UI for data entry operators to snap/upload forms, review AI-extracted data, attach passport photos, and save records. It talks to the Django REST backend.

> **Note:** The exact employment form is not final yet. The review-form fields below are a best-guess set of common employment-form fields. Adjust once the real form is available.

---

## Tech Stack
- **Framework:** Next.js (React)
- **Backend API:** Django REST Framework (see `../backend/CLAUDE.md`)
- **Deployment:** Vercel

---

## Core User Flow

```
Step 1 → Snap / upload document image
         ↓ AI extracts structured data automatically

Step 2 → Review extracted data in form
         ↓ User corrects any mistakes

Step 3 → Snap / upload passport photo
         ↓ Photo attached to record

Step 4 → Confirm and Save
         ↓ Record stored in PostgreSQL

Step 5 → Next document 🔄
```

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home / Dashboard | `/` | Progress stats, recent entries |
| New Entry | `/entry` | Main data entry flow (3 steps) |
| Records List | `/records` | View all saved records |
| Record Detail | `/records/[id]` | View single record with photo |
| Export | `/export` | Download Excel file |

---

## Entry Page — 3-Step Flow

```
Step 1: Document Scan
  - Camera/file upload button
  - Image preview
  - "Extract Data" button → calls /api/scan-document/
  - Loading state: "Reading document..."

Step 2: Review & Edit
  - Form pre-filled with AI extracted data
  - User can edit any field
  - "Next: Add Photo" button

Step 3: Passport Photo
  - Camera/file upload for photo
  - Photo preview
  - "Save Record" button → calls /api/records/ + /api/upload-photo/
  - Success: "Record saved! (1,243 of 5,000)" → auto-resets for next document
```

---

## Data Fields (Review Form)

The review form in Step 2 is pre-filled from the `/api/scan-document/` response. Group the inputs into sections for readability on mobile.

**Personal Information**

| Field | Input Type | Notes |
|-------|-----------|-------|
| full_name | text | Full name as on form |
| date_of_birth | date | Format: YYYY-MM-DD |
| gender | select | Male / Female |
| marital_status | select | Single / Married / Divorced / Widowed |
| nationality | text | Default: Nigerian |
| state_of_origin | text | |
| lga | text | Local Government Area of origin |
| state_of_residence | text | Default: Taraba |
| residential_address | textarea | |
| phone_number | text | |
| email | email | Optional |
| national_id_number | text | NIN |

**Next of Kin**

| Field | Input Type | Notes |
|-------|-----------|-------|
| next_of_kin_name | text | |
| next_of_kin_relationship | text/select | e.g. Spouse, Parent, Sibling |
| next_of_kin_phone | text | |
| next_of_kin_address | textarea | Optional |

**Educational Background**

| Field | Input Type | Notes |
|-------|-----------|-------|
| highest_qualification | select | SSCE / OND / HND / BSc / MSc |
| institution | text | |
| course_of_study | text | Optional |
| year_of_graduation | text | Year (YYYY) |

**Employment Details**

| Field | Input Type | Notes |
|-------|-----------|-------|
| position_applied | text | Job title / role applied for |
| department | text | Optional |
| employment_type | select | Full-time / Part-time / Contract |
| years_of_experience | text | Optional |
| previous_employer | text | Optional |
| date_available | date | Format: YYYY-MM-DD |

**Bank Details** (payroll)

| Field | Input Type | Notes |
|-------|-----------|-------|
| bank_name | text | Optional |
| account_number | text | Optional |

---

## Progress Tracking (Dashboard)

Read from the backend `/api/stats/` endpoint and display:
- **X of 5,000 documents completed**
- Progress bar percentage
- Daily entry count
- Records per user (if multiple data entry operators)

---

## Environment Variables

```env
# Next.js .env.local
NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com
```

---

## Development Notes

- Mobile-first UI (data entry operators will use phones)
- Camera access via `<input type="file" accept="image/*" capture="environment">`
- Auto-focus camera on document for best OCR results
- Offline support: consider queuing failed saves and retrying
- Multiple operators can use the system simultaneously

---

## Recommended Hosting

- **Frontend:** Vercel
- **Backend:** See `../backend/CLAUDE.md`
