# LifeDrop

> **Voluntary Blood Donation & Urgent Request Connector Platform** | Engineered by Arudkumaran Vengadeswaran

LifeDrop is a Sri Lankan voluntary blood donor-request discovery and coordination platform designed to bridge regional blood donation disparities across Sri Lanka's 25 districts.

---

## 1. Project Overview

* **Application Name:** LifeDrop
* **Tagline:** *"Connecting Every Drop to Someone in Need."*
* **Author & Owner:** Arudkumaran Vengadeswaran (`https://github.com/arudkumaran19`)
* **Platform Scope:** Sri Lankan voluntary blood donor-request discovery and coordination.
* **Target Audience:** Voluntary donors, patients, family representatives, and hospital staff across Sri Lanka.

---

## 2. Problem Framing & Regional Context

> **Sri Lankan Blood Supply Context:** Sri Lanka's overall blood supply is **adequate on paper** (466,061 units collected in 2023 compared with ~450,000 units of demand, with a 100% voluntary donation system since 2014).
>
> However, **severe regional and seasonal gaps persist** — for example, the Jaffna cluster collected 14,013 units in 2023, while Kilinochchi collected only 1,332. National donation participation is ~1.5% compared to the WHO-recommended 2%, and donations dip sharply during the Sinhala and Tamil New Year.
>
> The people most affected are patients and families in low-donation districts who currently rely on scattered WhatsApp and Facebook posts to find donors urgently.

---

## 3. Platform Identity & Boundaries

LifeDrop is:
- A voluntary donor-request discovery and coordination platform.

LifeDrop is **NOT**:
- A replacement for hospitals or blood banks
- A replacement for the National Blood Transfusion Service (NBTS)
- A medical diagnosis or eligibility verification system
- A live blood inventory system

---

## 4. Main Features

1. **JWT Authentication & Server-Side RBAC:** Password hashing (`bcryptjs`), HS256-pinned JWT tokens, role enforcement (`Donor`, `Requester`, `HospitalStaff`, `Admin`), input sanitization (`sanitizeMiddleware.js`), rate limiting, and security headers.
2. **Role-Aware Dashboards (`/dashboard`):** Role-tailored operational portals for Donors, Requesters, Hospital Staff, and System Administrators.
3. **Hospital Staff Dashboard:** Operational KPIs (Active, Critical, Urgent, Fulfilled, Donors Found), hospital request management, and targeted donor discovery.
4. **Admin Analytics Dashboard:** Platform overview KPIs, user lifecycle management (`Active`, `Suspended`, `Deactivated`), **Potential Donor Coverage Gap Matrix** (district donor vs request deficit analysis), and security audit log trail.
5. **Donor Registration & Privacy:** Sri Lankan phone validation (`07x` / `+947x`), donor profile updates, and privacy-aware phone masking for public directory visitors.
6. **Blood Request Posting & Priority Sorting:** Request posting with urgency classification (`Critical` > `Urgent` > `Normal`), relative timestamps ("Updated 18m ago"), and status management.
7. **Indicative Eligibility Calculation:** 4-month rule calculation with mandatory medical disclaimers ("Indicative only, not medical advice. Final eligibility should be determined by qualified medical or blood-bank personnel.").
8. **In-App Notification Engine:** Role-scoped notification inbox polling for critical requests and status updates.
9. **Audit Logging System (`AuditLog`):** OWASP security trail logging role changes, account status changes, and operational updates.

---

## 5. Preset Demo Accounts for Testing

| Role | Email | Password | Primary Capabilities |
| :--- | :--- | :--- | :--- |
| **Donor** | `donor.demo@example.com` | `demo123` | View donor profile, check indicative eligibility, browse matching local requests. |
| **Requester** | `requester.demo@example.com` | `demo123` | Post patient blood requests, manage own request statuses (Fulfilled/Cancel), find potential donors. |
| **Hospital Staff** | `hospital.demo@example.com` | `demo123` | Hospital KPIs, manage hospital requests, mark requests fulfilled, hospital analytics, donor discovery. |
| **Admin** | `admin.demo@example.com` | `demo123` | User role switcher, account suspension/deactivation, platform analytics, donor coverage gap matrix, audit logs. |

---

## 6. Technology Stack

* **Frontend:** React 18, React Router v6, Vite, Vanilla CSS (Design System & Tokens), Lucide React Icons.
* **Backend:** Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs` password hashing.
* **Database:** MongoDB (Local / MongoDB Atlas) with fallback in-memory data store.

---

## 7. Repository Structure

```text
LifeDrop/
├── frontend/             # Root for Vercel/Netlify deployment
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example
│   ├── index.html
│   ├── public/           # _redirects & platform imagery
│   └── src/
│       ├── main.jsx
│       ├── app/          # App shell, Router & API client
│       ├── components/   # BrandLogo, Navbar, Footer, DashboardShell, Drawer, Modal, KpiCard, StatusBadge, DonorCard, RequestCard
│       ├── context/      # AuthContext
│       ├── data/         # Districts & blood compatibility tables
│       ├── features/     # Feature flows (donor-registration, blood-request, donor-browse, requests)
│       ├── pages/        # Home, Login, Register, MyProfile, Privacy, MedicalDisclaimer & pages/dashboards/
│       └── styles/       # Design tokens (variables.css), global.css, responsive.css
│
├── backend/              # Root for Render/Railway deployment
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── server.js     # Express bootstrap, security headers, CORS, rate limiters
│       ├── config/       # db.js, inMemoryStore.js, security.js (JWT HS256 & masking)
│       ├── middleware/   # authMiddleware.js, rateLimiter.js, sanitizeMiddleware.js
│       ├── models/       # User, Donor, Request, AuditLog, Notification schemas
│       ├── services/     # auditService.js, analyticsService.js
│       ├── features/     # auth, admin, analytics, notifications, donor-registration, donor-browse, blood-request, requests
│       ├── test/         # RBAC & security integration tests (rbacTest.js)
│       └── seed/         # Demo data seed script
│
├── docs/                 # Platform & architecture documentation
│   ├── SYSTEM_DESIGN.md
│   ├── RBAC.md
│   ├── API_DOCUMENTATION.md
│   ├── AUDIT_LOGGING.md
│   ├── ANALYTICS.md
│   ├── PROJECT_OVERVIEW.md
│   ├── DEPLOYMENT.md
│   ├── TESTING_CHECKLIST.md
│   └── AI_PROMPT_LOG.md
├── netlify.toml
├── render.yaml
├── railway.json
└── README.md
```

---

## 8. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run seed     # Seed demo users, donors, requests, audit logs
npm run dev      # Start Express dev server on port 5000
```

---

## 9. Frontend Setup

```bash
cd frontend
npm install
npm run dev      # Start Vite dev server on port 5173
```

---

## 10. Documentation Links

- [System Design Architecture](./docs/SYSTEM_DESIGN.md)
- [RBAC Architecture](./docs/RBAC.md)
- [API Documentation](./docs/API_DOCUMENTATION.md)
- [Audit Logging System](./docs/AUDIT_LOGGING.md)
- [Analytics & Coverage Gap Matrix](./docs/ANALYTICS.md)
- [Project Overview](./docs/PROJECT_OVERVIEW.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Testing Checklist](./docs/TESTING_CHECKLIST.md)
- [AI Prompt Log](./docs/AI_PROMPT_LOG.md)
