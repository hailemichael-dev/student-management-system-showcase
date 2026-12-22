# Student Management System (SMS) — Portfolio Showcase

A full-stack College and University **Student Management System** built to manage institutional administration, registrar operations, academic planning, teaching, secure online examinations, automated grading, finance/billing, and QR-verifiable official documents in a single platform.

**Live Application:** [https://sms-two-kappa.vercel.app](https://sms-two-kappa.vercel.app)

> **Proprietary Portfolio Notice:** This public repository is a showcase containing architecture documentation, actual application screenshots, database diagrams, and sanitized code examples for technical evaluation. The complete production source code is private and is **not** distributed here. See [LICENSE.txt](LICENSE.txt).

---

## Problem & Purpose

Higher education institutions frequently run admissions, course registration, attendance, assessments, online exams, grading, transcripts, and tuition collection across disconnected tools and spreadsheets. This platform consolidates those workflows into four role-isolated workspaces (`ADMIN`, `REGISTRAR`, `TEACHER`, `ACCOUNTANT`) paired with dedicated public portals for students (online examinations, assignment uploads, fee payments, registration, and document verification).

**Intended Users:** College administrators, registrars, faculty/instructors, finance/accountant officers, and students.

---

## Application Screenshots

All screenshots below are captured directly from the working application.

### Authentication & Access Control

![Split-Screen Sign-In Portal](screenshots/auth/login-portal.png)

**Sign-In Portal** — Two-column institutional authentication screen featuring email/password sign-in, Cloudflare Turnstile verification, direct email verification and password reset links, new-device 2-step verification, a 2-active-device session limit with fullscreen warning modal, and 24-hour inactivity session expiry.

---

### Administrator Workspace

![Administrator Dashboard](screenshots/admin/admin-dashboard.png)

**Administrator Dashboard** — Live institutional overview displaying Ethiopian calendar date (`Tahsas 13, 2019`), active staff and session counts, 7-day sign-in success rate, platform activity trends, staff distribution by role, audit log navigation, announcements, export center, and system settings.

---

### Registrar Workspace

![Registrar Dashboard](screenshots/registrar/registrar-dashboard.png)

**Registrar Dashboard** — Academic command center tracking active students, open course offerings, pending results awaiting review/publishing, certificate readiness, department performance charts, grade distribution breakdown, active students by programme, enrolment by year, and qualification mix.

---

### Teacher Workspace

![Teacher Dashboard](screenshots/teacher/teacher-dashboard.png)

**Teacher Dashboard** — Programme-scoped faculty workspace displaying class enrollment vs. assessments, assessment workflow status, class size treemap, credit-hour bubble breakdown, submission progress gauge, and direct navigation to attendance, assessments, Quizzes & Exams, course mark policies, automated course marks, and department student ranking.

---

### Accountant & Finance Workspace

![Accountant Finance Dashboard](screenshots/finance/finance-dashboard.png)

**Finance Dashboard** — Tuition and fee operations hub featuring monthly payment cycles, student collections, official receipts ledger, waivers and grants, overdue holds, a 13-month Ethiopian calendar collection trend chart (`Mes`–`Sen`), 97% collection-rate gauge, charge status distribution, programme settlement tracking, and payment channel breakdown.

---

### Student Public Portals

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshots/student/assessment-portal.png" alt="Public Assessment Submission Portal" />
      <p><strong>Assessment Submission Portal</strong> — Private link workflow with live deadline countdown, course mark value, Student ID + assessment code verification, and direct PDF/Word document upload without exposing other students' submissions.</p>
    </td>
    <td width="50%" valign="top">
      <img src="screenshots/student/online-quiz-exam.png" alt="Online Examination Portal" />
      <p><strong>Online Quiz &amp; Examination Portal</strong> — Distraction-free desktop examination interface with human-readable slug URLs (<code>/quiz/:quizCode</code>), single-field Student ID login, server-authoritative countdown timer, question navigator, MongoDB + IndexedDB autosave indicator, strict fullscreen/focus security lock, and drag-and-drop matching questions.</p>
    </td>
  </tr>
</table>

---

## Verified Key Features

All features below have been verified directly against the production codebase.

### Administration & Security
- Role-based access control (`ADMIN`, `REGISTRAR`, `TEACHER`, `ACCOUNTANT`) backed by a centralized permission map.
- Staff account lifecycle with email confirmation links, account setup tickets, password reset codes, and optional 2-step verification.
- **2-device active session limit** across all roles; a 3rd login attempt shows a clean fullscreen warning without interrupting or exposing controls over the 2 existing sessions.
- **24-hour inactivity expiry** targeting only idle devices; explicit logout updates the session record status to `logged_out` in MongoDB and immediately frees the slot.
- System settings, maintenance mode gate (with admin recovery route), audit logs, global search, and export center.

### Registrar & Academic Operations
- Academic structure management: departments, programmes, courses, academic years, terms, batches, and Ethiopian calendar events.
- Curriculum planning, course offerings, cohort-based student registration, and progression tracking.
- Student lifecycle from self-service online application and tracking to active enrollment and graduation evaluation.
- Grading policy management (including repeat policies), result review/publishing locks, GPA calculations, and rankings.
- Server-generated PDF **ID cards**, **transcripts**, and **certificates** with QR-based public authenticity verification (`/verify/:verificationId`).

### Teaching, Course Marks & Online Examinations
- Programme- and offering-scoped access restricting teachers strictly to assigned departments/programmes.
- Attendance sheets with daily marking and finalization workflows.
- Assessment management with private document submission portals and automated grading integration.
- **Course Mark Policy & Auto-Sync:** Component weights validate to 100% and automatically synchronize approved assignment/project/presentation marks and finalized closed quiz totals into shared `Result` records without manual re-entry or overwriting unrelated components.
- **Online Quiz & Exam Engine:**
  - Unique public slug URLs (`/quiz/:quizCode`) and single-field Student ID login (+ optional PIN).
  - Single-answer MCQ, True/False, and **drag-and-drop-only Matching** questions (Column A/B separated, drag back to change answers, per-pair partial scoring).
  - Cryptographically shuffled question order, MCQ options, and Matching Column B persisted per student attempt.
  - Desktop/laptop device classification (independent of viewport size or browser zoom — touchscreen laptops allowed, mobile/tablets blocked).
  - Strict fullscreen and focus monitoring with persistent MongoDB security lock, Argon2-hashed teacher unlock secret, live monitoring, extra-time adjustments, and instant teacher notifications (in-app, SSE, and Web Push).
  - One-browser device binding per active attempt (released on submission/expiry) with teacher-authorized browser rebinding.
  - Reliable MongoDB autosaving plus revision-guarded IndexedDB offline recovery.
  - Individual ownership-checked result PDF downloads respecting result-visibility settings.
- **Department Student Ranking:** Credit-hour-weighted rankings across authorized departments using official published results, deterministic tie handling, filters, and Excel/PDF exports.

### Finance & Billing
- Monthly payment cycles, automated student charges, late fee calculation, deadline extensions, waivers/grants, and award payments.
- Manual payment review, **Chapa** hosted checkout integration (with signed webhook verification), and **CBE** receipt verification.
- Official printable payment receipts, overdue holds, and 13-month Ethiopian calendar collection analytics and exports.

### Localization & Real-Time Notifications
- Native **13-month Ethiopian calendar** (`Meskerem`–`Pagume`) with `Africa/Addis_Ababa` timezone handling across UI views, charts, and exports.
- Persistent in-app notifications paired with **Server-Sent Events (SSE)** for open tabs and **VAPID Web Push** via service worker.

---

## Technology Stack

| Category | Technologies |
|---|---|
| **Frontend** | React 19, Vite 8, Tailwind CSS 4, React Router 7, TanStack Query 5, TanStack Table 9, Zustand 5, React Hook Form, Zod 4, Axios, Recharts, Lucide React, Sonner |
| **Backend** | Node.js (ES Modules), Express 5, Mongoose 9, Zod 4, Pino HTTP logging, Compression, Cookie Parser, CORS |
| **Database** | MongoDB (Mongoose ODM with compound unique indexes and optional transaction support with standalone fallback) |
| **Auth & Security** | Argon2id password/secret hashing, JWT (short-lived in-memory access token + rotating `HttpOnly` refresh cookie), Helmet, `express-rate-limit`, CSRF/origin checks, Cloudflare Turnstile, device tracking |
| **Payments** | Chapa (`chapa-nodejs` + HMAC-signed webhooks), CBE receipt verification (`pdf-parse` + verification workflow) |
| **Email & Storage** | Gmail API / Nodemailer SMTP / Brevo API, ImageKit (`@imagekit/nodejs` + signed webhooks) |
| **Documents & Exports** | PDFKit, ExcelJS, `docx`, `qrcode` |
| **Real-Time & Push** | Server-Sent Events (SSE), Web Push (`web-push` + Service Worker) |
| **Testing & Tooling** | Vitest 5, Supertest 7, MongoDB Memory Server, ESLint 10, Prettier |
| **Deployment** | Vercel (Frontend SPA + `/api` rewrite proxy), Render (Backend REST API), MongoDB Atlas |

---

## System Architecture

```mermaid
flowchart LR
    Client["React 19 SPA\n(Vercel)"] -->|"HTTPS + HttpOnly Cookies"| API["Express 5 REST API\n(Render)"]
    API --> Security["Helmet · CORS · CSRF · Rate Limit · Turnstile"]
    Security --> Auth["JWT · Argon2 · 2-Device Limit · 24h Idle Expiry"]
    Auth --> RBAC["RBAC & Programme Scope Guard"]
    RBAC --> Services["Domain Services\n(Admin · Registrar · Teacher · Exams · Finance)"]
    Services --> DB[("MongoDB\n(Mongoose 9)")]
    Services --> Docs["PDFKit · ExcelJS · DOCX · QRCode"]
    Services --> External["Chapa · CBE · Gmail/SMTP/Brevo · ImageKit · Web Push"]
    Services -.->|"SSE Live Alerts"| Client
```

See detailed architecture documentation:
- [System Architecture](docs/architecture/system-architecture.md)
- [Database ERD & Integrity Constraints](docs/architecture/database-erd.md)
- [Authentication & Session Security Flow](docs/architecture/authentication-flow.md)
- [API Architecture Overview](docs/api/api-overview.md)

---

## Simplified Showcase Structure

```text
student-management-system-showcase/
├── README.md
├── LICENSE.txt
├── .gitignore
├── screenshots/
│   ├── auth/         # Split-screen login portal
│   ├── admin/        # Administrator dashboard
│   ├── registrar/    # Registrar analytics & records dashboard
│   ├── teacher/      # Teacher classes, marks & exams dashboard
│   ├── finance/      # Accountant 13-month finance dashboard
│   └── student/      # Public assessment & online exam portals
├── docs/
│   ├── architecture/
│   │   ├── system-architecture.md
│   │   ├── database-erd.md
│   │   └── authentication-flow.md
│   ├── api/
│   │   └── api-overview.md
│   └── demo/
│       └── demo-video.md
└── examples/
    ├── validation.example.js
    ├── api-design.example.js
    ├── calendar.example.js
    └── permissions.example.js
```

---

## Selected Sanitized Examples

Small, standalone examples derived from architectural patterns in the application (no secrets, tokens, or proprietary production internals):

- [`examples/validation.example.js`](examples/validation.example.js) — Strict Zod schema validation with cross-field checks.
- [`examples/api-design.example.js`](examples/api-design.example.js) — Consistent error envelope, async wrapper, and layered route middleware pattern.
- [`examples/calendar.example.js`](examples/calendar.example.js) — UTC-to-Ethiopian 13-month calendar conversion (`Africa/Addis_Ababa`).
- [`examples/permissions.example.js`](examples/permissions.example.js) — Centralized role-to-permission RBAC map.

---

## Demo & Walkthrough

- **Live URL:** [https://sms-two-kappa.vercel.app](https://sms-two-kappa.vercel.app)
- **Walkthrough Guide & Video Placeholder:** [docs/demo/demo-video.md](docs/demo/demo-video.md)

Staff dashboards require provisioned accounts; public demo credentials are intentionally omitted to keep live data protected.

---

## Security & Intellectual Property

- All source code for the production frontend and backend remains in a private repository.
- This showcase repository contains zero `.env` files, API keys, JWT secrets, VAPID keys, SMTP credentials, payment credentials, or production database records.
- All rights are reserved under [LICENSE.txt](LICENSE.txt). No open-source license is granted.

---

## Contact

- **Developer:** Hailemichael Shitaye Tewachew
- **GitHub:** https://github.com/hailemichael-dev
- **LinkedIn:** www.linkedin.com/in/haile-michael-dev
- **Email:** haielmichaelshitaye2@gmail.com
- **Portfolio:** `[https://your-portfolio-url.com]`
