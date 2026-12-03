import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, userProfile, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--color-danger, #e63946)' }}>403 - Access Denied</h2>
        <p>Your current account role (<strong>{role}</strong>) does not have permission to access this view.</p>
        <button
          onClick={() => window.history.back()}
          className="btn btn-primary"
          style={{ marginTop: '1rem' }}
        >
          Go Back
        </button>
      </div>
    );
  }

  return children;
}
