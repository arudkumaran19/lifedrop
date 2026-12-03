import React, { useState } from 'react';
import { MapPin, Phone, Calendar, Lock, ShieldCheck, Info, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import Modal from './Modal';
import Button from './Button';
import './DonorCard.css';

export default function DonorCard({ donor, onContactClick }) {
  const [showModal, setShowModal] = useState(false);
  const [showEligibilityModal, setShowEligibilityModal] = useState(false);

  const getInitials = (name) => {
    if (!name) return 'D';
    return name.trim().split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const formattedDate = donor.lastDonationDate
    ? new Date(donor.lastDonationDate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    : 'Not Recorded';

  // 4-month rule calculation
  const calculateEligibility = () => {
    if (!donor.lastDonationDate) return { isEligible: true, label: 'First-Time / Unrecorded' };
    const lastDate = new Date(donor.lastDonationDate);
    if (isNaN(lastDate.getTime())) return { isEligible: true, label: 'Indicatively Eligible' };
    const today = new Date();
    const diffMonths = (today.getFullYear() - lastDate.getFullYear()) * 12 + (today.getMonth() - lastDate.getMonth());
    return {
      isEligible: diffMonths >= 4,
      monthsAgo: diffMonths,
      label: diffMonths >= 4 ? 'Indicatively Eligible' : 'Ineligible (< 4 Mos)'
    };
  };

  const elig = calculateEligibility();

  return (
    <div className="premium-donor-card">
      {/* Top Meta Row */}
      <div className="donor-card-top-row">
        <div className="donor-avatar-block">
          <div className="donor-avatar-circle">
            {getInitials(donor.name)}
          </div>
          <div className="donor-identity">
            <h3 className="donor-name-text">{donor.name}</h3>
            <span className="registered-donor-tag">
              <ShieldCheck size={12} className="text-success" /> Registered Donor
            </span>
          </div>
        </div>

        <div className="donor-blood-group-badge">
          {donor.bloodType}
        </div>
      </div>

      {/* Middle Specs Grid */}
      <div className="donor-specs-grid">
        <div className="donor-spec-item">
          <MapPin size={14} className="spec-icon text-primary" />
          <span className="spec-text">{donor.district} District</span>
        </div>

        <div className="donor-spec-item">
          <Calendar size={14} className="spec-icon text-muted" />
          <span className="spec-text">Last: {formattedDate}</span>
        </div>
      </div>

      {/* Indicative Eligibility Status with Explanatory Tooltip trigger */}
      <div className="donor-eligibility-row">
        <StatusBadge
          type="eligibility"
          value={elig.label}
          size="sm"
        />
        <button
          type="button"
          className="eligibility-info-trigger"
          onClick={() => setShowEligibilityModal(true)}
          aria-label="View eligibility criteria disclaimer"
        >
          <Info size={14} />
        </button>
      </div>

      {/* Contact Action Footer */}
      <div className="donor-card-bottom">
        {donor.isPhoneMasked ? (
          <div className="masked-contact-row">
            <span className="masked-number">
              <Lock size={12} /> {donor.phone}
            </span>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => setShowModal(true)}
            >
              Contact Donor
            </button>
          </div>
        ) : (
          <div className="unmasked-contact-row">
            <a href={`tel:${donor.phone}`} className="unmasked-phone-link">
              <Phone size={14} />
              <span>{donor.phone}</span>
            </a>
            <a href={`tel:${donor.phone}`}>
              <Button variant="primary" size="sm">
                Call Donor
              </Button>
            </a>
          </div>
        )}
      </div>

      {/* Privacy Notice Modal for Unauthenticated Users */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Donor Privacy Protection"
        subtitle="Contact details are accessible to authenticated platform users."
        actions={
          <>
            <Button variant="outline" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Link to="/login">
              <Button variant="primary">
                Sign In to View Contact →
              </Button>
            </Link>
          </>
        }
      >
        <div className="privacy-modal-content">
          <p>
            To protect voluntary donors against spam, scraping, and unsolicited commercial communications, phone numbers are masked for public visitors.
          </p>
          <p>
            Once authenticated as a patient, family representative, or hospital officer, you can directly access verified contact details to coordinate voluntary blood donations.
          </p>
        </div>
      </Modal>

      {/* Eligibility Explanation Modal */}
      <Modal
        isOpen={showEligibilityModal}
        onClose={() => setShowEligibilityModal(false)}
        title="Indicative Eligibility Guidelines"
        subtitle="Platform calculation based on Sri Lankan NBTS standards"
        actions={
          <Button variant="primary" onClick={() => setShowEligibilityModal(false)}>
            Understood
          </Button>
        }
      >
        <div className="eligibility-modal-content">
          <p>
            <strong>What does "Indicatively Eligible" mean?</strong>
          </p>
          <p>
            This is an automated platform estimate based on the donor's self-reported last donation date and the Sri Lankan National Blood Transfusion Service (NBTS) 4-month donation interval rule.
          </p>
          <p className="notice-box">
            <ShieldCheck size={16} className="text-primary shrink-0" />
            <span>
              <strong>Clinical Notice:</strong> This is an indicative coordination metric and does not constitute medical clearance. Final donor eligibility must be determined by qualified medical officers at certified hospital and NBTS transfusion centers through clinical health screening and hemoglobin verification.
            </span>
          </p>
        </div>
      </Modal>
    </div>
  );
}
