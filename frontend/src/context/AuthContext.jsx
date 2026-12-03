import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../app/api';

const AuthContext = createContext();

const TOKEN_KEY = 'lifedrop_token';
const USER_KEY = 'lifedrop_authenticated_user_profile';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || null);
  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  // Sync token header & verify session on mount
  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  }, [token]);

  useEffect(() => {
    if (userProfile) {
      localStorage.setItem(USER_KEY, JSON.stringify(userProfile));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }, [userProfile]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.login({ email, password });
      if (res.token) localStorage.setItem(TOKEN_KEY, res.token);
      if (res.user) localStorage.setItem(USER_KEY, JSON.stringify(res.user));
      setToken(res.token);
      setUserProfile(res.user);
      return res;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await api.register(userData);
      if (res.token) localStorage.setItem(TOKEN_KEY, res.token);
      if (res.user) localStorage.setItem(USER_KEY, JSON.stringify(res.user));
      setToken(res.token);
      setUserProfile(res.user);
      return res;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    if (token) {
      api.logout().catch(() => {});
    }
    setToken(null);
    setUserProfile(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  const demoLogin = async (role) => {
    const demoCredentials = {
      Donor: { email: 'donor.demo@example.com', password: 'demo123' },
      Requester: { email: 'requester.demo@example.com', password: 'demo123' },
      HospitalStaff: { email: 'hospital.demo@example.com', password: 'demo123' },
      Admin: { email: 'admin.demo@example.com', password: 'demo123' }
    };

    const creds = demoCredentials[role];
    if (creds) {
      return await login(creds.email, creds.password);
    }
  };

  return (
    <AuthContext.Provider value={{
      token,
      userProfile,
      loading,
      login,
      register,
      logout,
      demoLogin,
      isAuthenticated: !!token && !!userProfile,
      role: userProfile?.role || 'Guest'
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
