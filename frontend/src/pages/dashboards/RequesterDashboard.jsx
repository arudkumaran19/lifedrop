import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FilePlus, Activity, CheckCircle2, XCircle, ClipboardList } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../app/api';
import DashboardShell from '../../components/DashboardShell';
import KpiCard from '../../components/KpiCard';
import RequestCard from '../../components/RequestCard';
import LoadingState from '../../components/LoadingState';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';

export default function RequesterDashboard() {
  const navigate = useNavigate();
  const { userProfile } = useAuth();
  const [myRequests, setMyRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMyRequests();
  }, []);

  const loadMyRequests = async () => {
    setLoading(true);
    try {
      const res = await api.getOwnRequests();
      if (res.success) {
        setMyRequests(res.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const counts = useMemo(() => {
    return {
      total: myRequests.length,
      active: myRequests.filter((r) => r.status === 'Active').length,
      fulfilled: myRequests.filter((r) => r.status === 'Fulfilled').length,
      closed: myRequests.filter((r) => r.status === 'Cancelled' || r.status === 'Expired').length
    };
  }, [myRequests]);

  const filteredRequests = useMemo(() => {
    if (statusFilter === 'All') return myRequests;
    if (statusFilter === 'Closed') {
      return myRequests.filter((r) => r.status === 'Cancelled' || r.status === 'Expired');
    }
    return myRequests.filter((r) => r.status === statusFilter);
  }, [myRequests, statusFilter]);

  if (loading) {
    return (
      <DashboardShell title="My Blood Requests" subtitle="Loading your requests...">
        <LoadingState message="Loading your blood requests..." />
      </DashboardShell>
    );
  }

  return (
    <DashboardShell
      title={`My Blood Requests · ${userProfile?.name || 'Requester'}`}
      subtitle="Manage your patient blood requirements, update fulfillment status, and discover matching donors."
    >
      {/* Top Action Bar */}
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
            Need Blood Urgently?
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: '2px' }}>
            Post a verified patient or hospital blood request to notify matching donors in your district.
          </div>
        </div>
        <Link to="/request-blood">
          <Button variant="primary" size="sm">
            <FilePlus size={15} /> Post New Blood Request
          </Button>
        </Link>
      </div>

      {/* 4 KPI Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '1rem',
          marginBottom: '1.75rem'
        }}
      >
        <KpiCard
          title="Total Posted Requests"
          value={counts.total}
          icon={ClipboardList}
          variant="default"
          subtitle="All-time requests created"
        />
        <KpiCard
          title="Active Requests"
          value={counts.active}
          icon={Activity}
          variant="info"
          subtitle="Currently seeking donors"
        />
        <KpiCard
          title="Fulfilled Requests"
          value={counts.fulfilled}
          icon={CheckCircle2}
          variant="success"
          subtitle="Successfully completed"
        />
        <KpiCard
          title="Cancelled / Expired"
          value={counts.closed}
          icon={XCircle}
          variant="warning"
          subtitle="Closed or timed out"
        />
      </div>

      {/* Filter Tabs */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.25rem'
        }}
      >
        <h3 style={{ margin: 0, fontSize: 'var(--text-lg)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={20} color="var(--color-primary)" /> Request History
        </h3>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {[
            { key: 'All', label: `All (${counts.total})` },
            { key: 'Active', label: `Active (${counts.active})` },
            { key: 'Fulfilled', label: `Fulfilled (${counts.fulfilled})` },
            { key: 'Closed', label: `Closed (${counts.closed})` }
          ].map((tab) => {
            const isSelected = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-md)',
                  border: isSelected ? '1px solid var(--color-primary)' : '1px solid var(--border-color)',
                  background: isSelected ? 'var(--color-primary)' : '#ffffff',
                  color: isSelected ? '#ffffff' : 'var(--text-body)',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredRequests.length === 0 ? (
        <EmptyState
          title={myRequests.length === 0 ? 'No Blood Requests Yet' : `No ${statusFilter} Requests`}
          message={
            myRequests.length === 0
              ? 'You have not posted any blood requests yet.'
              : `You have no requests under the "${statusFilter}" filter.`
          }
          actionText={myRequests.length === 0 ? 'Post First Blood Request' : 'Show All Requests'}
          onAction={
            myRequests.length === 0
              ? () => navigate('/request-blood')
              : () => setStatusFilter('All')
          }
        />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.25rem'
          }}
        >
          {filteredRequests.map((req) => (
            <RequestCard key={req._id} request={req} onStatusChange={loadMyRequests} />
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
