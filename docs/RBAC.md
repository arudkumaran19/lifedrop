# LifeDrop Role-Based Access Control (RBAC) Architecture

## 1. Overview
LifeDrop enforces a strict, server-side Role-Based Access Control (RBAC) security model to safeguard donor privacy, control blood request management, and protect system administration interfaces.

---

## 2. Role Definitions

| Role | Purpose | Public Registration | Default Assignment |
| :--- | :--- | :---: | :---: |
| **Donor** | Registered voluntary blood donor. Manages own donor profile and tracks indicative donation eligibility. | Yes | Yes (Default) |
| **Requester** | Patient or family representative creating and managing urgent blood requests. | Yes | Optional |
| **HospitalStaff** | Authorized hospital officer managing hospital blood requests and donor discovery. | Yes (Requires Hospital Name) | Optional |
| **Admin** | System administrator managing user roles, account lifecycle, platform analytics, and audit logs. | **FORBIDDEN** | Restricted (Admin Assigned Only) |

---

## 3. Permission Matrix

| Feature / Action | Public | Donor | Requester | HospitalStaff | Admin |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Home & Public Overview** | YES | YES | YES | YES | YES |
| **Browse Donors (Masked Phone)** | YES | NO | NO | NO | NO |
| **Browse Donors (Full Contact)** | NO | YES | YES | YES | YES |
| **Register Donor Profile** | YES | YES | YES | YES | YES |
| **Manage Own Donor Profile** | NO | OWN ONLY | NO | LIMITED | YES |
| **Create Blood Request** | YES | OPTIONAL | YES | YES | YES |
| **Manage Own Request Status** | NO | NO | OWN ONLY | YES | YES |
| **Manage Hospital Requests** | NO | NO | NO | YES | YES |
| **Hospital Dashboard & Analytics** | NO | NO | NO | YES | YES |
| **Manage User Roles & Status** | NO | NO | NO | NO | YES |
| **Admin Analytics Dashboard** | NO | NO | NO | NO | YES |
| **View System Audit Logs** | NO | NO | NO | NO | YES |

---

## 4. Security & OWASP Compliance Principles

1. **Deny by Default**: Unauthenticated API requests receive HTTP `401 Unauthorized`.
2. **Least Privilege**: Users are granted only the permissions required for their role.
3. **Server-Side Authority**: Authorization checks are executed on the backend Express middleware (`authMiddleware.js`). Frontend UI controls are purely for UX.
4. **OWASP Live-Role Verification**: Every protected request verifies the user ID from JWT against MongoDB/Store to validate live role and account status (`Active`). If suspended/deactivated, HTTP `403 Forbidden` is returned immediately.
5. **No Password Exposure**: Passwords are hashed using `bcryptjs` (10 rounds) and excluded (`select: false`) from all user queries.
6. **Public Admin Prevention**: Public registration API strictly rejects or strips any attempt to register as `Admin`.

---

## 5. Protected Endpoints Security Matrix

| Endpoint | Method | Required Role / Permission |
| :--- | :--- | :--- |
| `/api/auth/register` | POST | Public (Role defaults to `Donor`; `Admin` forbidden) |
| `/api/auth/login` | POST | Public |
| `/api/auth/me` | GET | Authenticated (Any Role) |
| `/api/donors/me` | GET / PATCH | Authenticated (`Donor` owner or Admin) |
| `/api/requests/:id/status` | PATCH | Authenticated (`Requester` owner, `HospitalStaff`, or `Admin`; `Donor` receives `403`) |
| `/api/hospital/analytics` | GET | `HospitalStaff` or `Admin` |
| `/api/admin/users` | GET | `Admin` Only |
| `/api/admin/users/:id/role` | PATCH | `Admin` Only (Self-demotion forbidden) |
| `/api/admin/users/:id/status` | PATCH | `Admin` Only (Self-deactivation forbidden) |
| `/api/admin/analytics` | GET | `Admin` Only |
| `/api/admin/audit-logs` | GET | `Admin` Only |

---

## 6. Audit Logging Integration
All sensitive authorization events (role changes, account deactivations, request status updates, profile modifications) are written to the `AuditLog` collection capturing `actorId`, `actorRole`, `action`, `resourceType`, `resourceId`, and `timestamp`.
