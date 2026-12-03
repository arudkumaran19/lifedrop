import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Info } from 'lucide-react';
import './CriticalDistricts.css';

const REGIONAL_COLLECTION_DATA = [
  {
    name: 'Jaffna',
    unitsCollected2023: 14013,
    description: 'Collected 14,013 units in 2023. Regional participation gaps persist during seasonal periods.',
    urgencyLevel: 'high',
    neededBloodTypes: ['O-', 'A+', 'B-', 'AB-']
  },
  {
    name: 'Kilinochchi',
    unitsCollected2023: 1332,
    description: 'Collected 1,332 units in 2023. Relies heavily on external district support and community coordination.',
    urgencyLevel: 'high',
    neededBloodTypes: ['A+', 'O+', 'O-', 'B+']
  }
];

export default function CriticalDistricts() {
  return (
    <div className="critical-districts-section">
      <div className="freshness-banner" style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '0.75rem 1rem', borderRadius: '8px', marginBottom: '1.25rem', fontSize: '0.85rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Info size={16} style={{ color: '#0284c7', flexShrink: 0 }} />
        <div>
          <strong>2023 Collection Figures:</strong> These are historical regional collection figures and are not live blood-stock levels. LifeDrop connects voluntary donors with urgent requests rather than replacing blood-bank inventory.
        </div>
      </div>

      <div className="critical-districts-grid">
        {REGIONAL_COLLECTION_DATA.map((district) => (
          <div key={district.name} className="critical-district-card">
            <div className="card-top flex-between">
              <div className="district-header flex-center gap-1">
                <MapPin size={18} className="pin-icon" style={{ color: 'var(--color-primary, #e63946)' }} />
                <h3 style={{ margin: 0 }}>{district.name} District</h3>
              </div>
              <span className="badge badge-warning">
                Critical Need District
              </span>
            </div>

            <p className="district-description" style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: '#475569' }}>
              {district.description}
            </p>

            <div className="district-metrics-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', margin: '1rem 0' }}>
              <div className="metric-box" style={{ background: '#f1f5f9', padding: '0.75rem', borderRadius: '6px' }}>
                <span className="metric-label" style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>2023 Units Collected</span>
                <span className="metric-val" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary, #e63946)' }}>
                  {district.unitsCollected2023.toLocaleString()} units
                </span>
              </div>
              <div className="metric-box" style={{ background: '#f1f5f9', padding: '0.75rem', borderRadius: '6px' }}>
                <span className="metric-label" style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>Source Benchmark</span>
                <span className="metric-val" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>
                  2023 Historical
                </span>
              </div>
            </div>

            <div className="needed-types-section" style={{ marginBottom: '1rem' }}>
              <span className="needed-label" style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.35rem' }}>
                Frequent Regional Demand Groups:
              </span>
              <div className="types-pills" style={{ display: 'flex', gap: '0.35rem' }}>
                {district.neededBloodTypes.map((type) => (
                  <span key={type} className="badge badge-blood" style={{ background: '#fee2e2', color: '#991b1b', fontWeight: 700, padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>
                    {type}
                  </span>
                ))}
              </div>
            </div>

            <div className="card-actions flex-between" style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.75rem' }}>
              <Link to={`/browse-donors?district=${district.name}`} className="action-link text-muted" style={{ fontSize: '0.8125rem' }}>
                Browse {district.name} Donors
              </Link>
              <Link to="/register-donor" className="action-btn-link flex-center gap-1" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-primary, #e63946)' }}>
                Register as Donor <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
