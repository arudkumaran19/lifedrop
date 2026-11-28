# LifeDrop

> **Voluntary Blood Donation & Urgent Request Connector Platform** | Engineered by Arudkumaran Vengadeswaran

LifeDrop is a full-stack **MERN + Socket.IO** web application designed to connect voluntary blood donors directly with urgent patient blood requests across Sri Lanka's 25 districts, addressing regional and seasonal supply imbalances.

---

## 1. Project Overview

* **Project Name:** LifeDrop
* **Author & Owner:** Arudkumaran Vengadeswaran (`https://github.com/arudkumaran19`)
* **Stack:** MongoDB, Express.js, React 18, Node.js, Socket.IO, Vite, JWT
* **Target Audience:** Patients, hospital coordinators, and voluntary blood donors across Sri Lanka

---

## 2. Problem & Solution

While Sri Lanka operates a 100% voluntary blood supply system with adequate national totals on paper, regional and seasonal gaps persist across districts such as Jaffna and Kilinochchi, often forcing families to rely on scattered social-media posts.

LifeDrop replaces ad-hoc searches with a unified, real-time connector platform:
* Voluntary donors register their blood group, district, and validated Sri Lankan contact number.
* Patients and hospital coordinators publish urgent blood requirements with priority classification (`Critical > Urgent > Normal`).
* Users filter eligible donors instantaneously by blood group and district.
* Real-time **Socket.IO** alerts notify connected clients when urgent requests or updates occur.

---

## 3. Core Architecture & Features

```text
lifedrop/
├── frontend/             # React 18 + Vite + React Router v6 + Socket.IO Client
│   └── src/
│       ├── app/          # App shell, API client, and router
│       ├── features/     # Modular feature slices:
│       │   ├── donor-registration/
│       │   ├── blood-request/
│       │   ├── donor-browse/
│       │   └── requests/
│       ├── components/   # Reusable UI cards, alerts, navbar, notification bell
│       ├── context/      # AuthContext and NotificationContext
│       ├── pages/        # Landing, login, registration, profile views
│       └── styles/       # Custom design system & responsive CSS
│
└── backend/              # Node.js + Express.js + Mongoose + Socket.IO Server
    └── src/
        ├── server.js     # Express app & Socket.IO initialization
        ├── config/       # MongoDB connection
        ├── controllers/  # Auth, profile, request, notification controllers
        ├── features/     # Donor registration, browse, and active request routes
        ├── middleware/   # JWT authentication middleware
        ├── models/       # User, Donor, Request, Notification schemas
        ├── services/     # Real-time alert service
        ├── utils/        # Socket.IO hub
        └── seed/         # Sample Sri Lankan donor & hospital request seed data
```

### Key Implemented Modules
1. **Donor Registration (`DonorRegistration.jsx`, `donorRoutes.js`, `Donor.js`):** Full form state, Sri Lankan phone regex validation (`07x` / `+947x`), future-date protection, and inline error feedback.
2. **Urgent Blood Requests (`BloodRequest.jsx`, `ActiveRequests.jsx`, `requestController.js`):** Create, edit, update status, and sort active hospital requests by urgency (`Critical > Urgent > Normal`).
3. **Donor Discovery & Eligibility (`DonorBrowse.jsx`, `EligibilityBadge.jsx`):** Filter donors by blood group and district with an automated 4-month indicative donation eligibility indicator.
4. **Authentication & Real-Time Notifications (`authController.js`, `NotificationBell.jsx`, `socket.js`):** JWT-backed authentication, user profiles, and Socket.IO live alert delivery.

---

## 4. Local Setup

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed   # Optional: load sample Sri Lankan districts & requests
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 5. API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/health` | Service health check |
| **POST** | `/api/auth/register` / `/api/auth/login` | User registration & JWT authentication |
| **GET / PUT** | `/api/profile` | Authenticated profile retrieval & updates |
| **POST / GET** | `/api/donors` | Register donor / filter donors (`bloodType`, `district`) |
| **POST / GET / PUT / DELETE** | `/api/requests` | Create, list (urgency-sorted), update, or delete blood requests |
| **GET / PUT / DELETE** | `/api/notifications` | Retrieve, mark read, or remove real-time alerts |
