import { SRI_LANKAN_DISTRICTS } from '../data/districts';
import { BLOOD_TYPES } from '../data/bloodTypes';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Universal fetch wrapper with automatic JWT token attachment and error handling
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const token = localStorage.getItem('lifedrop_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  try {
    const response = await fetch(url, { ...options, headers });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Request failed with status ${response.status}`);
    }
    return data;
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
}

export const api = {
  // Health check
  getHealth: () => request('/health'),

  // Authentication
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),

  register: (userData) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    }),

  getMe: () => request('/auth/me'),

  logout: () =>
    request('/auth/logout', {
      method: 'POST'
    }),

  // Donor Management
  registerDonor: (donorData) =>
    request('/donors', {
      method: 'POST',
      body: JSON.stringify(donorData)
    }),

  getDonors: (bloodType = 'All', district = 'All') => {
    const params = new URLSearchParams();
    if (bloodType && bloodType !== 'All') params.append('bloodType', bloodType);
    if (district && district !== 'All') params.append('district', district);
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return request(`/donors${queryString}`);
  },

  getOwnDonorProfile: () => request('/donors/me'),

  updateOwnDonorProfile: (profileData) =>
    request('/donors/me', {
      method: 'PATCH',
      body: JSON.stringify(profileData)
    }),

  getPotentialMatches: (bloodType, district) => {
    const params = new URLSearchParams({ bloodType, district });
    return request(`/donors/potential-matches?${params.toString()}`);
  },

  // Blood Requests
  submitRequest: (requestData) =>
    request('/requests', {
      method: 'POST',
      body: JSON.stringify(requestData)
    }),

  getActiveRequests: (status = 'Active', bloodType = 'All', district = 'All') => {
    const params = new URLSearchParams();
    if (status && status !== 'All') params.append('status', status);
    if (bloodType && bloodType !== 'All') params.append('bloodType', bloodType);
    if (district && district !== 'All') params.append('district', district);
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return request(`/requests${queryString}`);
  },

  getOwnRequests: () => request('/requests/me'),

  updateRequestStatus: (id, status) =>
    request(`/requests/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }),

  // Analytics
  getAdminAnalytics: () => request('/analytics/admin'),
  getHospitalAnalytics: () => request('/analytics/hospital'),

  // Admin Management
  getAdminUsers: () => request('/admin/users'),
  updateUserRole: (id, role) =>
    request(`/admin/users/${id}/role`, {
      method: 'PATCH',
      body: JSON.stringify({ role })
    }),
  updateUserStatus: (id, status) =>
    request(`/admin/users/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }),
  getAuditLogs: () => request('/admin/audit-logs'),

  // Notifications
  getNotifications: () => request('/notifications'),
  markNotificationRead: (id) =>
    request(`/notifications/${id}/read`, {
      method: 'PATCH'
    })
};

export { SRI_LANKAN_DISTRICTS, BLOOD_TYPES };
