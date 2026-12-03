import React from 'react';
import { useAuth } from '../context/AuthContext';
import DonorDashboard from './dashboards/DonorDashboard';
import RequesterDashboard from './dashboards/RequesterDashboard';
import HospitalDashboard from './dashboards/HospitalDashboard';
import AdminDashboard from './dashboards/AdminDashboard';
import LoadingState from '../components/LoadingState';

export default function DashboardRouter() {
  const { role, loading } = useAuth();

  if (loading) {
    return <LoadingState message="Loading your dashboard..." />;
  }

  switch (role) {
    case 'Admin':
      return <AdminDashboard />;
    case 'HospitalStaff':
      return <HospitalDashboard />;
    case 'Requester':
      return <RequesterDashboard />;
    case 'Donor':
    default:
      return <DonorDashboard />;
  }
}
