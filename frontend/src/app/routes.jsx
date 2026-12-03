import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import DonorRegistration from '../features/donor-registration/DonorRegistration';
import BloodRequest from '../features/blood-request/BloodRequest';
import DonorBrowse from '../features/donor-browse/DonorBrowse';
import ActiveRequests from '../features/requests/ActiveRequests';
import Login from '../pages/Login';
import Register from '../pages/Register';
import DashboardRouter from '../pages/DashboardRouter';
import AdminDashboard from '../pages/dashboards/AdminDashboard';
import MyRequests from '../pages/MyRequests';
import MyProfile from '../pages/MyProfile';
import ProtectedRoute from '../components/ProtectedRoute';
import Privacy from '../pages/Privacy';
import MedicalDisclaimer from '../pages/MedicalDisclaimer';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register-donor" element={<DonorRegistration />} />
      <Route path="/register" element={<DonorRegistration />} />
      <Route path="/request-blood" element={<BloodRequest />} />
      <Route path="/request" element={<BloodRequest />} />
      <Route path="/browse-donors" element={<DonorBrowse />} />
      <Route path="/browse" element={<DonorBrowse />} />
      <Route path="/active-requests" element={<ActiveRequests />} />
      <Route path="/requests" element={<ActiveRequests />} />

      {/* Disclaimers & Policies */}
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/medical-disclaimer" element={<MedicalDisclaimer />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Register />} />

      {/* Role-Aware Dashboards */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardRouter />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['Admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-requests"
        element={
          <ProtectedRoute>
            <MyRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-profile"
        element={
          <ProtectedRoute>
            <MyProfile />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
