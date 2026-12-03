import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  AlertTriangle,
  CheckCircle2,
  Search,
  Activity,
  BarChart2,
  FilePlus,
  Filter,
  Users,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api, SRI_LANKAN_DISTRICTS } from '../../app/api';
import DashboardShell from '../../components/DashboardShell';
import KpiCard from '../../components/KpiCard';
import BloodGroupSelector from '../../components/BloodGroupSelector';
import SelectField from '../../components/SelectField';
import DonorCard from '../../components/DonorCard';
import RequestCard from '../../components/RequestCard';
import LoadingState from '../../components/LoadingState';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';

export default function HospitalDashboard() {
  const { userProfile } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [hospitalRequests, setHospitalRequests] = useState([]);
  const [filterStatus, setFilterStatus] = useState('Active');

  // Donor discovery tab state
  const [discoveryBloodType, setDiscoveryBloodType] = useState('O+');
  const [discoveryDistrict, setDiscoveryDistrict] = useState('Colombo');
  const [discoveredDonors, setDiscoveredDonors] = useState([]);
  const [loadingDonors, setLoadingDonors] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHospitalData();
  }, [filterStatus]);

  const loadHospitalData = async () => {
    setLoading(true);
    try {
      const [analyticsRes, reqRes] = await Promise.allSettled([
        api.getHospitalAnalytics(),
        api.getActiveRequests(filterStatus)
      ]);

      if (analyticsRes.status === 'fulfilled' && analyticsRes.value?.success) {
        setAnalytics(analyticsRes.value.data);
      }
      if (reqRes.status === 'fulfilled' && reqRes.value?.success) {
        setHospitalRequests(reqRes.value.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchDonors = async (bt = discoveryBloodType, dist = discoveryDistrict) => {
    setLoadingDonors(true);
    try {
      const res = await api.getPotentialMatches(bt, dist);
      if (res.success) {
        setDiscoveredDonors(res.data || []);
      }
    } catch {
      setDiscoveredDonors([]);
    } finally {
      setLoadingDonors(false);
    }
  };

  const kpis = analytics?.kpis || {};
  const byBloodGroup = analytics?.byBloodGroup || [];

  const tabs = [
    { id: 'overview', label: 'Overview KPIs', icon: LayoutDashboard },
    { id: 'requests', label: `Requests (${kpis.activeCount || 0})`, icon: FilePlus },
    { id: 'discovery', label: 'Donor Discovery', icon: Search },
    { id: 'distributions', label: 'Clinical Distributions', icon: BarChart2 }
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'discovery') {
      handleSearchDonors();
    }
  };

  if (loading) {
    return (
      <DashboardShell
        title="Hospital Operations Hub"
        subtitle="Loading clinical dashboard..."
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      >
        <LoadingState message="Loading Hospital Staff Dashboard..." />
      </DashboardShell>
    );
  }

  return (
    <DashboardShell
      title="Hospital Operations Hub"
      subtitle={`${userProfile?.hospitalName ? `${userProfile.hospitalName} · ` : ''}Clinical Request Coordination & Donor Discovery`}
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={handleTabChange}
    >
      {/* Top Action Strip */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          padding: '1.15rem 1.5rem',
          background: '#ffffff',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: '1.5rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Building2 size={22} color="var(--status-success)" />
          <div>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--text-heading)' }}>
              {userProfile?.hospitalName || 'Hospital Blood Bank Coordination'}
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
              Signed in as {userProfile?.name || 'Hospital Staff'}
            </div>
          </div>
        </div>

        <Link to="/request-blood">
          <Button variant="primary" size="sm">
            <FilePlus size={15} /> Post Urgent Hospital Request
          </Button>
        </Link>
      </div>

      {/* Tab 1: Overview KPIs */}
      {activeTab === 'overview' && (
        <div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem'
            }}
          >
            <KpiCard
              title="Active Requests"
              value={kpis.activeCount || 0}
              icon={Activity}
              variant="info"
              subtitle="Open hospital & patient needs"
            />
            <KpiCard
              title="Critical Requests"
              value={kpis.criticalCount || 0}
              icon={AlertTriangle}
              variant="danger"
              subtitle="Immediate clinical priority"
            />
            <KpiCard
              title="Fulfilled Requests"
              value={kpis.fulfilledCount || 0}
              icon={CheckCircle2}
              variant="success"
              subtitle="Completed coordinations"
            />
            <KpiCard
              title="Potential Donors"
              value={kpis.potentialDonorsFound || 0}
              icon={Users}
              variant="primary"
              subtitle="Registered community matches"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={19} color="var(--status-success)" /> Active Hospital & Patient Requests
            </h3>
            <Button variant="ghost" size="sm" onClick={() => setActiveTab('requests')}>
              Manage All Requests →
            </Button>
          </div>

          {hospitalRequests.length === 0 ? (
            <EmptyState
              title="No Active Requests"
              message="There are currently no active blood requests in the system."
              actionText="Post Hospital Request"
              onAction={() => {}}
            />
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
              {hospitalRequests.slice(0, 6).map((req) => (
                <RequestCard key={req._id} request={req} onStatusChange={loadHospitalData} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Request Management */}
      {activeTab === 'requests' && (
        <div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <Filter size={16} color="var(--text-muted)" />
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-heading)' }}>
              Filter Status:
            </span>
            {['Active', 'Fulfilled', 'Cancelled', 'All'].map((st) => {
              const isSelected = filterStatus === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFilterStatus(st)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    border: isSelected ? '1px solid var(--color-primary)' : '1px solid var(--border-color)',
                    background: isSelected ? 'var(--color-primary)' : '#ffffff',
                    color: isSelected ? '#ffffff' : 'var(--text-body)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {st}
                </button>
              );
            })}
          </div>

          {hospitalRequests.length === 0 ? (
            <EmptyState
              title={`No ${filterStatus} Requests`}
              message={`No blood requests currently have status "${filterStatus}".`}
              actionText="Show Active Requests"
              onAction={() => setFilterStatus('Active')}
            />
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
              {hospitalRequests.map((req) => (
                <RequestCard key={req._id} request={req} onStatusChange={loadHospitalData} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Instant Donor Discovery */}
      {activeTab === 'discovery' && (
        <div
          style={{
            background: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            border: '1px solid var(--border-color)'
          }}
        >
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, margin: '0 0 0.25rem' }}>
            Instant Donor Discovery
          </h3>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', margin: '0 0 1.25rem' }}>
            Locate potentially compatible registered donors by blood group and district. Final medical screening is conducted by hospital officers.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <span style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
              Blood Group
            </span>
            <BloodGroupSelector
              value={discoveryBloodType}
              onChange={(group) => {
                setDiscoveryBloodType(group);
                handleSearchDonors(group, discoveryDistrict);
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'end', marginBottom: '1.5rem' }}>
            <SelectField
              label="District"
              name="discoveryDistrict"
              value={discoveryDistrict}
              onChange={(e) => setDiscoveryDistrict(e.target.value)}
              options={SRI_LANKAN_DISTRICTS}
              placeholder={null}
            />
            <Button
              variant="primary"
              onClick={() => handleSearchDonors(discoveryBloodType, discoveryDistrict)}
              loading={loadingDonors}
            >
              <Search size={16} /> Search Donors
            </Button>
          </div>

          {loadingDonors ? (
            <LoadingState message="Searching registered donors..." />
          ) : (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, marginBottom: '0.85rem', color: 'var(--text-heading)' }}>
                Matching Donors in {discoveryDistrict} ({discoveryBloodType}) — {discoveredDonors.length} found
              </h4>

              {discoveredDonors.length === 0 ? (
                <EmptyState
                  title="No Matching Donors Found"
                  message={`No registered donors currently match ${discoveryBloodType} in ${discoveryDistrict}.`}
                />
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1rem' }}>
                  {discoveredDonors.map((d) => (
                    <DonorCard key={d._id} donor={d} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Clinical Distributions */}
      {activeTab === 'distributions' && (
        <div
          style={{
            background: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            border: '1px solid var(--border-color)'
          }}
        >
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, margin: '0 0 0.25rem' }}>
            Blood Group Demand & Supply Distribution
          </h3>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', margin: '0 0 1.25rem' }}>
            Live operational breakdown of active requests and registered donors across blood groups.
          </p>

          {byBloodGroup.length === 0 ? (
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', padding: '1rem 0' }}>
              Distribution metrics are synchronized with active platform requests ({kpis.activeCount || 0} active, {kpis.urgentCount || 0} urgent, {kpis.criticalCount || 0} critical).
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="enterprise-table">
                <thead>
                  <tr>
                    <th>Blood Group</th>
                    <th>Active Requests</th>
                    <th>Registered Donors</th>
                  </tr>
                </thead>
                <tbody>
                  {byBloodGroup.map((row) => (
                    <tr key={row.bloodType || row._id}>
                      <td><strong>{row.bloodType || row._id}</strong></td>
                      <td>{row.requests ?? row.count ?? 0}</td>
                      <td>{row.donors ?? 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </DashboardShell>
  );
}
