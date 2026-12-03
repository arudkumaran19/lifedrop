# LifeDrop REST API Documentation

## Base URL
- Development: `http://localhost:5000/api`
- Production: `https://lifedrop-api.onrender.com/api`

---

## Authentication Endpoints

### 1. Register Account
- **POST** `/auth/register`
- **Access**: Public
- **Request Body**:
  ```json
  {
    "name": "Kasun Perera",
    "email": "kasun@example.com",
    "password": "securepassword123",
    "role": "Donor"
  }
  ```
- **Response** (201 Created):
  ```json
  {
    "success": true,
    "message": "Account registered successfully!",
    "token": "<jwt_token>",
    "user": {
      "_id": "user_id",
      "name": "Kasun Perera",
      "email": "kasun@example.com",
      "role": "Donor",
      "status": "Active"
    }
  }
  ```

### 2. Login
- **POST** `/auth/login`
- **Access**: Public
- **Request Body**:
  ```json
  {
    "email": "donor.demo@example.com",
    "password": "demo123"
  }
  ```

### 3. Get Current User Profile
- **GET** `/auth/me`
- **Headers**: `Authorization: Bearer <jwt_token>`

---

## Donor Endpoints

### 1. Register Donor Profile
- **POST** `/donors`
- **Access**: Public / Authenticated

### 2. Browse Donors (Privacy Protected)
- **GET** `/donors?bloodType=O%2B&district=Jaffna`
- **Access**: Public (Phone numbers masked) / Authenticated (Full contact details)

### 3. Get Potential Matches
- **GET** `/donors/potential-matches?bloodType=O%2B&district=Jaffna`
- **Access**: Public / Authenticated

---

## Blood Request Endpoints

### 1. Submit Request
- **POST** `/requests`
- **Access**: Public / Authenticated

### 2. Get Active Requests
- **GET** `/requests?status=Active`
- **Access**: Public
- **Sorting**: Priority order (`Critical` > `Urgent` > `Normal`), then newest first.

### 3. Update Request Status
- **PATCH** `/requests/:id/status`
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Access**: Requester Owner, HospitalStaff, Admin (`Donor` role receives 403 Forbidden).
- **Request Body**:
  ```json
  {
    "status": "Fulfilled"
  }
  ```

---

## Analytics Endpoints

### 1. Hospital Analytics
- **GET** `/analytics/hospital`
- **Access**: HospitalStaff, Admin

### 2. Admin Platform Analytics
- **GET** `/analytics/admin`
- **Access**: Admin Only

---

## Admin Endpoints

### 1. List Users
- **GET** `/admin/users`
- **Access**: Admin Only

### 2. Change Role
- **PATCH** `/admin/users/:id/role`
- **Access**: Admin Only

### 3. Change Account Status
- **PATCH** `/admin/users/:id/status`
- **Access**: Admin Only (`Active` | `Suspended` | `Deactivated`)

### 4. Audit Logs
- **GET** `/admin/audit-logs`
- **Access**: Admin Only
