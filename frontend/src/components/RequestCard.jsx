import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Building2,
  Phone,
  CheckCircle2,
  XCircle,
  Search,
  Info,
  Droplets,
  Eye,
  ShieldCheck,
  User
} from 'lucide-react';
import { api } from '../app/api';
import { useAuth } from '../context/AuthContext';
import Button from './Button';
import StatusBadge from './StatusBadge';
import Modal from './Modal';
import './RequestCard.css';

export default function RequestCard({ request, onStatusChange, onViewDetails }) {
  const { userProfile, role, isAuthenticated } = useAuth();
  const [updating, setUpdating] = useState(false);
  const [matchModalOpen, setMatchModalOpen] = useState(false);
  const [potentialDonors, setPotentialDonors] = useState([]);
  const [loadingDonors, setLoadingDonors] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null); // 'Fulfilled' | 'Cancelled' | null

  const getRelativeTime = (dateString) => {
    if (!dateString) return 'Recently updated';
    const diffMs = new Date() - new Date(dateString);
    const diffMins = Math.floor(diffMs / (1000 * 60));
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  const handleUpdateStatus = async (newStatus) => {
    if (updating) return;
    setUpdating(true);
    try {
      const res = await api.updateRequestStatus(request._id, newStatus);
      if (res.success && onStatusChange) {
        onStatusChange(res.data);
      }
      setConfirmAction(null);
    } catch (error) {
      alert(error.message || 'Failed to update request status');
    } finally {
      setUpdating(false);
    }
  };

  const handleOpenPotentialDonors = async () => {
    setMatchModalOpen(true);
    setLoadingDonors(true);
    try {
      const res = await api.getPotentialMatches(request.bloodType, request.district);
      if (res.success) {
        setPotentialDonors(res.data || []);
      }
    } catch {
      setPotentialDonors([]);
    } finally {
      setLoadingDonors(false);
    }
  };

  // Authorization check: Requester owner, HospitalStaff, or Admin
  const isOwner =
    userProfile &&
    request.requesterId &&
    (userProfile._id === request.requesterId ||
      userProfile._id === request.requesterId?._id);
  const canManageStatus =
    isAuthenticated &&
    (isOwner || role === 'HospitalStaff' || role === 'Admin');

  const shortId = request._id
    ? `#${String(request._id).slice(-6).toUpperCase()}`
    : '#REQ';
  const units = request.unitsRequired || 1;
  const urgencyKey = (request.urgency || 'Standard').toLowerCase();
  const statusKey = (request.status || 'Active').toLowerCase();

  return (
    <article className={`request-card urgency-border-${urgencyKey} status-${statusKey}`}>
      {/* Header: Blood Pill + Request ID + Status & Urgency Badges */}
      <div className="request-card-header">
        <div className="request-type-badge">
          <span className="req-blood-group" aria-label={`Blood group ${request.bloodType}`}>
            {request.bloodType}
          </span>
          <div className="req-id-stack">
            <span className="req-id-code">{shortId}</span>
            <span className="req-units-text">
              <Droplets size={12} aria-hidden="true" />
              {units} {units === 1 ? 'Unit' : 'Units'} Needed
            </span>
          </div>
        </div>
        <div className="request-badges">
          <StatusBadge type="urgency" value={request.urgency || 'Standard'} size="sm" />
          <StatusBadge type="status" value={request.status || 'Active'} size="sm" />
        </div>
      </div>

      {/* Body: Hospital / Patient, District, Timestamp, Contact */}
      <div className="request-card-body">
        <h3 className="hospital-name">
          <Building2 size={16} className="hospital-icon" aria-hidden="true" />
          <span>{request.patientHospital}</span>
        </h3>

        <div className="request-meta-grid">
          <div className="req-meta-item">
            <MapPin size={14} className="meta-icon" aria-hidden="true" />
            <span>
              District: <strong>{request.district}</strong>
            </span>
          </div>
          <div className="req-meta-item">
            <Clock size={14} className="meta-icon" aria-hidden="true" />
            <span>Updated {getRelativeTime(request.updatedAt || request.createdAt)}</span>
          </div>
        </div>

        <div className="request-contact-row">
          <User size={13} className="meta-icon" aria-hidden="true" />
          <span>
            {request.contactPerson ? (
              <>
                Contact: <strong>{request.contactPerson}</strong> ({request.requesterRole || 'Requester'})
              </>
            ) : (
              request.requestType || 'Hospital Coordination Request'
            )}
          </span>
        </div>
      </div>

      {/* Footer: Phone or Privacy Notice + Actions */}
      <div className="request-card-footer">
        <div className="request-phone-slot">
          {request.contactPhone ? (
            isAuthenticated ? (
              <a href={`tel:${request.contactPhone}`} className="contact-phone-link">
                <Phone size={14} aria-hidden="true" />
                {request.contactPhone}
              </a>
            ) : (
              <span className="contact-masked-note" title="Sign in to view direct phone number">
                <ShieldCheck size={14} aria-hidden="true" />
                {request.contactPhone.slice(0, 3)} ••• ••••
              </span>
            )
          ) : (
            <span className="contact-masked-note">Hospital Direct Desk</span>
          )}
        </div>

        <div className="request-card-actions">
          {onViewDetails && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewDetails(request)}
            >
              <Eye size={14} /> View Details
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={handleOpenPotentialDonors}>
            <Search size={14} /> Find Potential Donors
          </Button>
        </div>
      </div>

      {/* Role-Based Request Status Controls */}
      {canManageStatus && request.status === 'Active' && (
        <div className="request-status-actions">
          <span className="status-actions-label">Update Status:</span>
          <div className="status-actions-btns">
            <button
              type="button"
              className="btn-status-action fulfill"
              disabled={updating}
              onClick={() => setConfirmAction('Fulfilled')}
            >
              <CheckCircle2 size={13} /> Mark Fulfilled
            </button>
            <button
              type="button"
              className="btn-status-action cancel"
              disabled={updating}
              onClick={() => setConfirmAction('Cancelled')}
            >
              <XCircle size={13} /> Cancel Request
            </button>
          </div>
        </div>
      )}

      {/* Potential Donors & Match Explanation Modal */}
      <Modal
        isOpen={matchModalOpen}
        onClose={() => setMatchModalOpen(false)}
        title="Potentially Relevant Donors"
        subtitle={`Matching ${request.bloodType} donors in ${request.district}`}
        maxWidth="540px"
        actions={
          <Button variant="outline" size="sm" onClick={() => setMatchModalOpen(false)}>
            Close
          </Button>
        }
      >
        <div className="match-explanation-banner">
          <div className="match-banner-title">Match Criteria Explanation</div>
          <div className="match-banner-criteria">
            <span>Blood Group: <strong>{request.bloodType}</strong></span>
            <span>District: <strong>{request.district}</strong></span>
          </div>
          <p className="match-banner-disclaimer">
            <Info size={13} aria-hidden="true" />
            <span>
              Indicative discovery only. Not a medical compatibility or real-time availability determination.
            </span>
          </p>
        </div>

        {loadingDonors ? (
          <div className="match-loading-state">Searching registered donors...</div>
        ) : potentialDonors.length === 0 ? (
          <div className="match-empty-state">
            No matching donors currently registered in {request.district} for blood group {request.bloodType}.
          </div>
        ) : (
          <div className="potential-donors-list">
            {potentialDonors.map((donor) => (
              <div key={donor._id} className="potential-donor-row">
                <div>
                  <div className="potential-donor-name">{donor.name}</div>
                  <div className="potential-donor-meta">
                    {donor.district} · Group {donor.bloodType}
                  </div>
                </div>
                <div>
                  {donor.isPhoneMasked ? (
                    <span className="donor-contact-protected">Contact Protected</span>
                  ) : (
                    <a href={`tel:${donor.phone}`} className="potential-donor-call">
                      <Phone size={12} /> {donor.phone}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Status Confirmation Modal */}
      <Modal
        isOpen={Boolean(confirmAction)}
        onClose={() => setConfirmAction(null)}
        title={confirmAction === 'Fulfilled' ? 'Mark Request as Fulfilled?' : 'Cancel Blood Request?'}
        subtitle={`${request.patientHospital} · ${request.bloodType} (${request.district})`}
        maxWidth="440px"
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setConfirmAction(null)} disabled={updating}>
              Keep Active
            </Button>
            <Button
              variant={confirmAction === 'Fulfilled' ? 'primary' : 'danger'}
              size="sm"
              loading={updating}
              onClick={() => handleUpdateStatus(confirmAction)}
            >
              Confirm {confirmAction}
            </Button>
          </>
        }
      >
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-body)', lineHeight: 1.6 }}>
          {confirmAction === 'Fulfilled'
            ? 'This will mark the request as fulfilled and remove it from the active emergency feed. All matched notifications will reflect this update.'
            : 'This will cancel the request and remove it from the active emergency feed. You can create a new request at any time if needed.'}
        </p>
      </Modal>
    </article>
  );
}
