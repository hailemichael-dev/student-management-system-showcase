# Authentication, Authorization & Session Security Flow

This document explains how staff authentication, role-based access control (RBAC), device limits, and public exam session isolation work together without exposing internal secrets or cryptographic keys.

## Staff Login & Session Lifecycle

```mermaid
sequenceDiagram
    participant U as Staff Browser
    participant API as Express 5 API
    participant DB as MongoDB
    participant Mail as Email Service

    U->>API: POST /api/auth/login (email, password, Turnstile token)
    API->>DB: Verify Argon2 password hash & account status
    API->>DB: Check known device & 2FA policy
    alt New device or 2FA enabled
        API->>Mail: Send 6-digit verification code
        API-->>U: 200 requires2fa + short-lived ticket
        U->>API: POST /api/auth/login/verify (ticket, code)
    end
    API->>DB: Expire ONLY sessions idle >= 24h (status: expired)
    API->>DB: Count remaining active devices (max 2 for all roles)
    alt 2 other active devices already signed in
        API-->>U: 403 DEVICE_LIMIT (no existing session modified)
        Note over U: Shows fullscreen warning modal only
    else Slot available (or same device)
        API->>DB: Create Session (status: active) + KnownDevice
        API-->>U: Set HttpOnly refresh cookie + short-lived Bearer JWT
    end

    Note over U,API: On explicit Sign Out
    U->>API: POST /api/auth/logout
    API->>DB: Update Session status: active -> logged_out
    API-->>U: Clear cookie (slot freed immediately)
```

## Security Controls Summary

| Control | Design Approach |
|---|---|
| **Password Hashing** | Argon2id password hashing with dummy-hash timing equalization on unknown emails. |
| **Token Architecture** | Short-lived Bearer access JWT kept strictly in memory (never written to `localStorage`); rotating `HttpOnly` refresh cookie with reuse detection and grace window for concurrent tabs. |
| **2-Device Session Limit** | Enforced across **all** roles (`ADMIN`, `REGISTRAR`, `TEACHER`, `ACCOUNTANT`). A 3rd device receives a fullscreen warning modal and cannot inspect or terminate the 2 active sessions. |
| **24-Hour Inactivity Expiry** | Active sessions track `lastSeenAt` (throttled writes). After 24 hours of inactivity, **only** the idle device transitions to `status: 'expired'`; active devices stay signed in. |
| **Explicit Logout State** | Signing out transitions the matching MongoDB session row to `status: 'logged_out'` (`loggedOutAt` timestamped), immediately freeing the device slot. |
| **RBAC Enforcement** | Permission map (`server/src/config/permissions.js`) acts as the single source of truth; every route enforces role and granular permission middleware plus teacher-to-programme data scoping. |
| **Public Protection** | Origin/CSRF header validation, Helmet security headers, `Cache-Control: no-store` on `/api`, rate limiting (per-IP and NAT-lab-friendly composite keys), and optional Cloudflare Turnstile verification. |
| **Online Exam Security** | Separate purpose-scoped JWTs for student quiz access, SHA-256 hashed single-browser device binding cookie (`HttpOnly`), server-authoritative timers, Argon2-hashed teacher fullscreen unlock secret, and persistent security lock state in MongoDB. |
