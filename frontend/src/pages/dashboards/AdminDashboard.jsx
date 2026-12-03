import React, { useState, useEffect, useMemo } from 'react';
import {
  Shield,
  Users,
  Activity,
  BarChart2,
  RefreshCw,
  FileText,
  LayoutDashboard,
  AlertTriangle,
  CheckCircle2,
  Droplet
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../app/api';
import DashboardShell from '../../components/DashboardShell';
import KpiCard from '../../components/KpiCard';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import LoadingState from '../../components/LoadingState';
import Button from '../../components/Button';

export default function AdminDashboard() {
  const { userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [analytics, setAnalytics] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [auditFilter, setAuditFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Confirmation modal for user role/status changes
  const [pendingChange, setPendingChange] = useState(null);
  // { type: 'role' | 'status', user, newValue }

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [analyticsRes, usersRes, auditRes] = await Promise.allSettled([
        api.getAdminAnalytics(),
        api.getAdminUsers(),
        api.getAuditLogs()
      ]);

      if (analyticsRes.status === 'fulfilled' && analyticsRes.value?.success) {
        setAnalytics(analyticsRes.value.data);
      }
      if (usersRes.status === 'fulfilled' && usersRes.value?.success) {
        setUsersList(usersRes.value.data || []);
      }
      if (auditRes.status === 'fulfilled' && auditRes.value?.success) {
        setAuditLogs(auditRes.value.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const confirmPendingChange = async () => {
    if (!pendingChange || actionLoading) return;
    const { type, user, newValue } = pendingChange;
    setActionLoading(true);
    try {
      if (type === 'role') {
        const res = await api.updateUserRole(user._id, newValue);
        if (res.success) {
          setUsersList((prev) =>
            prev.map((u) => (u._id === user._id ? { ...u, role: newValue } : u))
          );
          await loadAdminData();
        }
      } else if (type === 'status') {
        const res = await api.updateUserStatus(user._id, newValue);
        if (res.success) {
          setUsersList((prev) =>
            prev.map((u) => (u._id === user._id ? { ...u, status: newValue } : u))
          );
          await loadAdminData();
        }
      }
      setPendingChange(null);
    } catch (err) {
      alert(err.message || 'Update failed');
    } finally {
      setActionLoading(false);
    }
  };

  const kpis = analytics?.kpis || {};
  const coverageGap = analytics?.potentialDonorCoverageGap || [];
  const regionalContext = analytics?.regionalContext || {};

  const filteredAuditLogs = useMemo(() => {
    if (auditFilter === 'All') return auditLogs;
    return auditLogs.filter((l) => l.actorRole === auditFilter);
  }, [auditLogs, auditFilter]);

  const tabs = [
    { id: 'overview', label: 'Platform Overview', icon: LayoutDashboard },
    { id: 'users', label: `User Governance (${usersList.length})`, icon: Users },
    { id: 'coverage', label: 'Coverage Gap Matrix', icon: Activity },
    { id: 'audit', label: `Audit Trail (${auditLogs.length})`, icon: FileText }
  ];

  if (loading) {
    return (
      <DashboardShell
        title="Admin Governance Console"
        subtitle="Loading platform analytics..."
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      >
        <LoadingState message="Loading Admin Analytics Dashboard..." />
      </DashboardShell>
    );
  }

  return (
    <DashboardShell
      title="Platform Governance & Analytics"
      subtitle="System Monitoring · Account Lifecycle Management · Security Audit Trail"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* Top Refresh Strip */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          padding: '1rem 1.25rem',
          background: '#ffffff',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: '1.5rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <Shield size={20} color="#7e22ce" />
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-heading)' }}>
            Signed in as Administrator ({userProfile?.name})
          </span>
        </div>
        <Button variant="outline" size="sm" onClick={loadAdminData}>
          <RefreshCw size={14} /> Refresh Analytics
        </Button>
      </div>

      {/* TAB 1: Platform Overview */}
      {activeTab === 'overview' && (
        <div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '1rem',
              marginBottom: '1.75rem'
            }}
          >
            <KpiCard
              title="Total Users"
              value={kpis.totalUsers || 0}
              icon={Users}
              variant="default"
              subtitle="Registered accounts"
            />
            <KpiCard
              title="Registered Donors"
              value={kpis.totalDonors || 0}
              icon={Droplet}
              variant="primary"
              subtitle="Voluntary donor profiles"
            />
            <KpiCard
              title="Active Requests"
              value={kpis.activeCount || 0}
              icon={Activity}
              variant="info"
              subtitle="Open blood needs"
            />
            <KpiCard
              title="Critical Requests"
              value={kpis.criticalCount || 0}
              icon={AlertTriangle}
              variant="danger"
              subtitle="Immediate priority"
            />
            <KpiCard
              title="Fulfilled Requests"
              value={kpis.fulfilledCount || 0}
              icon={CheckCircle2}
              variant="success"
              subtitle="Completed requests"
            />
          </div>

          {/* Regional Need Context Card */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              padding: '1.5rem',
              border: '1px solid var(--border-color)',
              marginBottom: '1.75rem'
            }}
          >
            <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, margin: '0 0 0.35rem', color: 'var(--text-heading)' }}>
              Regional Need Context (2023 National Benchmark vs Live Platform)
            </h3>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', margin: '0 0 1rem' }}>
              {regionalContext.disclaimer || 'Historical 2023 NBTS collection figures provide national context and are separate from live platform counts.'}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Jaffna Cluster 2023 Collections
                </div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary)', marginTop: '4px' }}>
                  {regionalContext.jaffnaCollections2023?.toLocaleString() || '14,680'} units
                </div>
              </div>

              <div style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Kilinochchi 2023 Collections
                </div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary)', marginTop: '4px' }}>
                  {regionalContext.kilinochchiCollections2023?.toLocaleString() || '4,672'} units
                </div>
              </div>

              <div style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>
                  National 2023 Collections
                </div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-heading)', marginTop: '4px' }}>
                  {regionalContext.nationalTotalCollected2023?.toLocaleString() || '456,280'} units
                </div>
              </div>
            </div>
          </div>

          {/* Visual Analytics Charts Section */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '1.25rem', border: '1px solid var(--border-color)' }}>
              <h4 style={{ margin: '0 0 1rem', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BarChart2 size={16} color="var(--color-primary)" /> District Coverage Highlights
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {(coverageGap.length > 0
                  ? coverageGap.slice(0, 5).map((c) => ({
                      label: c.district,
                      count: `${c.activeRequestsCount} req · ${c.donorsCount} donors`,
                      pct: Math.min(100, Math.max(15, c.activeRequestsCount * 20))
                    }))
                  : [
                      { label: 'Jaffna', count: '4 requests', pct: 80 },
                      { label: 'Kilinochchi', count: '3 requests', pct: 60 },
                      { label: 'Colombo', count: '2 requests', pct: 40 }
                    ]
                ).map((item) => (
                  <div key={item.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-body)', marginBottom: '4px' }}>
                      <span>{item.label}</span>
                      <span>{item.count}</span>
                    </div>
                    <div style={{ background: '#f1f5f9', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                      <div style={{ background: 'var(--color-primary)', height: '100%', width: `${item.pct}%`, borderRadius: '4px' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '1.25rem', border: '1px solid var(--border-color)' }}>
              <h4 style={{ margin: '0 0 1rem', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Activity size={16} color="var(--status-info)" /> Request Status Breakdown
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { status: 'Active', count: kpis.activeCount || 0, color: 'var(--status-info)' },
                  { status: 'Fulfilled', count: kpis.fulfilledCount || 0, color: 'var(--status-success)' },
                  { status: 'Critical Priority', count: kpis.criticalCount || 0, color: 'var(--status-critical)' }
                ].map((item) => {
                  const total = Math.max(1, (kpis.activeCount || 0) + (kpis.fulfilledCount || 0));
                  const pct = Math.min(100, Math.max(8, Math.round((item.count / total) * 100)));
                  return (
                    <div key={item.status}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-body)', marginBottom: '4px' }}>
                        <span>{item.status}</span>
                        <span>{item.count}</span>
                      </div>
                      <div style={{ background: '#f1f5f9', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                        <div style={{ background: item.color, height: '100%', width: `${pct}%`, borderRadius: '4px' }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: User Management */}
      {activeTab === 'users' && (
        <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '1.5rem', border: '1px solid var(--border-color)', overflowX: 'auto' }}>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, margin: '0 0 1rem' }}>
            Registered Users & Role Governance
          </h3>

          <table className="enterprise-table">
            <thead>
              <tr>
                <th>User Name</th>
                <th>Email Address</th>
                <th>Current Role</th>
                <th>Account Status</th>
                <th>Change Role</th>
                <th>Change Status</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map((u) => {
                const isSelf = userProfile?._id === u._id;
                return (
                  <tr key={u._id}>
                    <td style={{ fontWeight: 600 }}>{u.name}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                    <td>
                      <StatusBadge type="role" value={u.role} size="sm" />
                    </td>
                    <td>
                      <StatusBadge
                        type="status"
                        value={u.status === 'Active' || !u.status ? 'Active' : 'Cancelled'}
                        size="sm"
                      />
                    </td>
                    <td>
                      <select
                        value={u.role}
                        disabled={actionLoading || isSelf}
                        onChange={(e) =>
                          setPendingChange({ type: 'role', user: u, newValue: e.target.value })
                        }
                        style={{
                          padding: '5px 8px',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border-color)',
                          fontSize: 'var(--text-xs)'
                        }}
                      >
                        <option value="Donor">Donor</option>
                        <option value="Requester">Requester</option>
                        <option value="HospitalStaff">HospitalStaff</option>
                        <option value="Admin">Admin</option>
                      </select>
                    </td>
                    <td>
                      <select
                        value={u.status || 'Active'}
                        disabled={actionLoading || isSelf}
                        onChange={(e) =>
                          setPendingChange({ type: 'status', user: u, newValue: e.target.value })
                        }
                        style={{
                          padding: '5px 8px',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border-color)',
                          fontSize: 'var(--text-xs)'
                        }}
                      >
                        <option value="Active">Active</option>
                        <option value="Suspended">Suspended</option>
                        <option value="Deactivated">Deactivated</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: Potential Donor Coverage Gap Analysis */}
      {activeTab === 'coverage' && (
        <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '1.5rem', border: '1px solid var(--border-color)', overflowX: 'auto' }}>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, margin: '0 0 0.35rem' }}>
            Potential Donor Coverage Gap Matrix (By District)
          </h3>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', margin: '0 0 1.25rem' }}>
            Measures registered donor representation against active blood requests per Sri Lankan district. Does not represent total clinical blood bank stock.
          </p>

          <table className="enterprise-table">
            <thead>
              <tr>
                <th>District</th>
                <th>Registered Donors</th>
                <th>Active Requests</th>
                <th>Critical Requests</th>
                <th>Coverage Status</th>
              </tr>
            </thead>
            <tbody>
              {coverageGap.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                    No coverage gap data currently calculated.
                  </td>
                </tr>
              ) : (
                coverageGap.map((item) => (
                  <tr key={item.district}>
                    <td style={{ fontWeight: 700 }}>{item.district}</td>
                    <td>{item.donorsCount} donors</td>
                    <td>{item.activeRequestsCount} requests</td>
                    <td style={{ color: item.criticalRequestsCount > 0 ? 'var(--status-critical)' : 'var(--text-muted)', fontWeight: item.criticalRequestsCount > 0 ? 700 : 400 }}>
                      {item.criticalRequestsCount} critical
                    </td>
                    <td>
                      <span
                        style={{
                          fontWeight: 700,
                          padding: '3px 10px',
                          borderRadius: 'var(--radius-full)',
                          fontSize: 'var(--text-xs)',
                          background: item.coverageGap < 0 ? 'var(--status-critical-bg)' : 'var(--status-success-bg)',
                          color: item.coverageGap < 0 ? 'var(--status-critical)' : 'var(--status-success)'
                        }}
                      >
                        {item.coverageGap < 0 ? `Deficit (${item.coverageGap})` : `Surplus (+${item.coverageGap})`}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 4: Audit Log Trail */}
      {activeTab === 'audit' && (
        <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '1.5rem', border: '1px solid var(--border-color)', overflowX: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, margin: 0 }}>
              System Audit Log Trail
            </h3>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {['All', 'Admin', 'HospitalStaff', 'Requester', 'Donor'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setAuditFilter(r)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    border: auditFilter === r ? '1px solid var(--color-primary)' : '1px solid var(--border-color)',
                    background: auditFilter === r ? 'var(--color-primary)' : '#ffffff',
                    color: auditFilter === r ? '#ffffff' : 'var(--text-body)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <table className="enterprise-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Actor</th>
                <th>Role</th>
                <th>Action</th>
                <th>Resource</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredAuditLogs.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                    No audit log entries match the selected filter.
                  </td>
                </tr>
              ) : (
                filteredAuditLogs.map((log) => (
                  <tr key={log._id}>
                    <td style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td style={{ fontWeight: 600 }}>{log.actorName || log.actorId}</td>
                    <td>
                      <StatusBadge type="role" value={log.actorRole} size="sm" />
                    </td>
                    <td style={{ fontWeight: 700, color: '#7e22ce' }}>{log.action}</td>
                    <td>
                      {log.resourceType} ({String(log.resourceId || '').slice(0, 8)})
                    </td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 'var(--text-xs)' }}>
                      {JSON.stringify(log.metadata || {})}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Confirmation Modal for Role / Status Update */}
      <Modal
        isOpen={Boolean(pendingChange)}
        onClose={() => setPendingChange(null)}
        title={pendingChange?.type === 'role' ? 'Confirm Role Change' : 'Confirm Account Status Change'}
        subtitle={pendingChange ? `${pendingChange.user.name} (${pendingChange.user.email})` : ''}
        maxWidth="440px"
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setPendingChange(null)} disabled={actionLoading}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" loading={actionLoading} onClick={confirmPendingChange}>
              Confirm Update
            </Button>
          </>
        }
      >
        {pendingChange && (
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-body)', lineHeight: 1.6 }}>
            Are you sure you want to update <strong>{pendingChange.user.name}</strong>&apos;s{' '}
            {pendingChange.type === 'role' ? 'platform role' : 'account status'} to{' '}
            <strong>{pendingChange.newValue}</strong>? This action is recorded in the security audit log.
          </p>
        )}
      </Modal>
    </DashboardShell>
  );
}
