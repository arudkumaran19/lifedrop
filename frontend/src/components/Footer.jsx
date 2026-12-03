import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="platform-footer">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Brand Info Column */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <BrandLogo size={30} variant="dark" />
            </Link>
            <p className="footer-tagline">
              "Connecting Every Drop to Someone in Need."
            </p>
            <p className="footer-bio">
              Sri Lanka voluntary blood donor-request discovery and coordination platform bridging regional supply disparities and connecting patient requests with registered voluntary donors.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="footer-col">
            <h4 className="footer-heading">Platform Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home Overview</Link></li>
              <li><Link to="/browse-donors">Browse Voluntary Donors</Link></li>
              <li><Link to="/active-requests">Active Blood Requests</Link></li>
              <li><Link to="/request-blood">Request Blood</Link></li>
              <li><Link to="/register-donor">Become a Donor</Link></li>
              <li><Link to="/login">Sign In / Dashboard</Link></li>
            </ul>
          </div>

          {/* Legal & Medical Transparency */}
          <div className="footer-col">
            <h4 className="footer-heading">Transparency &amp; Trust</h4>
            <ul className="footer-links">
              <li><Link to="/medical-disclaimer">Medical Disclaimer</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><a href="https://nbts.health.gov.lk" target="_blank" rel="noopener noreferrer">NBTS Sri Lanka (External)</a></li>
              <li><Link to="/active-requests">District Triage Feed</Link></li>
            </ul>
          </div>

          {/* Compliance & Healthcare Notice */}
          <div className="footer-col">
            <h4 className="footer-heading">Medical Disclaimer</h4>
            <div className="disclaimer-text flex-center gap-1" style={{ alignItems: 'flex-start' }}>
              <ShieldCheck size={28} className="shield-icon" style={{ flexShrink: 0, color: 'var(--color-primary, #C8102E)' }} />
              <span>
                LifeDrop helps coordinate voluntary blood connections. Indicative eligibility calculations are platform estimates and not medical clearance. All blood testing, donation procedures, and transfusions are conducted exclusively by qualified medical personnel at certified hospital and NBTS facilities.
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom flex-between">
          <p className="copyright-text">
            © 2026 LifeDrop. All rights reserved.
          </p>
          <div className="footer-heart flex-center gap-1">
            Voluntary Healthcare Coordination across Sri Lanka&apos;s 25 Districts <Heart size={14} fill="var(--color-primary, #C8102E)" color="var(--color-primary, #C8102E)" aria-hidden="true" />
          </div>
        </div>
      </div>
    </footer>
  );
}
