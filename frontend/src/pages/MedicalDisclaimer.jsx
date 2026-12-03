import React from 'react';
import { ShieldAlert, ExternalLink, Building2, HeartHandshake, XCircle, CheckCircle2 } from 'lucide-react';
import Button from '../components/Button';

export default function MedicalDisclaimer() {
  return (
    <div className="privacy-page container section" style={{ maxWidth: '880px', margin: '0 auto' }}>
      <div className="privacy-header" style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <div className="badge badge-warning flex-center gap-1" style={{ margin: '0 auto 12px auto', width: 'fit-content' }}>
          <ShieldAlert size={15} aria-hidden="true" /> Important Platform Notice
        </div>
        <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, margin: '0 0 0.5rem', color: 'var(--text-heading)' }}>
          Medical &amp; Platform Disclaimer
        </h1>
        <p className="privacy-subtitle" style={{ color: 'var(--text-muted)', maxWidth: '60ch', margin: '0 auto', lineHeight: 1.6 }}>
          LifeDrop is a voluntary donor-request discovery and coordination platform for Sri Lanka. Please review our operational boundaries and medical disclosures.
        </p>
      </div>

      <div
        className="privacy-card"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.75rem',
          marginBottom: '1.5rem'
        }}
      >
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 'var(--text-xl)', margin: '0 0 0.75rem' }}>
          <ShieldAlert size={20} color="var(--status-warning)" aria-hidden="true" /> Platform Boundaries
        </h2>
        <p style={{ color: 'var(--text-body)', lineHeight: 1.65, maxWidth: '54ch' }}>
          LifeDrop helps patients, families, and healthcare representatives discover voluntary blood donors in their districts.{' '}
          <strong>LifeDrop does NOT provide medical advice, clinical diagnostics, or blood-bank inventory services.</strong>
        </p>

        <div className="disclaimer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginTop: '20px' }}>
          <div style={{ background: 'var(--status-critical-bg)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
            <h3 style={{ color: 'var(--status-critical)', fontSize: 'var(--text-base)', marginTop: 0, marginBottom: '10px' }}>
              LifeDrop does NOT:
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.875rem', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                'Determine medical eligibility or perform health screenings',
                'Perform cross-matching or blood compatibility testing',
                'Represent live hospital or blood-bank inventory levels',
                'Replace hospitals, blood banks, or national health infrastructure',
                'Replace the National Blood Transfusion Service (NBTS) Sri Lanka',
                'Guarantee immediate donor availability or physical response'
              ].map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: 'var(--text-body)' }}>
                  <XCircle size={15} color="var(--status-critical)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ background: 'var(--status-success-bg)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
            <h3 style={{ color: 'var(--status-success)', fontSize: 'var(--text-base)', marginTop: 0, marginBottom: '10px' }}>
              LifeDrop DOES:
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.875rem', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                'Provide district-aware blood request publishing and discovery',
                'Mask donor phone numbers to preserve voluntary privacy',
                'Enable authenticated contact authorization between requesters and donors',
                'Provide indicative platform-rule eligibility estimations (4-month rule)',
                'Complement national healthcare infrastructure through community coordination'
              ].map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: 'var(--text-body)' }}>
                  <CheckCircle2 size={15} color="var(--status-success)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        className="privacy-card"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.75rem',
          marginBottom: '1.5rem'
        }}
      >
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 'var(--text-xl)', margin: '0 0 0.75rem' }}>
          <HeartHandshake size={20} color="var(--color-primary)" aria-hidden="true" /> Clinical Determination Responsibility
        </h2>
        <p style={{ color: 'var(--text-body)', lineHeight: 1.65, maxWidth: '54ch' }}>
          Final donor suitability, blood donor medical eligibility, hemoglobin screening, infectious disease testing, and all transfusion decisions must strictly be determined by qualified medical officers and authorized blood-bank personnel at official Sri Lankan health institutions.
        </p>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0, maxWidth: '54ch' }}>
          Indicative eligibility status displayed on LifeDrop (e.g. 4-month donation interval) is a platform calculation only and does not constitute medical clearance.
        </p>
      </div>

      <div
        className="privacy-card"
        style={{
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.75rem'
        }}
      >
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 'var(--text-xl)', margin: '0 0 0.75rem' }}>
          <Building2 size={20} color="var(--text-heading)" aria-hidden="true" /> Official Blood Donation Resources
        </h2>
        <p style={{ color: 'var(--text-body)', lineHeight: 1.65, maxWidth: '65ch' }}>
          Looking for official Sri Lankan blood transfusion services, central blood bank contacts, or mobile donation campaigns?
        </p>
        <div className="flex-center gap-2" style={{ justifyContent: 'flex-start', flexWrap: 'wrap', marginTop: '16px' }}>
          <a
            href="http://www.nbts.health.gov.lk/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <Button variant="outline" size="md">
              <Building2 size={16} /> Official NBTS Website <ExternalLink size={14} />
            </Button>
          </a>
          <a
            href="http://www.nbts.health.gov.lk/index.php/blood-banks"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <Button variant="secondary" size="md">
              <HeartHandshake size={16} /> Find a Regional Blood Bank <ExternalLink size={14} />
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
