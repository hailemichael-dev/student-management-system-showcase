# API Architecture Overview

The backend exposes a modular Express 5 REST API mounted under `/api`. This overview documents major API domains and responsibilities without exposing sensitive internal parameters, secrets, or proprietary scoring/payment internals.

## Route Namespaces

| Base Path | Access Scope | Primary Responsibilities |
|---|---|---|
| `/api/health`, `/api/status` | Public | Health check and lightweight institution/maintenance status for client startup. |
| `/api/auth` | Public / Authenticated | Sign-in, 2-step/new-device verification, token refresh, logout, email verification, account setup, password reset, own profile & preferences, active device listing. |
| `/api/admin` | `ADMIN` | Overview metrics, analytics, staff user management, global session monitoring/termination, audit logs, announcements, system settings, export center. |
| `/api/registrar` | `REGISTRAR` | Academic structure (departments, programmes, courses, years, terms, batches, calendar), curriculum plans, offerings, course registrations, student lifecycle, online applications, grading policy, result review/publish, GPA, graduation evaluations, ID cards, transcripts, certificates, reports. |
| `/api/teacher` | `TEACHER` | Scoped dashboard, assigned offerings, rosters, attendance marking/finalization, assessments & portals, course mark policies, automated course marks, online quizzes & exams (builder, live monitor, security events, extra time, device rebind, exports), department ranking, materials, reports. |
| `/api/finance` | `ACCOUNTANT` (+ read scopes) | Dashboard, payment cycles, student charges, collections, payments ledger, manual payment review, waivers/grants, deadline extensions, award payments, overdue holds, 13-month finance analytics and exports. |
| `/api/public/quizzes` | Public (Scoped Exam Token) | Public quiz lookup by slug (`:quizCode`), single-field Student ID verification, attempt start/resume, answer autosave (single & bulk), security event recording, teacher unlock verification, submission, ownership-checked result PDF download. |
| `/api/public` (Assessments) | Public (Scoped Code) | Assignment document portal metadata, verification, document upload, and submission status. |
| `/api/public` / `/api/portal` (Registration & Payments) | Public | Self-service online student application/tracking and student monthly fee payment verification (Chapa checkout & CBE receipt check). |
| `/api/verify/:verificationId` | Public | Minimal authenticity verification for issued certificates and transcripts via opaque ID / QR code. |
| `/api/notifications`, `/api/search` | Authenticated | Persistent notifications, SSE real-time stream, Web Push subscription management, and role-scoped global search. |
| `/api/webhooks/*` | Signed External Callers | Raw-body verified webhooks for ImageKit media events and Chapa payment notifications. |

## API Conventions

- **Validation:** Every request body, query string, and route param is validated using strict **Zod** schemas before reaching controllers.
- **Error Envelope:** Consistent JSON format `{ code, message, data? }` mapped through a centralized Express error handler (`AppError`) without leaking stack traces.
- **Pagination & Filtering:** Collection endpoints accept standardized page, limit, search, status, and academic-period query parameters.
- **Auditability:** Security-sensitive mutations (auth, role changes, quiz lifecycle, result publishing, waivers, document issuance, device rebinds) record structured `AuditLog` entries.
- **Cache Discipline:** All `/api` responses include `Cache-Control: no-store`.
