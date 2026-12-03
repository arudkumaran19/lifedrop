import React from 'react';
import { Link } from 'react-router-dom';
import {
  UserPlus,
  FilePlus,
  Search,
  ShieldCheck,
  ArrowRight,
  Activity,
  Info,
  ClipboardPlus,
  Phone,
  Hospital,
  Droplets,
  Heart,
  MapPin,
  BarChart3,
  Users,
  Calendar,
  Share2,
  Lock
} from 'lucide-react';
import Button from '../components/Button';
import CriticalDistricts from '../components/CriticalDistricts';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section className="home-hero-section">
        <div className="container hero-grid">
          {/* Left Column: Copy & CTAs */}
          <div className="hero-left">
            <h1 className="hero-title">
              Every Drop Can Connect to <br />
              <span className="highlight-text">Someone in Need.</span>
            </h1>

            <p className="hero-description">
              LifeDrop bridges regional access disparities across Sri Lanka&apos;s 100% voluntary donor network, helping patients and hospitals discover relevant donors across all 25 districts.
            </p>

            {/* Primary Action Buttons */}
            <div className="hero-actions">
              <Link to="/register-donor">
                <Button variant="primary" size="lg">
                  <UserPlus size={18} /> Register as a Donor
                </Button>
              </Link>
              <Link to="/request-blood">
                <Button variant="secondary" size="lg">
                  <FilePlus size={18} /> Request Blood
                </Button>
              </Link>
              <Link to="/browse-donors" className="hero-browse-link">
                Browse registered donors <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            {/* Quick Trust Micro Indicators */}
            <div className="hero-trust-strip">
              <div className="trust-indicator-item">
                <ShieldCheck size={16} className="text-success" aria-hidden="true" />
                <span>NBTS Complementary Protocol</span>
              </div>
              <div className="trust-indicator-item">
                <MapPin size={16} className="text-primary" aria-hidden="true" />
                <span>25-District Discovery</span>
              </div>
              <div className="trust-indicator-item">
                <Lock size={16} className="text-muted" aria-hidden="true" />
                <span>Privacy-Masked Contact</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Dashboard Card / Hero Asset */}
          <div className="hero-right">
            <div className="hero-visual-card">
              {/* Card Header */}
              <div className="visual-card-header">
                <div className="visual-card-title">
                  <span className="status-dot-static" aria-hidden="true"></span>
                  <span className="visual-card-title-text">National Coordination Context</span>
                </div>
                <span className="visual-card-badge">2023 NBTS Baseline</span>
              </div>

              {/* Context Image with Gradient Overlay */}
              <div className="visual-image-container">
                <img
                  src="/images/hero-blood-bank.png"
                  alt="Modern Sri Lankan hospital blood bank laboratory setting"
                  className="visual-image"
                />
                <div className="visual-image-overlay">
                  <div className="visual-image-caption">
                    <p className="caption-title">National Blood Transfusion Service Grid</p>
                    <p className="caption-subtitle">Direct hospital dispatch & voluntary bridge</p>
                  </div>
                </div>
              </div>

              {/* Micro Metrics Grid */}
              <div className="visual-metrics-grid">
                <div className="visual-metric-box">
                  <span className="visual-metric-label">National Vol. Units ('23)</span>
                  <span className="visual-metric-value text-primary">466,061</span>
                  <span className="visual-metric-note text-success">Surplus at Paper Level</span>
                </div>
                <div className="visual-metric-box">
                  <span className="visual-metric-label">Avg Participation Rate</span>
                  <span className="visual-metric-value text-heading">1.5%</span>
                  <span className="visual-metric-note text-warning">WHO Target: 2.0%</span>
                </div>
              </div>

              {/* Active Request Snippet */}
              <div className="urgent-dispatch-card">
                <div className="urgent-dispatch-left">
                  <div className="blood-badge">B-</div>
                  <div>
                    <p className="dispatch-hospital">Teaching Hospital Jaffna</p>
                    <p className="dispatch-detail">Awaiting 2 platelet units</p>
                  </div>
                </div>
                <span className="dispatch-tag">Urgent Request</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NATIONAL HEALTH REALITIES SECTION */}
      <section className="realities-section section">
        <div className="container">
          <div className="section-header-box">
            <h2 className="section-main-heading">
              The Problem Isn&apos;t Just Supply. It&apos;s Access.
            </h2>
            <div className="section-note-callout">
              <Info size={16} className="text-primary" aria-hidden="true" />
              <span>Note: This is a regional access disparity, not a national supply crisis.</span>
            </div>
          </div>

          <div className="realities-grid">
            {/* Left: Factual Framing Block */}
            <div className="realities-framing-card">
              <div className="framing-text-content">
                <p className="framing-lead">
                  Sri Lanka's overall blood supply is adequate on paper, with 466,061 units collected in 2023 compared with approximately 450,000 units of demand, and the country operating a 100% voluntary blood donation system since 2014.
                </p>
                <p>
                  However, overall national supply does not mean every region has equal access to donors. Severe regional and seasonal gaps persist. For example, the Jaffna cluster collected 14,013 units in 2023, while Kilinochchi collected only 1,332. National donation participation is around 1.5%, compared with the WHO-recommended 2%, and donations can dip sharply during festive and agricultural harvesting seasons.
                </p>
                <div className="framing-highlight-quote">
                  "The people most affected are patients and families in low-donation districts who currently rely on scattered WhatsApp and Facebook posts to find donors urgently."
                </div>
              </div>
              <div className="framing-footer">
                <span>Data Reference: NBTS Sri Lanka Annual Statistic Bulletin</span>
                <span className="data-mono">Verified Baseline 2023–2024</span>
              </div>
            </div>

            {/* Right: Metric Breakdown & Social Channel Contrast */}
            <div className="realities-metrics-column">
              {/* Participation Gap Card */}
              <div className="participation-card">
                <div className="participation-header">
                  <h3>National Participation Gap</h3>
                  <span className="text-muted">WHO vs. Sri Lanka</span>
                </div>

                <div className="progress-group">
                  <div>
                    <div className="progress-labels">
                      <span className="label-bold">Sri Lanka Actual (2023)</span>
                      <span className="label-val text-primary">1.5%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill fill-primary" style={{ width: '75%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="progress-labels">
                      <span className="label-bold">WHO Recommended Target</span>
                      <span className="label-val text-success">2.0%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill fill-success" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="seasonal-alert-box">
                  <Calendar size={18} className="text-muted shrink-0" />
                  <span>Seasonal depletion spikes occur heavily during festive holidays and regional agricultural harvesting periods.</span>
                </div>
              </div>

              {/* Fragmented Channels Comparison */}
              <div className="fragmented-channels-card">
                <div className="channels-card-header">
                  <Share2 size={20} className="text-primary" aria-hidden="true" />
                  <h3>Fragmented Social Channels vs. LifeDrop</h3>
                </div>
                <p className="channels-card-desc">
                  Families often spend crucial hours circulating non-indexed blood appeal screenshots across social messaging groups.
                </p>
                <div className="channels-comparison-grid">
                  <div className="comparison-box box-social">
                    <span className="box-title">Social Media Posts</span>
                    <span className="box-sub">Unindexed • Duplicate Calls</span>
                  </div>
                  <div className="comparison-box box-lifedrop">
                    <span className="box-title">LifeDrop Bridge</span>
                    <span className="box-sub">District-Indexed • Filtered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REGIONAL IMBALANCE BREAKDOWN ("CRITICAL NEED DISTRICTS") */}
      <section className="regional-breakdown-section section">
        <div className="container">
          <div className="breakdown-header-row">
            <div>
              <h2 className="section-main-heading">Critical Need Districts</h2>
              <div className="context-disclaimer-pill">
                <Info size={14} aria-hidden="true" />
                <span>Contextual Statistics — Historical 2023 NBTS data, not live donor availability</span>
              </div>
            </div>
            <Link to="/browse-donors">
              <Button variant="primary" size="md">
                <Search size={16} /> Browse Donors by District
              </Button>
            </Link>
          </div>

          {/* Comparative Stat Cards */}
          <div className="comparative-cards-grid">
            {/* Jaffna Card */}
            <div className="comparative-stat-card">
              <div className="card-cluster-badge">
                <span className="cluster-name">Northern Cluster Central</span>
                <span className="cluster-province">Province: Northern</span>
              </div>
              <h3 className="cluster-district-title">Jaffna</h3>
              <div className="cluster-metric-row">
                <span className="cluster-metric-val">14,013</span>
                <span className="cluster-metric-unit">units collected</span>
              </div>
              <p className="cluster-desc">
                Source: 2023 Annual NBTS Cluster Report. Covers major tertiary facilities including Jaffna Teaching Hospital with higher regional donor density.
              </p>
              <div className="cluster-progress-box">
                <div className="progress-labels">
                  <span className="text-muted">Regional Coverage Index</span>
                  <span className="text-success font-bold">Adequate Regional Hub</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill fill-success" style={{ width: '88%' }}></div>
                </div>
              </div>
            </div>

            {/* Kilinochchi Card */}
            <div className="comparative-stat-card card-vulnerable">
              <div className="card-cluster-badge badge-danger">
                <span className="cluster-name text-danger">Vulnerable Peripheral Cluster</span>
                <span className="cluster-province">Province: Northern</span>
              </div>
              <h3 className="cluster-district-title">Kilinochchi</h3>
              <div className="cluster-metric-row">
                <span className="cluster-metric-val text-primary">1,332</span>
                <span className="cluster-metric-unit">units collected</span>
              </div>
              <p className="cluster-desc">
                Source: 2023 Annual NBTS Cluster Report. Demonstrates significant local donor shortages during trauma surges, necessitating inter-district coordination.
              </p>
              <div className="cluster-progress-box box-deficit">
                <div className="progress-labels">
                  <span className="text-danger font-medium">Local Donor Availability Ratio</span>
                  <span className="text-danger font-bold">Surge Deficit (~10× Disparity)</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill fill-danger" style={{ width: '16%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* District Explanatory Callout */}
          <div className="district-callout-card">
            <Info size={20} className="text-primary shrink-0" aria-hidden="true" />
            <p>
              These figures illustrate regional differences in blood donation participation. LifeDrop uses district-level discovery to make relevant donor and request information easier to locate when time is critical.
            </p>
          </div>

          {/* Interactive Critical Districts Explorer Component */}
          <div className="critical-districts-embed-wrapper">
            <CriticalDistricts />
          </div>
        </div>
      </section>

      {/* 4. FIELD OPERATIONS & COLD CHAIN PHOTO SHOWCASE */}
      <section className="photo-showcase-section section">
        <div className="container">
          <div className="section-header-box text-center">
            <h2 className="section-main-heading">Field Operations &amp; Safe Blood Transit</h2>
            <p className="section-subtitle">
              Understanding the clinical workflows and human volunteer networks that support blood banking across Sri Lanka.
            </p>
          </div>

          <div className="photo-showcase-grid">
            {/* Photo 1: Mobile Drive */}
            <div className="photo-card">
              <img
                src="/images/mobile-donation-drive.png"
                alt="Voluntary mobile blood donation drive in Sri Lanka"
                className="photo-img"
              />
              <div className="photo-overlay">
                <div className="photo-caption">
                  <span className="photo-tag tag-field">Field Operations</span>
                  <h3 className="photo-title">Mobile Blood Donation Drives</h3>
                  <p className="photo-desc">Community collection drives organized across workplaces, religious sites, and universities.</p>
                </div>
              </div>
            </div>

            {/* Photo 2: Cold-Chain Protocol */}
            <div className="photo-card">
              <img
                src="/images/cold-chain-dispatch.png"
                alt="Medical professional inspecting cold-chain insulated blood carrier containers"
                className="photo-img"
              />
              <div className="photo-overlay">
                <div className="photo-caption">
                  <span className="photo-tag tag-coldchain">Cold-Chain Protocol</span>
                  <h3 className="photo-title">Inter-District Transit Security</h3>
                  <p className="photo-desc">Ensuring strict temperature control during blood transport between regional hub facilities.</p>
                </div>
              </div>
            </div>

            {/* Photo 3: District Health Connectors */}
            <div className="photo-card photo-card-network">
              <div className="network-visual-content" style={{ paddingBottom: '6.25rem' }}>
                <div className="network-svg-wrapper">
                  <svg width="100%" height="130" viewBox="0 0 300 135" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <line x1="60" y1="68" x2="150" y2="68" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeDasharray="4 4" />
                    <line x1="150" y1="68" x2="240" y2="68" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeDasharray="4 4" />
                    <line x1="150" y1="24" x2="150" y2="108" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeDasharray="4 4" />
                    <circle cx="60" cy="68" r="21" fill="#0284c7" />
                    <text x="60" y="72" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">Jaffna</text>
                    <circle cx="150" cy="68" r="26" fill="#c8102e" />
                    <text x="150" y="72" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">LifeDrop</text>
                    <circle cx="240" cy="68" r="21" fill="#047857" />
                    <text x="240" y="72" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">Colombo</text>
                    <circle cx="150" cy="22" r="17" fill="#d97706" />
                    <text x="150" y="26" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="700">Kandy</text>
                    <circle cx="150" cy="112" r="17" fill="#0d9488" />
                    <text x="150" y="116" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="700">Galle</text>
                  </svg>
                </div>
              </div>
              <div className="photo-overlay">
                <div className="photo-caption">
                  <span className="photo-tag tag-network">Islandwide Network</span>
                  <h3 className="photo-title">25 District Health Connectors</h3>
                  <p className="photo-desc">Bridging regional communication gaps to link voluntary donors with patient requests nationwide.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW LIFEDROP WORKS (4-STEP WORKFLOW) */}
      <section className="workflow-section section">
        <div className="container">
          <div className="section-header-box text-center">
            <h2 className="section-main-heading">How LifeDrop Works</h2>
            <p className="section-subtitle">
              A structured, human-centered workflow to coordinate voluntary blood requests responsibly.
            </p>
          </div>

          <div className="workflow-steps-grid">
            <div className="workflow-step-card">
              <div className="step-title-row">
                <ClipboardPlus size={20} className="step-inline-icon icon-crimson-text" aria-hidden="true" />
                <h3>Create a Request</h3>
              </div>
              <p>
                Patients, families, or hospital staff publish blood requests with district, urgency level, and units needed.
              </p>
            </div>

            <div className="workflow-step-card">
              <div className="step-title-row">
                <Search size={20} className="step-inline-icon icon-blue-text" aria-hidden="true" />
                <h3>Discover Potential Donors</h3>
              </div>
              <p>
                Search registered voluntary donors matching blood type and district with indicative 4-month rule status.
              </p>
            </div>

            <div className="workflow-step-card">
              <div className="step-title-row">
                <Phone size={20} className="step-inline-icon icon-amber-text" aria-hidden="true" />
                <h3>Authorized Contact</h3>
              </div>
              <p>
                Authenticated requesters access protected donor contact details to coordinate voluntary donation.
              </p>
            </div>

            <div className="workflow-step-card">
              <div className="step-title-row">
                <Hospital size={20} className="step-inline-icon icon-green-text" aria-hidden="true" />
                <h3>Hospital Screening</h3>
              </div>
              <p>
                Donors complete official donation &amp; health screening at certified blood banks and hospital transfusion units.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION BANNER */}
      <section className="cta-banner-section section">
        <div className="container">
          <div className="cta-banner-card">
            <div className="cta-text-side">
              <h2 className="cta-title">Every Drop Can Connect to Someone in Need</h2>
              <p className="cta-subtitle">
                Join Sri Lanka's voluntary blood donor network today and help bridge regional supply gaps.
              </p>
            </div>
            <div className="cta-buttons-side">
              <Link to="/register-donor">
                <Button variant="secondary" size="lg">
                  <UserPlus size={18} /> Become a Donor
                </Button>
              </Link>
              <Link to="/request-blood">
                <Button variant="primary" size="lg">
                  <FilePlus size={18} /> Request Blood
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TRANSPARENCY & NBTS MEDICAL DISCLAIMER */}
      <section className="disclaimer-footer-bar">
        <div className="container">
          <div className="disclaimer-content-box">
            <ShieldCheck size={20} className="text-primary shrink-0" />
            <p>
              <strong>Important Notice:</strong> LifeDrop is an independent voluntary coordination platform designed to complement Sri Lanka's National Blood Transfusion Service (NBTS). LifeDrop does not operate a blood bank, does not store blood, and does not conduct medical screening. All blood donation and transfusion procedures are managed exclusively by qualified medical personnel at certified hospital and NBTS facilities.{' '}
              <Link to="/medical-disclaimer" className="disclaimer-link">
                Read Full Medical Disclaimer →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
