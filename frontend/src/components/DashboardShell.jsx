import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FilePlus,
  Search,
  Activity,
  Users,
  Building2,
  Shield,
  User,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Heart,
  Droplet,
  Bell,
  Sparkles,
  ClipboardList
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import StatusBadge from './StatusBadge';
import NotificationBell from './NotificationBell';
import './DashboardShell.css';

export default function DashboardShell({
  children,
  title,
  subtitle,
  activeTab,
  onTabChange,
  tabs = [] // [{ id: 'overview', label: 'Overview', icon: Icon }]
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { userProfile, role, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.trim().split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  };

  // Build role-specific sidebar navigation
  const renderNavLinks = () => {
    switch (role) {
      case 'Admin':
        return (
          <>
            <div className="nav-group-label">Platform Governance</div>
            {tabs.map((tab) => {
              const Icon = tab.icon || LayoutDashboard;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`sidebar-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => {
                    onTabChange && onTabChange(tab.id);
                    setMobileNavOpen(false);
                  }}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
            <div className="nav-group-label">Quick Links</div>
            <NavLink to="/active-requests" className="sidebar-nav-item">
              <Activity size={18} />
              <span>Active Requests</span>
            </NavLink>
            <NavLink to="/browse-donors" className="sidebar-nav-item">
              <Users size={18} />
              <span>Browse Donors</span>
            </NavLink>
          </>
        );

      case 'HospitalStaff':
        return (
          <>
            <div className="nav-group-label">Clinical Operations</div>
            {tabs.map((tab) => {
              const Icon = tab.icon || LayoutDashboard;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`sidebar-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => {
                    onTabChange && onTabChange(tab.id);
                    setMobileNavOpen(false);
                  }}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
            <div className="nav-group-label">Hospital Actions</div>
            <NavLink to="/request-blood" className="sidebar-nav-item highlight-action">
              <FilePlus size={18} />
              <span>Post Urgent Request</span>
            </NavLink>
            <NavLink to="/browse-donors" className="sidebar-nav-item">
              <Search size={18} />
              <span>Discover Donors</span>
            </NavLink>
            <NavLink to="/active-requests" className="sidebar-nav-item">
              <Activity size={18} />
              <span>Active Requests</span>
            </NavLink>
          </>
        );

      case 'Requester':
        return (
          <>
            <div className="nav-group-label">Requester Portal</div>
            <NavLink to="/dashboard" end className="sidebar-nav-item">
              <LayoutDashboard size={18} />
              <span>My Dashboard</span>
            </NavLink>
            <NavLink to="/my-requests" className="sidebar-nav-item">
              <ClipboardList size={18} />
              <span>My Requests</span>
            </NavLink>
            <NavLink to="/request-blood" className="sidebar-nav-item highlight-action">
              <FilePlus size={18} />
              <span>Request Blood</span>
            </NavLink>
            <NavLink to="/browse-donors" className="sidebar-nav-item">
              <Search size={18} />
              <span>Find Potential Donors</span>
            </NavLink>
            <NavLink to="/active-requests" className="sidebar-nav-item">
              <Activity size={18} />
              <span>Community Feed</span>
            </NavLink>
          </>
        );

      case 'Donor':
      default:
        return (
          <>
            <div className="nav-group-label">Donor Portal</div>
            <NavLink to="/dashboard" end className="sidebar-nav-item">
              <LayoutDashboard size={18} />
              <span>Donor Overview</span>
            </NavLink>
            <NavLink to="/my-requests" className="sidebar-nav-item">
              <ClipboardList size={18} />
              <span>My Requests</span>
            </NavLink>
            <NavLink to="/request-blood" className="sidebar-nav-item highlight-action">
              <FilePlus size={18} />
              <span>Request Blood</span>
            </NavLink>
            <NavLink to="/active-requests" className="sidebar-nav-item">
              <Activity size={18} />
              <span>Matching Requests</span>
            </NavLink>
            <NavLink to="/browse-donors" className="sidebar-nav-item">
              <Search size={18} />
              <span>Browse Donors</span>
            </NavLink>
          </>
        );
    }
  };

  return (
    <div className="dashboard-shell">
      {/* Mobile Backdrop */}
      {mobileNavOpen && (
        <div
          className="dashboard-mobile-backdrop"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${mobileNavOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-user-card">
            <div className="sidebar-avatar">
              {getInitials(userProfile?.name)}
            </div>
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">{userProfile?.name || 'User'}</span>
              <StatusBadge type="role" value={role} size="sm" />
            </div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Dashboard Navigation">
          {renderNavLinks()}

          <div className="nav-group-label">Account</div>
          <NavLink to="/my-profile" className="sidebar-nav-item">
            <User size={18} />
            <span>Profile &amp; Settings</span>
          </NavLink>
          <button type="button" className="sidebar-nav-item logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </nav>
      </aside>

      {/* Main Workspace */}
      <div className="dashboard-main-area">
        {/* Top Control Bar */}
        <div className="dashboard-topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="dashboard-mobile-toggle"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open sidebar menu"
            >
              <Menu size={20} />
            </button>
            <div className="topbar-breadcrumbs">
              <NavLink to="/" className="topbar-crumb-link">LifeDrop</NavLink>
              <ChevronRight size={14} className="crumb-sep" />
              <span className="topbar-crumb-current">{title || 'Dashboard'}</span>
            </div>
          </div>

          <div className="topbar-right">
            {subtitle && (
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'none' }} className="topbar-subtitle-text">
                {subtitle}
              </span>
            )}
          </div>
        </div>

        {/* Dashboard Content Container */}
        <div className="dashboard-content">
          {children}
        </div>
      </div>
    </div>
  );
}
