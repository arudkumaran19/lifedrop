import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User, Mail, Phone, MapPin, Droplet, Calendar, Shield, Building2,
  LogOut, Edit3, CheckCircle, Clock, AlertTriangle, Info, ChevronRight,
  FileText, Activity, UserCheck, ShieldCheck, HeartHandshake
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../app/api';
import EligibilityBadge from '../components/EligibilityBadge';
import LoadingState from '../components/LoadingState';
import Button from '../components/Button';

const ROLE_META = {
  Donor: {
    icon: <Droplet size={20} color="#e63946" />,
    label: 'Registered Donor',
    color: '#e63946',
    bg: '#fff1f2',
    border: '#fecdd3',
    accent: '#b91c1c',
    description: 'You are registered as a voluntary blood donor on LifeDrop.'
  },
  Requester: {
    icon: <FileText size={20} color="#1d4ed8" />,
    label: 'Authenticated Requester',
    color: '#1d4ed8',
    bg: '#eff6ff',
    border: '#bfdbfe',
    accent: '#1e40af',
    description: 'You can post and manage blood requests on behalf of patients or families.'
  },
  HospitalStaff: {
    icon: <Building2 size={20} color="#15803d" />,
    label: 'Hospital Staff',
    color: '#15803d',
    bg: '#f0fdf4',
    border: '#bbf7d0',
    accent: '#14532d',
    description: 'You have access to the Hospital Staff operational dashboard and donor discovery tools.'
  },
  Admin: {
    icon: <Shield size={20} color="#86198f" />,
    label: 'Platform Administrator',
    color: '#86198f',
    bg: '#fdf4ff',
    border: '#e9d5ff',
    accent: '#6b21a8',
    description: 'You have full administrative access to the LifeDrop platform.'
  }
};

const QUICK_LINKS = {
  Donor: [
    { label: 'View Donor Dashboard', to: '/dashboard', icon: <Activity size={16} /> },
    { label: 'Update Donor Profile', to: '/register-donor', icon: <Edit3 size={16} /> },
    { label: 'Request Blood', to: '/request-blood', icon: <HeartHandshake size={16} /> },
    { label: 'Browse Active Blood Requests', to: '/active-requests', icon: <FileText size={16} /> },
  ],
  Requester: [
    { label: 'View My Requests', to: '/my-requests', icon: <FileText size={16} /> },
    { label: 'Post New Blood Request', to: '/request-blood', icon: <Activity size={16} /> },
    { label: 'Browse Active Requests', to: '/active-requests', icon: <CheckCircle size={16} /> },
  ],
  HospitalStaff: [
    { label: 'Hospital Operations Dashboard', to: '/dashboard', icon: <Building2 size={16} /> },
    { label: 'Post Hospital Blood Request', to: '/request-blood', icon: <Activity size={16} /> },
    { label: 'Browse Registered Donors', to: '/browse-donors', icon: <UserCheck size={16} /> },
  ],
  Admin: [
    { label: 'Admin Analytics Dashboard', to: '/admin', icon: <Shield size={16} /> },
    { label: 'Manage Users', to: '/admin', icon: <User size={16} /> },
    { label: 'Browse All Requests', to: '/active-requests', icon: <FileText size={16} /> },
  ]
};

