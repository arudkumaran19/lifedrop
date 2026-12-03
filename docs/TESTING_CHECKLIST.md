# LifeDrop Testing & Verification Checklist

## RBAC & Security Test Cases
- [x] Public user cannot access `/admin` or `/api/admin/*` (401/403)
- [x] Donor role cannot access `/admin` or `/api/admin/*` (403)
- [x] Requester role cannot access `/admin` or `/api/admin/*` (403)
- [x] Hospital Staff role cannot access `/admin` or `/api/admin/*` (403)
- [x] Only Admin can manage user roles and account lifecycle status
- [x] Donor role attempting `PATCH /api/requests/:id/status` receives `403 Forbidden`
- [x] Requester role can manage status of own request
- [x] Requester role attempting to modify another user's request receives `403 Forbidden`
- [x] Hospital Staff can access Hospital Dashboard (`/dashboard`) and Hospital Analytics
- [x] Suspended/Deactivated user account receives `403 Forbidden` on API requests
- [x] Public registration forces role to `Donor` and prohibits `Admin` self-assignment

## Functional & UI Test Cases
- [x] Donor registration validates 10-digit Sri Lankan phone formats
- [x] Donor registration prevents future donation dates
- [x] Indicative eligibility badge calculates 4-month rule accurately
- [x] Medical disclaimers visible on all eligibility badges and cards
- [x] Active requests display in correct urgency priority order (`Critical` > `Urgent` > `Normal`)
- [x] Relative timestamps ("Updated 18m ago") display correctly
- [x] Match explanation modal displays non-medical matching criteria
- [x] Contact phone numbers masked for unauthenticated browse visitors
- [x] Responsive layout works seamlessly across 320px, 375px, 768px, 1024px, and 1440px
