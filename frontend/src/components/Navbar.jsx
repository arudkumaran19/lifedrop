import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  UserPlus,
  FilePlus,
  Users,
  Activity,
  Menu,
  X,
  Home,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  LogIn,
  User,
  ClipboardList,
  Search,
  BarChart3,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from './BrandLogo';
import NotificationBell from './NotificationBell';
import StatusBadge from './StatusBadge';
import Button from './Button';
import './Navbar.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const { userProfile, isAuthenticated, role, logout } = useAuth();
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMenu = () => setMobileMenuOpen(false);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLogout = () => {
    logout();
    setProfileDropdownOpen(false);
    closeMenu();
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.trim().split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  };

  // Render role-specific navigation links
  const renderRoleNavLinks = () => {
    if (!isAuthenticated) {
      // Public / Guest
      return (
        <>
          <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            <Home size={16} /> Home
          </NavLink>
          <NavLink to="/browse-donors" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            <Users size={16} /> Browse Donors
          </NavLink>
          <NavLink to="/active-requests" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            <Activity size={16} /> Active Requests
          </NavLink>
          <NavLink to="/request-blood" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            <FilePlus size={16} /> Request Blood
          </NavLink>
        </>
      );
    }

    switch (role) {
      case 'Admin':
        return (
          <>
            <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Home size={16} /> Home
            </NavLink>
            <NavLink to="/dashboard" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <LayoutDashboard size={16} /> Administration
            </NavLink>
            <NavLink to="/active-requests" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Activity size={16} /> Requests
            </NavLink>
            <NavLink to="/browse-donors" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Users size={16} /> Donors
            </NavLink>
          </>
        );

      case 'HospitalStaff':
        return (
          <>
            <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Home size={16} /> Home
            </NavLink>
            <NavLink to="/dashboard" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <LayoutDashboard size={16} /> Hospital Portal
            </NavLink>
            <NavLink to="/active-requests" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Activity size={16} /> Active Requests
            </NavLink>
            <NavLink to="/browse-donors" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Search size={16} /> Donor Discovery
            </NavLink>
            <NavLink to="/request-blood" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <FilePlus size={16} /> Request Blood
            </NavLink>
          </>
        );

      case 'Requester':
        return (
          <>
            <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Home size={16} /> Home
            </NavLink>
            <NavLink to="/dashboard" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <LayoutDashboard size={16} /> My Dashboard
            </NavLink>
            <NavLink to="/my-requests" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <ClipboardList size={16} /> My Requests
            </NavLink>
            <NavLink to="/active-requests" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Activity size={16} /> Active Requests
            </NavLink>
            <NavLink to="/request-blood" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <FilePlus size={16} /> Request Blood
            </NavLink>
            <NavLink to="/browse-donors" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Users size={16} /> Browse Donors
            </NavLink>
          </>
        );

      case 'Donor':
      default:
        return (
          <>
            <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Home size={16} /> Home
            </NavLink>
            <NavLink to="/dashboard" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <LayoutDashboard size={16} /> My Dashboard
            </NavLink>
            <NavLink to="/my-requests" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <ClipboardList size={16} /> My Requests
            </NavLink>
            {/* Critical UX Rule: A Donor can also request blood! */}
            <NavLink to="/request-blood" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <FilePlus size={16} /> Request Blood
            </NavLink>
            <NavLink to="/browse-donors" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Users size={16} /> Browse Donors
            </NavLink>
            <NavLink to="/active-requests" onClick={closeMenu} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Activity size={16} /> Active Requests
            </NavLink>
          </>
        );
    }
  };

  return (
    <header className="header-navbar">
      <div className="container nav-container">
        {/* Brand Logo */}
        <NavLink to="/" className="brand-logo" onClick={closeMenu}>
          <BrandLogo size={32} showSubtitle />
        </NavLink>

        {/* Navigation Links */}
        <nav className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          {renderRoleNavLinks()}

          {/* Action Area: Notification + Profile or Auth Buttons */}
          <div className="nav-cta-wrapper">
            {isAuthenticated ? (
              <>
                <NotificationBell />

                {/* Authenticated Profile Pill */}
                <div className="nav-profile-wrap" ref={dropdownRef}>
                  <button
                    className="nav-profile-pill"
                    onClick={() => setProfileDropdownOpen((p) => !p)}
                    aria-expanded={profileDropdownOpen}
                    aria-label="User account menu"
                  >
                    <div className="nav-avatar">
                      {getInitials(userProfile?.name)}
                    </div>
                    <div className="nav-profile-text">
                      <span className="nav-profile-name">{userProfile?.name?.split(' ')[0] || 'Account'}</span>
                      <StatusBadge type="role" value={role} size="sm" />
                    </div>
                    <ChevronDown size={14} className={`nav-chevron ${profileDropdownOpen ? 'open' : ''}`} />
                  </button>

                  {profileDropdownOpen && (
                    <div className="nav-profile-dropdown">
                      <div className="dropdown-header">
                        <div className="dropdown-avatar-lg">
                          {getInitials(userProfile?.name)}
                        </div>
                        <div className="dropdown-user-details">
                          <p className="dropdown-name">{userProfile?.name}</p>
                          <StatusBadge type="role" value={role} size="sm" />
                          <p className="dropdown-email">{userProfile?.email}</p>
                        </div>
                      </div>
                      <div className="dropdown-divider" />
                      <NavLink
                        to="/dashboard"
                        className="dropdown-item"
                        onClick={() => { setProfileDropdownOpen(false); closeMenu(); }}
                      >
                        <LayoutDashboard size={16} /> Portal Dashboard
                      </NavLink>
                      <NavLink
                        to="/my-profile"
                        className="dropdown-item"
                        onClick={() => { setProfileDropdownOpen(false); closeMenu(); }}
                      >
                        <User size={16} /> Profile &amp; Settings
                      </NavLink>
                      <div className="dropdown-divider" />
                      <button className="dropdown-item dropdown-logout" onClick={handleLogout}>
                        <LogOut size={16} /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* Guest: Sign In + Account Register */
              <div className="nav-auth-buttons">
                <NavLink to="/login" onClick={closeMenu} className="btn btn-sm btn-outline">
                  <LogIn size={15} /> Sign In
                </NavLink>
                <NavLink to="/signup" onClick={closeMenu}>
                  <Button variant="primary" size="sm">
                    <UserPlus size={15} /> Sign Up
                  </Button>
                </NavLink>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className="mobile-hamburger-btn"
          onClick={toggleMenu}
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
