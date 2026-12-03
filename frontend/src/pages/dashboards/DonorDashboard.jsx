import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  UserCheck,
  Calendar,
  MapPin,
  Phone,
  Droplet,
  Edit3,
  Activity,
  Info,
  FilePlus,
  HeartHandshake,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../app/api';
import DashboardShell from '../../components/DashboardShell';
import KpiCard from '../../components/KpiCard';
import EligibilityBadge from '../../components/EligibilityBadge';
import RequestCard from '../../components/RequestCard';
import LoadingState from '../../components/LoadingState';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';

const computeEligibilitySummary = (lastDonationDate) => {
  if (!lastDonationDate) {
    return { eligible: true, label: 'Unrecorded', subtitle: 'First-time or unrecorded date' };
  }
  const d = new Date(lastDonationDate);
  if (isNaN(d.getTime())) {
    return { eligible: true, label: 'Indicatively Eligible', subtitle: '4-month interval check' };
  }
  const now = new Date();
  const months = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
  if (months >= 4) {
    return {
      eligible: true,
      label: 'Eligible',
      subtitle: `${months} months since last donation`
    };
  }
  const remaining = 4 - months;
  return {
    eligible: false,
    label: 'Ineligible',
    subtitle: `Wait ~${remaining} more month${remaining !== 1 ? 's' : ''}`
  };
};

export default function DonorDashboard() {
  const navigate = useNavigate();
  const { userProfile } = useAuth();
  const [donorProfile, setDonorProfile] = useState(null);
  const [relevantRequests, setRelevantRequests] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [profileRes, reqRes, ownReqRes] = await Promise.allSettled([
        api.getOwnDonorProfile(),
        api.getActiveRequests('Active'),
        api.getOwnRequests()
      ]);

      if (profileRes.status === 'fulfilled' && profileRes.value?.success) {
        setDonorProfile(profileRes.value.data);
      }
      if (reqRes.status === 'fulfilled' && reqRes.value?.success) {
        setRelevantRequests(reqRes.value.data || []);
      }
      if (ownReqRes.status === 'fulfilled' && ownReqRes.value?.success) {
        setMyRequests(ownReqRes.value.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardShell title="Donor Dashboard" subtitle="Loading your donor overview...">
        <LoadingState message="Loading Donor Dashboard..." />
      </DashboardShell>
    );
  }

  const matchingRequests = relevantRequests.filter((r) =>
    donorProfile
      ? r.bloodType === donorProfile.bloodType || r.district === donorProfile.district
      : true
  );

  const elig = computeEligibilitySummary(donorProfile?.lastDonationDate);
  const formattedLastDonation = donorProfile?.lastDonationDate
    ? new Date(donorProfile.lastDonationDate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    : 'Not recorded';

  return (
    <DashboardShell
      title={`Welcome back, ${userProfile?.name || 'Donor'}`}
      subtitle="Donor Portal · Track indicative donation eligibility, respond to local requests, or request blood when needed."
    >
      {/* Quick Actions Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          padding: '1.25rem 1.5rem',
          background: '#ffffff',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: '1.5rem'
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--text-heading)' }}>
            Quick Coordination Actions
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: '2px' }}>
            As a registered donor, you can also request blood for family or patients without changing your role.
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/request-blood">
            <Button variant="primary" size="sm">
              <FilePlus size={15} /> Request Blood
            </Button>
          </Link>
          <Link to="/register-donor">
            <Button variant="outline" size="sm">
              <Edit3 size={15} /> {donorProfile ? 'Update Donor Profile' : 'Complete Donor Profile'}
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem'
        }}
      >
        <KpiCard
          title="My Blood Group"
          value={donorProfile?.bloodType || 'Not Set'}
          icon={Droplet}
          variant="primary"
          subtitle={donorProfile?.district ? `District: ${donorProfile.district}` : 'Complete profile to match'}
        />
        <KpiCard
          title="Indicative Eligibility"
          value={elig.label}
          icon={elig.eligible ? CheckCircle2 : Clock}
          variant={elig.eligible ? 'success' : 'warning'}
          subtitle={elig.subtitle}
        />
        <KpiCard
          title="Matching Active Requests"
          value={matchingRequests.length}
          icon={Activity}
          variant="danger"
          subtitle="Same blood group or district"
        />
        <KpiCard
          title="My Blood Requests"
          value={myRequests.length}
          icon={HeartHandshake}
          variant="info"
          subtitle="Requests you have posted"
        />
      </div>

      {/* Profile & Eligibility Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}
      >
        {/* Donor Profile Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-xs)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0, fontSize: 'var(--text-base)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <UserCheck size={18} color="var(--color-primary)" /> My Donor Profile
            </h3>
            <Link to="/register-donor">
              <Button variant="ghost" size="sm">
                <Edit3 size={13} /> Edit
              </Button>
            </Link>
          </div>

          {donorProfile ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: 'var(--text-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Droplet size={16} color="var(--color-primary)" />
                <span>
                  Blood Group: <strong style={{ color: 'var(--color-primary)' }}>{donorProfile.bloodType}</strong>
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} color="var(--text-muted)" />
                <span>District: <strong>{donorProfile.district}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="var(--text-muted)" />
                <span>Phone: <strong>{donorProfile.phone}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={16} color="var(--text-muted)" />
                <span>Last Donation: <strong>{formattedLastDonation}</strong></span>
              </div>
            </div>
          ) : (
            <div style={{ padding: '1rem 0', textAlign: 'center' }}>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                You haven&apos;t registered a donor profile yet.
              </p>
              <Link to="/register-donor">
                <Button variant="primary" size="sm">Register Donor Profile</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Indicative Eligibility Status Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-xs)'
          }}
        >
          <h3 style={{ margin: '0 0 1rem', fontSize: 'var(--text-base)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={18} color="var(--status-info)" /> Indicative Eligibility Status
          </h3>

          <EligibilityBadge lastDonationDate={donorProfile?.lastDonationDate} showDisclaimer={true} />

          <div
            style={{
              marginTop: '1rem',
              padding: '0.85rem',
              background: 'var(--status-info-bg)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--status-info-border)',
              fontSize: 'var(--text-xs)',
              color: '#075985',
              lineHeight: 1.5
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: '3px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Info size={13} /> Sri Lankan NBTS 4-Month Guideline
            </div>
            <div>
              The Sri Lankan National Blood Transfusion Service requires a minimum 4-month interval between voluntary whole-blood donations, alongside clinical screening by a medical officer.
            </div>
          </div>
        </div>
      </div>

      {/* Matching Active Requests Feed */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h3 style={{ margin: 0, fontSize: 'var(--text-lg)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} color="var(--color-primary)" />
            Relevant Active Requests ({matchingRequests.length})
          </h3>
          <Link to="/active-requests" style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-primary)' }}>
            View All Active Requests →
          </Link>
        </div>

        {matchingRequests.length === 0 ? (
          <EmptyState
            title="No Immediate Matching Requests"
            message="There are currently no active blood requests matching your blood group or district. You can still browse all active requests nationwide."
            actionText="Browse All Active Requests"
            onAction={() => navigate('/active-requests')}
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
            {matchingRequests.slice(0, 6).map((req) => (
              <RequestCard key={req._id} request={req} onStatusChange={loadData} />
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
