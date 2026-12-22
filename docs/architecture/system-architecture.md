# System Architecture

This document summarizes the high-level architecture of the **Student Management System (SMS)**. It is intentionally scoped to architectural patterns and integration boundaries rather than proprietary implementation source code.

## High-Level Component Diagram

```mermaid
flowchart LR
    subgraph Client["Frontend SPA (Vercel)"]
        Web["React 19 + Vite + Tailwind CSS 4"]
        State["TanStack Query + Zustand"]
        SW["Service Worker (Web Push)"]
        Web --> State
        Web --> SW
    end

    subgraph API["Backend REST API (Render)"]
        Express["Express 5 API Gateway"]
        Sec["Security Middleware\n(Helmet, CORS, CSRF, Rate Limit, Turnstile)"]
        Auth["Auth & Session Service\n(JWT, Argon2, Device Limit, 24h Idle)"]
        RBAC["Role & Permission Guard\n(ADMIN, REGISTRAR, TEACHER, ACCOUNTANT)"]
        Core["Domain Services\n(Academics, Registrar, Teaching, Exams, Finance)"]
        Docs["Document & Export Engine\n(PDFKit, ExcelJS, DOCX, QRCode)"]
        SSE["Real-Time Event Stream\n(Server-Sent Events)"]
        Express --> Sec --> Auth --> RBAC --> Core
        Core --> Docs
        Core --> SSE
    end

    subgraph Data["Persistence Layer"]
        Mongo[("MongoDB Atlas\n(Mongoose 9)")]
    end

    subgraph External["External Integrations"]
        Chapa["Chapa Payment Gateway\n(Checkout + Webhooks)"]
        CBE["CBE Receipt Verification"]
        Mail["Email Delivery\n(Gmail API / SMTP / Brevo)"]
        Push["Web Push Service\n(VAPID)"]
        IK["ImageKit\n(Photos & Branding + Webhooks)"]
        CF["Cloudflare Turnstile\n(Bot Protection)"]
    end

    Web -->|"HTTPS / JSON + HttpOnly Cookies"| Express
    SSE -.->|"Live In-App Alerts"| Web
    Core --> Mongo
    Auth --> Mongo
    Core --> Chapa
    Chapa -->|"Signed Webhook"| Express
    Core --> CBE
    Core --> Mail
    Core --> Push
    Push -.-> SW
    Core --> IK
    IK -->|"Signed Webhook"| Express
    Sec --> CF
```

## Architectural Layers

| Layer | Responsibility | Key Technologies |
|---|---|---|
| **Presentation** | Role-isolated workspaces (`ADMIN`, `REGISTRAR`, `TEACHER`, `ACCOUNTANT`) plus public student portals (online exams, assignment submissions, fee payments, registration, document verification). | React 19, Vite, Tailwind CSS 4, React Router 7, Recharts, Lucide Icons |
| **Client State & Networking** | Server-state caching and invalidation, lightweight auth/session state, typed request wrappers, offline quiz answer buffering (IndexedDB). | TanStack Query, Zustand, Axios, React Hook Form, Zod |
| **API & Middleware** | Strict request validation, security headers, origin/CSRF checks, per-route rate limiting, bot protection, maintenance gate, centralized error mapping. | Node.js, Express 5, Zod, Helmet, CORS, `express-rate-limit` |
| **Domain Services** | Encapsulated business workflows covering academic planning, enrollment, attendance, assessment/quiz scoring, automated course-mark synchronization, GPA/ranking, invoicing, waivers, and graduation eligibility. | Modular ES modules, Mongoose 9 transactions with standalone fallback |
| **Document & Reporting** | Server-generated transcripts, certificates, ID cards, quiz result PDFs, receipts, and spreadsheet exports with Ethiopian calendar formatting. | PDFKit, ExcelJS, `docx`, QRCode |
| **Real-Time & Notifications** | In-app notification persistence, Server-Sent Events (SSE) for open tabs, and VAPID Web Push notifications via service worker. | Custom SSE stream service, `web-push`, Service Worker |

## Deployment Topology

- **Frontend:** Hosted on **Vercel** (`https://sms-two-kappa.vercel.app`) with `/api/*` rewrite rules proxying requests cleanly to the backend API so cookies stay same-origin where applicable.
- **Backend:** Hosted on **Render** as a stateless Node.js/Express 5 service behind proxy trust configuration (`TRUST_PROXY`).
- **Database:** **MongoDB** managed instance using schema validation and compound unique indexes (e.g., unique quiz slugs, one exam attempt per student per quiz, unique student offering registration).
- **External Media:** Student photos and institutional branding assets are offloaded to **ImageKit** with signed URLs and webhook sync.

## Key Design Decisions

1. **Public Student Portals Separate from Staff Auth:** Students take online exams, submit assignments, apply for admission, and pay fees through purpose-built public portals using scoped verification tokens rather than full staff accounts.
2. **Server-Authoritative Examinations:** Timers, question/option randomization, scoring, device binding, and persistent lock states are enforced exclusively on the backend; answer keys are never transmitted before submission.
3. **Unified Course Mark Policy:** Quizzes and assignments synchronize into shared `Result` components under each offering's `CourseMarkPolicy` (must sum to 100%) without overwriting unrelated components or published records.
4. **Ethiopian Calendar Native Support:** Dates are stored in UTC (`Africa/Addis_Ababa` context) and rendered consistently in the 13-month Ethiopian calendar across dashboards, reports, finance trends, and PDFs.
