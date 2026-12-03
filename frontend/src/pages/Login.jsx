import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { LogIn, UserCheck, Shield, Building2, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandMark } from '../components/BrandLogo';
import Button from '../components/Button';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, demoLogin, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    }
  };

  const handleDemoLogin = async (role) => {
    setError('');
    try {
      await demoLogin(role);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || `Failed to sign in with demo ${role} account.`);
    }
  };

  return (
    <div className="login-page container" style={{ padding: '3rem 1rem', maxWidth: '480px', margin: '0 auto' }}>
      <div className="login-card" style={{ background: '#ffffff', borderRadius: '16px', padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', border: '1px solid #e2e8f0' }}>
        <div className="login-header" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '0 auto 0.75rem' }}>
            <BrandMark size={44} />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 0.25rem', color: 'var(--text-heading)' }}>Sign In to LifeDrop</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>
            Access donor discovery, blood request management, and role dashboards.
          </p>
        </div>

        {error && (
          <div className="login-error-box" style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.75rem', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label htmlFor="login-email" style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.35rem' }}>Email Address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="e.g. donor.demo@example.com…"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div>
            <label htmlFor="login-password" style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.35rem' }}>Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password…"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <Button type="submit" variant="primary" size="lg" disabled={loading} style={{ width: '100%', marginTop: '0.5rem' }}>
            <LogIn size={18} /> {loading ? 'Signing In...' : 'Sign In'}
          </Button>
        </form>

        {/* Demo Accounts Quick Login */}
        <div className="demo-accounts-section" style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.75rem', textAlign: 'center' }}>
            Quick Demo Access
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn-demo-account donor"
              onClick={() => handleDemoLogin('Donor')}
              style={{ padding: '0.6rem 0.5rem', border: '1px solid #bae6fd', background: '#f0f9ff', color: '#0369a1', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', justifyContent: 'center' }}
            >
              <UserCheck size={14} aria-hidden="true" /> Demo Donor
            </button>

            <button
              type="button"
              className="btn-demo-account requester"
              onClick={() => handleDemoLogin('Requester')}
              style={{ padding: '0.6rem 0.5rem', border: '1px solid #fde68a', background: '#fffbeb', color: '#b45309', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', justifyContent: 'center' }}
            >
              <User size={14} aria-hidden="true" /> Demo Requester
            </button>

            <button
              type="button"
              className="btn-demo-account hospital"
              onClick={() => handleDemoLogin('HospitalStaff')}
              style={{ padding: '0.6rem 0.5rem', border: '1px solid #bbf7d0', background: '#f0fdf4', color: '#15803d', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', justifyContent: 'center' }}
            >
              <Building2 size={14} aria-hidden="true" /> Demo Hospital
            </button>

            <button
              type="button"
              className="btn-demo-account admin"
              onClick={() => handleDemoLogin('Admin')}
              style={{ padding: '0.6rem 0.5rem', border: '1px solid #f5d0fe', background: '#fdf4ff', color: '#86198f', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', justifyContent: 'center' }}
            >
              <Shield size={14} aria-hidden="true" /> Demo Admin
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Don&apos;t have an account yet?{' '}
          <Link to="/signup" style={{ color: 'var(--color-primary)', fontWeight: 600, whiteSpace: 'nowrap' }}>
            Create Account →
          </Link>
        </div>
      </div>
    </div>
  );
}
