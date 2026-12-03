import React from 'react';
import { CheckCircle, Clock } from 'lucide-react';
import './EligibilityBadge.css';

/**
 * Calculates indicative donor eligibility based on Sri Lanka NBTS 4-month donation interval rule.
 * Always includes mandatory medical disclaimers.
 */
export default function EligibilityBadge({ lastDonationDate, showDisclaimer = true }) {
  if (!lastDonationDate) {
    return (
      <div className="eligibility-wrapper">
        <span className="badge badge-success flex-center gap-1">
          <CheckCircle size={14} /> Indicatively Eligible
        </span>
        {showDisclaimer && (
          <p className="medical-disclaimer">
            Indicative only, not medical advice. Final eligibility should be determined by qualified medical or blood-bank personnel.
          </p>
        )}
      </div>
    );
  }

  const donationDate = new Date(lastDonationDate);
  const today = new Date();
  const diffTime = Math.abs(today - donationDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const monthsAgo = Math.floor(diffDays / 30.4375);

  const isEligible = monthsAgo >= 4;

  return (
    <div className="eligibility-wrapper">
      <span className={`badge ${isEligible ? 'badge-success' : 'badge-warning'} flex-center gap-1`}>
        {isEligible ? (
          <>
            <CheckCircle size={14} /> Indicatively Eligible ({monthsAgo} months since last donation)
          </>
        ) : (
          <>
            <Clock size={14} /> Not currently eligible (Donated {monthsAgo} month(s) ago)
          </>
        )}
      </span>
      {showDisclaimer && (
        <p className="medical-disclaimer" style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '4px', lineHeight: '1.3' }}>
          Indicative only, not medical advice. Final eligibility should be determined by qualified medical or blood-bank personnel.
        </p>
      )}
    </div>
  );
}
