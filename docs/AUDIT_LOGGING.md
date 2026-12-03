# LifeDrop Audit Logging System

## 1. Overview
The LifeDrop Audit Logging System captures security-critical, administrative, and operational events across the platform. It ensures transparency, accountability, and traceability in accordance with OWASP security auditing guidelines.

---

## 2. Event Taxonomy

| Action Code | Description | Triggering User / Role |
| :--- | :--- | :--- |
| `USER_REGISTERED` | New account registration | Public / User |
| `USER_LOGIN` | Successful user authentication | Registered User |
| `USER_LOGOUT` | User session termination | Registered User |
| `DONOR_REGISTERED` | New donor profile registration | Public / Donor |
| `DONOR_PROFILE_UPDATED` | Donor profile fields edited | Donor Owner |
| `BLOOD_REQUEST_CREATED` | New blood request published | Requester / HospitalStaff / Admin |
| `REQUEST_STATUS_UPDATED` | Request status set to `Fulfilled` or `Cancelled` | Requester Owner / HospitalStaff / Admin |
| `CHANGED_ROLE` | User role modified (e.g. `Donor` -> `HospitalStaff`) | Admin Only |
| `ACCOUNT_SUSPENDED` | Account lifecycle status set to `Suspended` | Admin Only |
| `ACCOUNT_DEACTIVATED` | Account lifecycle status set to `Deactivated` | Admin Only |

---

## 3. Data Structure (`AuditLog`)
```json
{
  "_id": "log_64a9f1b2c3d4e5f6",
  "actorId": "user_admin_1",
  "actorName": "System Admin",
  "actorRole": "Admin",
  "action": "CHANGED_ROLE",
  "resourceType": "User",
  "resourceId": "user_hosp_1",
  "metadata": {
    "newRole": "HospitalStaff",
    "targetUserEmail": "hospital.demo@example.com"
  },
  "timestamp": "2026-09-05T07:30:00.000Z"
}
```

---

## 4. Admin Log Viewer
Admins can review audit log trails in real-time through the **Admin Dashboard** (`/admin` -> Audit Log Trail tab).
