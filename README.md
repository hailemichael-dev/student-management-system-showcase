# 🎓 Ethiopian College & University Management System (SMS)

<div align="center">

![License](https://img.shields.io/badge/license-ISC-blue.svg?style=for-the-badge)
![Node Version](https://img.shields.io/badge/node-%3E%3D20.0.0-339933.svg?style=for-the-badge&logo=node.js)
![React Version](https://img.shields.io/badge/react-19.2-61DAFB.svg?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/vite-8.3-646CFF.svg?style=for-the-badge&logo=vite)
![Express](https://img.shields.io/badge/express-5.3-000000.svg?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/mongodb-9.11-47A248.svg?style=for-the-badge&logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-4.3-38B2AC.svg?style=for-the-badge&logo=tailwind-css)
![PWA Ready](https://img.shields.io/badge/PWA-ready-5A0FC8.svg?style=for-the-badge&logo=pwa)

**A modern, production-grade Higher Education and TVET College Management System engineered for educational institutions with native Ethiopian localized workflows.**

[Key Features](#-key-features) • [System Architecture](#-system-architecture) • [Ethiopian Localization](#-ethiopian-specialized-integrations) • [Getting Started](#-getting-started) • [API & Workspaces](#-role-workspaces) • [Deployment](#-deployment)

</div>

---

## 🌟 Overview

The **College & University SMS** is a full-stack enterprise institutional management platform built specifically to streamline academic operations, multi-program curricula, financial reconciliation, and student life cycle workflows.

Unlike standard generic school systems, it incorporates **end-to-end Ethiopian localization**, including:
- **Ethiopian Ge'ez Calendar engine** integrated with academic terms, attendance, and fee cycles.
- **Direct Commercial Bank of Ethiopia (CBE) Slip Verifier** (automated dual-channel verification for branch deposits, mobile receipts, and QR tokens).
- **Automated Chapa Payment Gateway** for instantaneous digital fees via Telebirr, CBEBirr, AwashBirr, and debit cards.
- **Flexible Academic Structures** supporting Degree, TVET Levels (1–5), and Extension/Continuing Education models.
- **Cryptographic Credential Verification** with dynamic QR-coded Transcripts, Certificates, and Student ID cards.

---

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

## 📂 Project Structure

```
sms/
├── client/                     # Frontend Application (React 19 + Vite)
│   ├── public/                 # Static assets, web app manifest, icons
│   ├── src/
│   │   ├── assets/             # Images, logos, SVG badges
│   │   ├── components/         # Reusable UI component library
│   │   │   ├── layout/         # Navigation bars, sidebars, headers per role
│   │   │   ├── registrar/      # Registrar-specific modals and forms
│   │   │   └── ui/             # Buttons, inputs, modals, cards, badges
│   │   ├── lib/                # API client (Axios), date helpers, utilities
│   │   ├── pages/              # Role-specific dashboard views and pages
│   │   │   ├── finance/        # Ledger, billing cycles, collections, reports
│   │   │   ├── portal/         # Public registration & payment checkout
│   │   │   ├── registrar/      # Academic structure, students, GPA, policies
│   │   │   └── teacher/        # Classes, grading marks, attendance, lessons
│   │   ├── store/              # Zustand state stores (Auth, UI, Notifications)
│   │   ├── App.jsx             # Route declarations and RBAC guards
│   │   ├── index.css           # Tailwind CSS imports & theme definitions
│   │   └── main.jsx            # React root mount
│   ├── package.json            # Client dependencies and build scripts
│   ├── vercel.json             # Vercel SPA routing & API proxy rules
│   └── vite.config.js          # Vite config with PWA & React plugins
│
├── server/                     # Backend API Application (Node.js + Express 5)
│   ├── scripts/                # Database seeding & administrative CLI utilities
│   │   ├── academic-setup.js   # Initializes departments, degrees, and levels
│   │   ├── seed-admin.js       # Seeds the root administrator account
│   │   ├── generate-env.js     # Generates secure secrets and VAPID keys
│   │   └── test-mail.js        # Validates Gmail API / SMTP connectivity
│   ├── src/
│   │   ├── config/             # DB connection, permissions matrix, mail setup
│   │   ├── controllers/        # Request handling and response logic
│   │   ├── middleware/         # Auth verification, rate limiting, error handlers
│   │   ├── models/             # Mongoose schemas (Users, Academic, Payments)
│   │   ├── routes/             # Express API routing by functional domain
│   │   ├── services/           # Core business logic, CBE & Chapa processors
│   │   ├── utils/              # Ethiopian date conversion, device & geo parsers
│   │   ├── validators/         # Zod input schemas for server validation
│   │   ├── __tests__/          # Vitest unit and integration test suites
│   │   ├── app.js              # Express app configuration & middlewares
│   │   └── server.js           # Server bootstrap and HTTP listener
│   ├── .env.example            # Environment variables template
│   └── package.json            # Server dependencies and test scripts
│
└── README.md                   # Project documentation
```

---
## ⚡ Getting Started

### Prerequisites
- **Node.js**: `v20.x` or higher
- **MongoDB**: `v6.x` or higher (Local instance or MongoDB Atlas)
- **Package Manager**: `npm` (v10+) or `pnpm`

---

---

### 1. Configure Backend Server

```bash
cd server
npm install
```

Create a `.env` file inside `server/` (copy from `.env.example`):
```bash
cp .env.example .env
```

Generate cryptographically secure secrets and VAPID web-push keys:
```bash
npm run gen:env
```

Fill in the required configuration parameters:
```env
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://localhost:27017/sms

# Security
JWT_ACCESS_SECRET=your_generated_jwt_secret
CODE_HMAC_SECRET=your_generated_hmac_secret

# Push Notifications (from npm run gen:env)
VAPID_PUBLIC_KEY=your_vapid_public_key
VAPID_PRIVATE_KEY=your_vapid_private_key
VAPID_SUBJECT=mailto:admin@example.com

# Payment Gateways (Optional for local dev)
CHAPA_PUBLIC_KEY=CHAPUBK_TEST-xxxxxxxxxxxx
CHAPA_SECRET_KEY=CHASECK_TEST-xxxxxxxxxxxx
CHAPA_WEBHOOK_SECRET=your_webhook_secret_hash
```

---

### 2. Seed Database

Run the provided seeding scripts to set up initial academic structures and an administrator:

```bash
# 1. Seed the default super administrator
npm run seed:admin

# 2. Seed default academic structures (Departments, Programs, Grading bands)
npm run academic:setup
```

Start the backend development server:
```bash
npm run dev
# Server will run on http://localhost:5000
```

---

### 3. Configure & Run Client

Open a new terminal window:

```bash
cd client
npm install
```

Verify `client/.env`:
```env
VITE_API_URL=/api
VITE_VAPID_PUBLIC_KEY=your_vapid_public_key
# Optional: Cloudflare Turnstile public key
VITE_TURNSTILE_SITE_KEY=0x4AAAAAA...
```

Start the Vite development server:
```bash
npm run dev
# Client will run on http://localhost:5173
```

Visit **http://localhost:5173** and log in with your seeded administrator credentials!

---

## 🛡️ Role Workspaces & Default Capabilities

```
┌────────────────────────────────────────────────────────────────────────┐
│                        ROLE-BASED WORKSPACES                           │
├─────────────┬──────────────────────────────────────────────────────────┤
│ ADMIN       │ • System Configuration & Global Settings                 │
│             │ • User Management & Access Provisioning                  │
│             │ • Audit Logs, Security Policies & Session Monitor        │
│             │ • Institution-Wide Announcements                         │
├─────────────┼──────────────────────────────────────────────────────────┤
│ REGISTRAR   │ • Academic Structure (Departments, Programs, Levels)     │
│             │ • Admissions & Online Application Review                 │
│             │ • Student Master Roster & Cohort Enrollment              │
│             │ • Authoritative Grading Policy & GPA Calculations        │
│             │ • Generation of Transcripts, Certificates & Student IDs  │
├─────────────┼──────────────────────────────────────────────────────────┤
│ FINANCE     │ • Tuition Fee Structure & Payment Cycles                 │
│             │ • Automated Student Account Holds (Overdue Policies)     │
│             │ • Ledger Tracking, Fee Waivers & Scholarship Grants      │
│             │ • Bank Slip Verification & Chapa Reconciliation          │
│             │ • Financial Reports Export (Excel/PDF)                   │
├─────────────┼──────────────────────────────────────────────────────────┤
│ TEACHER     │ • Assigned Classes & Course Management                   │
│             │ • Assessment Mark Submission (Continuous Assessment)     │
│             │ • Attendance Management                                  │
│             │ • Course Materials & Syllabus Publishing                 │
├─────────────┼──────────────────────────────────────────────────────────┤
│ STUDENT     │ • Personal Academic Progress & Course History            │
│             │ • Online Tuition Settlement via Telebirr / CBEBirr       │
│             │ • Official Grade Reports & Transcript Downloads          │
│             │ • Noticeboard & Class Schedules                          │
└─────────────┴──────────────────────────────────────────────────────────┘
```

---

## 🧪 Testing

The platform features an automated test suite powered by **Vitest** and **Supertest**, covering:
- Signature validation and idempotency for payment gateways (`chapa.test.js`).
- CBE transaction slip pattern matching and multi-format parsing (`cbeVerifier.test.js`).
- Ethiopian date algorithm conversion verification (`dateConversion.test.js`).
- Registrar permissions, grading policy contiguity, and student workflows (`registrar.test.js`).
- Faculty course ownership and continuous assessment policies (`teacher.test.js`).

Run the test suite:
```bash
cd server
npm test
```

---

## 🚢 Deployment

### Production Architecture
- **Client (Frontend):** Deploy to [Vercel](https://vercel.com) or [Cloudflare Pages](https://pages.cloudflare.com).
  - The repository includes a pre-configured `client/vercel.json` with rewrite rules pointing `/api/*` to the backend server.
- **Server (Backend API):** Deploy to [Render](https://render.com), [Railway](https://railway.app), or an Ubuntu VPS.
  - Set `NODE_ENV=production`.
  - Set `TRUST_PROXY=1` (or appropriate proxy hop count).
  - Ensure background workers / webhooks are whitelisted.
- **Database:** [MongoDB Atlas](https://www.mongodb.com/atlas) with automated backups and replica sets.

> [!TIP]
> When deploying on Render Free or similar platforms where standard SMTP ports (25, 465, 587) are restricted, utilize the included **Gmail OAuth2 HTTPS pipeline** (`npm run google:token`) or **Brevo API** for 100% reliable transactional email delivery.

---

## 🔒 Security Best Practices

- **Zero-Secret Client:** Private encryption keys, webhook secrets, and image management keys reside exclusively on the server.
- **Sanitized MongoDB Queries:** Parameterized queries with strict validation schemas prevent NoSQL injection attacks.
- **Strict Password Policies:** Passwords hashed with high-memory **Argon2id**.
- **Timing-Safe Verifications:** Webhook cryptographic signatures are verified using constant-time byte comparisons (`crypto.timingSafeEqual`) to prevent timing side-channel attacks.
- **Turnstile Bot Mitigation:** Protects public login and registration endpoints against brute-force credential stuffing.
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
