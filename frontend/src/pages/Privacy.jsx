import React from 'react';
import { ShieldCheck, Lock, Eye, FileText } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="container" style={{ padding: '3rem 1rem', maxWidth: '760px', margin: '0 auto' }}>
      <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '2rem', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <ShieldCheck size={28} color="var(--color-primary)" aria-hidden="true" />
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 0.25rem', color: 'var(--text-heading)' }}>Privacy Policy &amp; Donor Protection</h1>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0, maxWidth: '62ch' }}>
              How LifeDrop protects voluntary donor contact information and user data.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: 'var(--text-body)', lineHeight: '1.65', fontSize: '0.9375rem', maxWidth: '65ch' }}>
          <section>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={18} color="var(--status-info)" aria-hidden="true" /> 1. Information We Collect
            </h2>
            <p style={{ margin: 0 }}>
              LifeDrop collects basic information necessary for donor discovery and blood request coordination across Sri Lankan districts:
            </p>
            <ul style={{ marginTop: '0.5rem', paddingLeft: '1.25rem' }}>
              <li><strong>Voluntary Donors:</strong> Full name, contact phone number, blood type, district location, and last donation date.</li>
              <li><strong>Requesters &amp; Hospital Staff:</strong> Full name, email address, direct contact phone number, hospital/patient details, and user account role.</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Lock size={18} color="var(--status-info)" aria-hidden="true" /> 2. Protected Donor Contact Flow
            </h2>
            <p style={{ margin: 0 }}>
              To prevent unsolicited communications, commercial misuse, and spam, LifeDrop enforces a protected contact policy:
            </p>
            <ul style={{ marginTop: '0.5rem', paddingLeft: '1.25rem' }}>
              <li>Donor phone numbers are <strong>masked (077****567)</strong> for unauthenticated public visitors.</li>
              <li>Only authenticated platform users (Donors, Requesters, Hospital Staff, Admin) can reveal full contact numbers to coordinate voluntary donations.</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Eye size={18} color="var(--status-info)" aria-hidden="true" /> 3. Data Usage &amp; Security Boundaries
            </h2>
            <p style={{ margin: 0 }}>
              LifeDrop uses collected data exclusively for blood donation discovery and request coordination. Passwords are securely hashed using bcryptjs and are never stored or transmitted in plain text. LifeDrop does not sell or share user data with third-party advertising services.
            </p>
          </section>

          <div style={{ background: 'var(--bg-subtle)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            For privacy inquiries or account deactivation requests, please contact platform administration via the Admin Dashboard or official support channels.
          </div>
        </div>
      </div>
    </div>
  );
}
