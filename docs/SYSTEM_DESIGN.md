# LifeDrop — System Design & Security Architecture

> **"Connecting Every Drop to Someone in Need."**  
> District-aware voluntary blood donor discovery and emergency request coordination platform for Sri Lanka.

---

## 1. Architectural Overview

LifeDrop is structured as a **modular full-stack web application** with clean domain-driven feature slices on the backend and a token-driven React component architecture on the frontend.

```mermaid
flowchart LR
  Client["React SPA (Vite + CSS Tokens)"] -->|HTTPS + Bearer JWT| SecurityMW["Express Security & Sanitization Layer"]
  SecurityMW --> Auth["features/auth"]
  SecurityMW --> Donors["features/donor-registration & donor-browse"]
  SecurityMW --> Requests["features/blood-request & requests"]
  SecurityMW --> Admin["features/admin & analytics"]
  SecurityMW --> Notifications["features/notifications"]
  Auth --> Store{"MongoDB / In-Memory Store"}
  Donors --> Store
  Requests --> Store
  Admin --> Store
  Notifications --> Store
```

---

## 2. Repository Directory Structure

```text
LifeDrop/
├── backend/src/
│   ├── config/
│   │   ├── db.js                  # MongoDB + In-Memory resilience connection handler
│   │   ├── inMemoryStore.js       # Zero-dependency fallback store for local resiliency
│   │   └── security.js            # Centralized JWT (HS256), phone masking, safe errors
│   ├── middleware/
│   │   ├── authMiddleware.js      # Live DB/store JWT verification + role/status checks
│   │   ├── rateLimiter.js         # Bounded sliding-window IP rate limiter
│   │   └── sanitizeMiddleware.js  # Recursive NoSQL operator ($) & prototype pollution guard
│   ├── features/
│   │   ├── admin/                 # User lifecycle & role governance + audit trail endpoints
│   │   ├── analytics/             # Hospital & Admin KPI / coverage gap analytics
│   │   ├── auth/                  # Register, login, profile & audit-logged logout
│   │   ├── blood-request/         # Request submission, ownership & status transitions
│   │   ├── donor-browse/          # Privacy-masked donor directory & match criteria
│   │   ├── donor-registration/    # Donor onboarding, SL phone & 4-month rule checks
│   │   ├── notifications/         # Authenticated notification inbox & read tracking
│   │   └── requests/              # Urgency-sorted active request feed
│   ├── models/                    # Mongoose schemas (User, Donor, Request, Notification, AuditLog)
│   ├── services/                  # analyticsService, auditService
│   ├── seed/                      # Demo data & NBTS context seeder
│   ├── test/                      # RBAC & authorization integration verification suite
│   └── server.js                  # Express bootstrap, security headers, CORS, rate limiters
│
├── frontend/src/
│   ├── app/                       # App shell, SkipToContent, ScrollToTop, API client, Routes
│   ├── components/                # Shared UI primitives (BrandLogo, Button, DashboardShell, Drawer, Modal, KpiCard, StatusBadge, SelectField, BloodGroupSelector, DonorCard, RequestCard, Navbar, Footer)
│   ├── context/                   # AuthContext (JWT + profile persistence)
│   ├── data/                      # Sri Lankan 25 districts & blood group compatibility data
│   ├── features/                  # Domain flows (donor-registration, donor-browse, blood-request, requests)
│   ├── pages/
│   │   ├── dashboards/            # Role dashboards (Donor, Requester, HospitalStaff, Admin)
│   │   └── ...                    # Home, Login, Register, MyProfile, MyRequests, Privacy, MedicalDisclaimer
│   └── styles/                    # variables.css, global.css, responsive.css
│
└── docs/                          # Architecture, RBAC, API, Audit, Deployment & Prompt docs
```

---

## 3. Authentication, RBAC & Trust Boundaries

| Role | Capabilities | Protected Boundaries |
| --- | --- | --- |
| **Guest (Public)** | Browse Home, Donor Directory, Active Requests, Post Request | Contact phone numbers are server-side masked (`077****567`); no admin or personal routes |
| **Donor** | Register/update donor profile, track 4-month rule eligibility, **and** post/manage own blood requests | Cannot modify others' requests (`403`), cannot access `/api/admin/*` (`403`) |
| **Requester** | Post blood requests, manage own requests (`Active` → `Fulfilled` / `Cancelled`), unmask donor contacts | Cannot modify other users' requests (`403`) or access Hospital/Admin portals |
| **HospitalStaff** | Access Hospital Operations Hub, manage active clinical requests, instant donor discovery, clinical distributions | Cannot access Admin user governance or audit logs (`403`) |
| **Admin** | Platform KPIs, District Coverage Gap Matrix, User Role/Status Governance, Security Audit Trail | Self-demotion and self-suspension blocked server-side (`400`) |

---

## 4. Security Controls Implemented

1. **Centralized Cryptographic & JWT Policy (`config/security.js`):**
   - Production boot fails fast if `JWT_SECRET` is unset or shorter than 32 characters; development uses an ephemeral CSPRNG secret (`crypto.randomBytes(32)`) with zero hardcoded fallback secrets in source.
   - Tokens are signed and verified explicitly with `{ algorithm: 'HS256' }` / `{ algorithms: ['HS256'] }`.
2. **Live Account Status & Role Enforcement (`authMiddleware.js`):**
   - Every protected route fetches live user status from MongoDB / In-Memory Store (`-passwordHash`), immediately rejecting `Suspended` or `Deactivated` accounts (`403`).
   - Public `POST /api/auth/register` enforces password length (`>= 6`), email format, and suppresses client-supplied `Admin` role elevation back to `Donor`.
3. **NoSQL Injection & Prototype Pollution Defense (`sanitizeMiddleware.js`, `donorBrowseRoutes.js`, `activeRequestRoutes.js`):**
   - Recursive input sanitizer strips keys starting with `$`, containing `.`, or matching `__proto__`, `constructor`, `prototype` across `req.body`, `req.query`, and `req.params`.
   - Public filter endpoints enforce `typeof param === 'string'` on query parameters before building database filters.
   - ObjectId format validation (`mongoose.Types.ObjectId.isValid`) enforced on `/:id` routes prior to database lookup.
4. **Privacy-by-Design Contact Masking (`donorBrowseRoutes.js`, `activeRequestRoutes.js`):**
   - Unauthenticated `GET /api/donors`, `GET /api/donors/potential-matches`, and `GET /api/requests` mask phone numbers on the server (`077****567`).
5. **Transport, Payload & Rate-Limit Hardening (`server.js`, `rateLimiter.js`):**
   - Response headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `x-powered-by` disabled.
   - Request JSON body capped at `100kb`; bounded in-memory IP rate limiters protect `/api/auth/*`, `POST /api/donors`, and `POST /api/requests`.
   - Production 500 error responses suppress internal stack/error details.

---

## 5. Clinical & NBTS Compliance Boundaries

- LifeDrop is an independent voluntary coordination network complementing Sri Lanka's **National Blood Transfusion Service (NBTS)**.
- Eligibility status (**Indicatively Eligible** via the 4-month donation interval) is a platform estimate only, never clinical clearance. All medical screening, cross-matching, and transfusions occur exclusively at certified NBTS and hospital facilities.
- Historical 2023 collection figures (e.g., `466,061` national units, Jaffna `14,013`, Kilinochchi `1,332`) are explicitly labeled as historical context separate from live platform records.
