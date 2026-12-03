import React from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  Activity,
  Shield,
  Building2,
  Droplet,
  User,
  Info
} from 'lucide-react';
import './StatusBadge.css';

/**
 * Universal LifeDrop StatusBadge
 * Follows healthcare design principle: ICON + TEXT + COLOR
 */
export default function StatusBadge({
  type = 'status', // 'status', 'urgency', 'role', 'eligibility'
  value = 'Active',
  size = 'md', // 'sm', 'md', 'lg'
  className = ''
}) {
  let icon = <Info size={12} />;
  let colorClass = 'status-default';
  let label = value;

  const normalized = String(value || '').toLowerCase().trim();

  // URGENCY
  if (type === 'urgency' || ['critical', 'urgent', 'standard', 'normal'].includes(normalized)) {
    switch (normalized) {
      case 'critical':
        icon = <AlertCircle size={size === 'sm' ? 12 : 14} />;
        colorClass = 'urgency-critical';
        label = 'Critical';
        break;
      case 'urgent':
        icon = <Clock size={size === 'sm' ? 12 : 14} />;
        colorClass = 'urgency-urgent';
        label = 'Urgent';
        break;
      case 'standard':
      case 'normal':
      default:
        icon = <Activity size={size === 'sm' ? 12 : 14} />;
        colorClass = 'urgency-standard';
        label = 'Standard';
        break;
    }
  }
  // REQUEST STATUS
  else if (type === 'status' || ['active', 'fulfilled', 'cancelled', 'expired'].includes(normalized)) {
    switch (normalized) {
      case 'active':
        icon = <Activity size={size === 'sm' ? 12 : 14} />;
        colorClass = 'status-active';
        label = 'Active';
        break;
      case 'fulfilled':
        icon = <CheckCircle2 size={size === 'sm' ? 12 : 14} />;
        colorClass = 'status-fulfilled';
        label = 'Fulfilled';
        break;
      case 'cancelled':
        icon = <XCircle size={size === 'sm' ? 12 : 14} />;
        colorClass = 'status-cancelled';
        label = 'Cancelled';
        break;
      case 'expired':
        icon = <Clock size={size === 'sm' ? 12 : 14} />;
        colorClass = 'status-expired';
        label = 'Expired';
        break;
      default:
        icon = <Info size={size === 'sm' ? 12 : 14} />;
        colorClass = 'status-default';
        break;
    }
  }
  // USER ROLE
  else if (type === 'role') {
    switch (normalized) {
      case 'admin':
        icon = <Shield size={size === 'sm' ? 12 : 14} />;
        colorClass = 'role-admin';
        label = 'Admin';
        break;
      case 'hospitalstaff':
        icon = <Building2 size={size === 'sm' ? 12 : 14} />;
        colorClass = 'role-hospital';
        label = 'Hospital Staff';
        break;
      case 'requester':
        icon = <User size={size === 'sm' ? 12 : 14} />;
        colorClass = 'role-requester';
        label = 'Requester';
        break;
      case 'donor':
      default:
        icon = <Droplet size={size === 'sm' ? 12 : 14} />;
        colorClass = 'role-donor';
        label = 'Donor';
        break;
    }
  }
  // ELIGIBILITY
  else if (type === 'eligibility') {
    if (normalized.includes('eligible') && !normalized.includes('ineligible')) {
      icon = <CheckCircle2 size={size === 'sm' ? 12 : 14} />;
      colorClass = 'eligibility-eligible';
      label = value || 'Indicatively Eligible';
    } else {
      icon = <Clock size={size === 'sm' ? 12 : 14} />;
      colorClass = 'eligibility-ineligible';
      label = value || 'Ineligible (4-Month Rule)';
    }
  }

  return (
    <span className={`status-badge ${colorClass} badge-${size} ${className}`}>
      <span className="badge-icon-wrapper" aria-hidden="true">
        {icon}
      </span>
      <span className="badge-text">{label}</span>
    </span>
  );
}