export default function MyProfile() {
  const { userProfile, role, logout } = useAuth();
  const navigate = useNavigate();
  const [donorProfile, setDonorProfile] = useState(null);
  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfileData();
  }, [role]);

  const loadProfileData = async () => {
    setLoading(true);
    try {
      if (role === 'Donor') {
        const [donorRes, reqRes] = await Promise.allSettled([
          api.getOwnDonorProfile(),
          api.getOwnRequests()
        ]);
        if (donorRes.status === 'fulfilled' && donorRes.value?.success) setDonorProfile(donorRes.value.data);
        if (reqRes.status === 'fulfilled' && reqRes.value?.success) setMyRequests(reqRes.value.data || []);
      } else if (role === 'Requester') {
        const res = await api.getOwnRequests();
        if (res.success) setMyRequests(res.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) return <LoadingState message="Loading your profile..." />;

  const meta = ROLE_META[role] || ROLE_META.Donor;
  const quickLinks = QUICK_LINKS[role] || QUICK_LINKS.Donor;

  const memberSince = userProfile?.createdAt
    ? new Date(userProfile.createdAt).toLocaleDateString('en-LK', { year: 'numeric', month: 'long' })
    : 'N/A';

  return (
    <div className="container" style={{ padding: '2rem 1rem', maxWidth: '900px', margin: '0 auto' }}>

      {/* Profile Header Card */}
      <div style={{
        background: meta.bg,
        border: `1px solid ${meta.border}`,
        borderRadius: '16px',
        padding: '2rem',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1.5rem',
        flexWrap: 'wrap'
      }}>
        {/* Avatar */}
        <div style={{
          width: '72px', height: '72px', borderRadius: '50%',
          background: `linear-gradient(135deg, ${meta.color}22 0%, ${meta.color}44 100%)`,
          border: `2px solid ${meta.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0
        }}>
          <span style={{ fontSize: '1.8rem', fontWeight: 800, color: meta.color }}>
            {(userProfile?.name || 'U').charAt(0).toUpperCase()}
          </span>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
              {userProfile?.name || 'Your Profile'}
            </h1>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '4px',
              background: meta.bg, border: `1px solid ${meta.border}`,
              color: meta.color, fontWeight: 700, fontSize: '0.75rem',
              padding: '2px 10px', borderRadius: '20px'
            }}>
              {meta.icon} {meta.label}
            </span>
          </div>

          <p style={{ margin: '0 0 0.75rem', fontSize: '0.875rem', color: '#64748b' }}>
            {meta.description}
          </p>

          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', fontSize: '0.85rem', color: '#475569' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Mail size={14} /> {userProfile?.email || '—'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={14} /> Member since {memberSince}
            </span>
            {userProfile?.district && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={14} /> {userProfile.district}
              </span>
            )}
          </div>
        </div>

        <Button variant="outline" size="sm" onClick={handleLogout}>
          <LogOut size={14} /> Sign Out
        </Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>

        {/* Left column: Role-specific info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Donor-specific: Blood Group & Eligibility */}
          {role === 'Donor' && (
            <div style={{ background: '#ffffff', borderRadius: '12px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Droplet size={18} color="#e63946" /> Donor Information
              </h2>

              {donorProfile ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: '#fff1f2', borderRadius: '8px', border: '1px solid #fecdd3' }}>
                    <span style={{ fontWeight: 600, color: '#64748b' }}>Blood Group</span>
                    <span style={{ fontWeight: 800, fontSize: '1.2rem', color: '#e63946' }}>{donorProfile.bloodType}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                    <span style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={13} /> District</span>
                    <strong>{donorProfile.district}</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                    <span style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><Phone size={13} /> Phone</span>
                    <strong>{donorProfile.phone}</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', padding: '0.5rem 0' }}>
                    <span style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={13} /> Last Donation</span>
                    <strong>{new Date(donorProfile.lastDonationDate).toLocaleDateString()}</strong>
                  </div>

                  <div style={{ marginTop: '0.5rem' }}>
                    <EligibilityBadge lastDonationDate={donorProfile?.lastDonationDate} showDisclaimer={true} />
                  </div>

                  <Link to="/register-donor">
                    <Button variant="outline" size="sm" style={{ width: '100%', marginTop: '0.5rem' }}>
                      <Edit3 size={14} /> Update Donor Profile
                    </Button>
                  </Link>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1rem' }}>
                    You haven't registered a donor profile yet.
                  </p>
                  <Link to="/register-donor">
                    <Button variant="primary" size="sm">Register Donor Profile</Button>
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Requester-specific: Request Stats */}
          {role === 'Requester' && (
            <div style={{ background: '#ffffff', borderRadius: '12px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={18} color="#1d4ed8" /> My Blood Requests
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '8px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>{myRequests.length}</div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600 }}>Total</div>
                </div>
                <div style={{ background: '#eff6ff', padding: '0.75rem', borderRadius: '8px', textAlign: 'center', border: '1px solid #bfdbfe' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1d4ed8' }}>
                    {myRequests.filter(r => r.status === 'Active').length}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600 }}>Active</div>
                </div>
                <div style={{ background: '#f0fdf4', padding: '0.75rem', borderRadius: '8px', textAlign: 'center', border: '1px solid #bbf7d0' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#047857' }}>
                    {myRequests.filter(r => r.status === 'Fulfilled').length}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600 }}>Fulfilled</div>
                </div>
              </div>

              <Link to="/my-requests">
                <Button variant="outline" size="sm" style={{ width: '100%' }}>
                  <FileText size={14} /> Manage My Requests
                </Button>
              </Link>
            </div>
          )}

          {/* HospitalStaff: Hospital Info */}
          {role === 'HospitalStaff' && (
            <div style={{ background: '#ffffff', borderRadius: '12px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Building2 size={18} color="#15803d" /> Hospital Information
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                  <span style={{ color: '#64748b' }}>Hospital Name</span>
                  <strong>{userProfile?.hospitalName || 'Not specified'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                  <span style={{ color: '#64748b' }}>District</span>
                  <strong>{userProfile?.district || 'Not specified'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                  <span style={{ color: '#64748b' }}>Role</span>
                  <strong style={{ color: '#15803d' }}>Hospital Staff</strong>
                </div>
              </div>
            </div>
          )}

          {/* Admin: Admin Info */}
          {role === 'Admin' && (
            <div style={{ background: '#ffffff', borderRadius: '12px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Shield size={18} color="#86198f" /> Administrator Access
              </h2>
              <div style={{ padding: '0.75rem', background: '#fdf4ff', borderRadius: '8px', border: '1px solid #e9d5ff', fontSize: '0.85rem', color: '#6b21a8', marginBottom: '1rem' }}>
                <strong>Full Platform Access</strong> — You have unrestricted access to the LifeDrop platform including user governance, audit logs, and analytics.
              </div>
              <Link to="/admin">
                <Button variant="primary" size="sm" style={{ width: '100%' }}>
                  <Shield size={14} /> Go to Admin Dashboard
                </Button>
              </Link>
            </div>
          )}

          {/* Platform Disclaimer Note */}
          <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '1.25rem', border: '1px solid #e2e8f0', fontSize: '0.8rem', color: '#475569' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, marginBottom: '0.5rem', color: '#334155' }}>
              <Info size={14} color="#0284c7" /> Platform Disclaimer
            </div>
            LifeDrop is a community coordination platform — not a clinical blood bank. All blood donation activities must be conducted through the Sri Lankan National Blood Transfusion Service (NBTS) or licensed medical facilities.
            <div style={{ marginTop: '0.5rem' }}>
              <Link to="/medical-disclaimer" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'none' }}>
                Read Full Medical Disclaimer →
              </Link>
            </div>
          </div>
        </div>

        {/* Right column: Account details + Quick Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Account Details */}
          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={18} color="#64748b" /> Account Details
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b' }}>Full Name</span>
                <strong>{userProfile?.name || '—'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b' }}>Email</span>
                <strong style={{ fontSize: '0.82rem' }}>{userProfile?.email || '—'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b' }}>Account Role</span>
                <span style={{
                  fontWeight: 700, fontSize: '0.78rem',
                  padding: '2px 8px', borderRadius: '12px',
                  background: meta.bg, color: meta.color, border: `1px solid ${meta.border}`
                }}>
                  {meta.label}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b' }}>Account Status</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#047857', fontWeight: 700, fontSize: '0.85rem' }}>
                  <CheckCircle size={13} /> Active
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                <span style={{ color: '#64748b' }}>Member Since</span>
                <strong>{memberSince}</strong>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={18} color="#64748b" /> Quick Actions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {quickLinks.map((link) => (
                <Link
                  key={link.to + link.label}
                  to={link.to}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0',
                    background: '#f8fafc', textDecoration: 'none', color: '#334155',
                    fontWeight: 600, fontSize: '0.875rem',
                    transition: 'background 0.15s, border-color 0.15s'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {link.icon} {link.label}
                  </span>
                  <ChevronRight size={14} color="#94a3b8" />
                </Link>
              ))}
            </div>
          </div>

          {/* Privacy & Legal Links */}
          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '1.25rem', border: '1px solid #e2e8f0' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, margin: '0 0 0.75rem', color: '#475569' }}>
              Legal & Privacy
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem' }}>
              <Link to="/privacy" style={{ color: '#0284c7', textDecoration: 'none', fontWeight: 600 }}>
                Privacy Policy →
              </Link>
              <Link to="/medical-disclaimer" style={{ color: '#0284c7', textDecoration: 'none', fontWeight: 600 }}>
                Medical Disclaimer →
              </Link>
            </div>
          </div>

          {/* Sign Out */}
          <button
            onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid #fecdd3',
              background: '#fff1f2', color: '#b91c1c', fontWeight: 700, fontSize: '0.875rem',
              cursor: 'pointer', width: '100%'
            }}
          >
            <LogOut size={16} /> Sign Out of LifeDrop
          </button>
        </div>
      </div>
    </div>
  );
}
