import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, SRI_LANKAN_DISTRICTS, BLOOD_TYPES } from '../../app/api';
import { useAuth } from '../../context/AuthContext';
import RequestCard from '../../components/RequestCard';
import PageHeader from '../../components/PageHeader';
import SelectField from '../../components/SelectField';
import StatusBadge from '../../components/StatusBadge';
import Drawer from '../../components/Drawer';
import LoadingState from '../../components/LoadingState';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';
import {
  Activity,
  Plus,
  AlertCircle,
  Clock,
  Building2,
  MapPin,
  Droplets,
  Phone,
  ShieldCheck,
  Search,
  RotateCcw
} from 'lucide-react';
import './requests.css';

export default function ActiveRequests() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [requests, setRequests] = useState([]);
  const [selectedUrgency, setSelectedUrgency] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedBloodType, setSelectedBloodType] = useState('All');
  const [drawerRequest, setDrawerRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchActiveRequests = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getActiveRequests('Active');
      setRequests(response.data || []);
    } catch (err) {
      setError(err.message || 'Unable to connect to LifeDrop request server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActiveRequests();
  }, []);

  const urgencyCounts = useMemo(() => {
    const counts = { All: requests.length, Critical: 0, Urgent: 0, Standard: 0 };
    requests.forEach((r) => {
      if (r.urgency === 'Critical') counts.Critical += 1;
      else if (r.urgency === 'Urgent') counts.Urgent += 1;
      else counts.Standard += 1;
    });
    return counts;
  }, [requests]);

  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      if (selectedUrgency !== 'All' && r.urgency !== selectedUrgency) return false;
      if (selectedDistrict !== 'All' && r.district !== selectedDistrict) return false;
      if (selectedBloodType !== 'All' && r.bloodType !== selectedBloodType) return false;
      return true;
    });
  }, [requests, selectedUrgency, selectedDistrict, selectedBloodType]);

  const handleReset = () => {
    setSelectedUrgency('All');
    setSelectedDistrict('All');
    setSelectedBloodType('All');
  };

  const hasFilters =
    selectedUrgency !== 'All' ||
    selectedDistrict !== 'All' ||
    selectedBloodType !== 'All';

  const districtOptions = [
    { value: 'All', label: 'All Districts' },
    ...SRI_LANKAN_DISTRICTS
  ];

  const bloodTypeOptions = [
    { value: 'All', label: 'All Blood Groups' },
    ...BLOOD_TYPES
  ];

  const tabs = [
    { key: 'All', label: 'All Requests', icon: null },
    { key: 'Critical', label: 'Critical', icon: <AlertCircle size={14} /> },
    { key: 'Urgent', label: 'Urgent', icon: <Clock size={14} /> },
    { key: 'Standard', label: 'Standard', icon: <Activity size={14} /> }
  ];

  return (
    <div className="active-requests-page container section">
      <PageHeader
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Active Blood Requests' }
        ]}
        title="Active Blood Requests"
        description="View active hospital and patient blood requirements prioritized by clinical urgency across Sri Lanka."
        badge={<StatusBadge type="status" value="Active" size="sm" />}
        actions={
          <Link to="/request-blood">
            <Button variant="primary" size="md">
              <Plus size={16} /> Post Blood Request
            </Button>
          </Link>
        }
      />

      {/* Urgency Tabs + Secondary Filters */}
      <section className="requests-toolbar" aria-label="Filter active blood requests">
        <div className="urgency-tabs" role="tablist" aria-label="Filter by urgency">
          {tabs.map((tab) => {
            const isActive = selectedUrgency === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedUrgency(tab.key)}
                className={`urgency-tab-btn tab-${tab.key.toLowerCase()} ${
                  isActive ? 'active' : ''
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span className="tab-count">{urgencyCounts[tab.key]}</span>
              </button>
            );
          })}
        </div>

        <div className="requests-filter-selects">
          <SelectField
            label="Blood Group"
            name="bloodType"
            value={selectedBloodType}
            onChange={(e) => setSelectedBloodType(e.target.value)}
            options={bloodTypeOptions}
            placeholder={null}
          />
          <SelectField
            label="District"
            name="district"
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            options={districtOptions}
            placeholder={null}
          />
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={handleReset} className="reset-filters-btn">
              <RotateCcw size={14} /> Reset
            </Button>
          )}
        </div>
      </section>

      {error ? (
        <ErrorState
          title="Request Network Notice"
          message={error}
          onRetry={fetchActiveRequests}
        />
      ) : loading ? (
        <LoadingState message="Fetching active blood requests..." />
      ) : (
        <>
          <div className="results-count-bar">
            <h2 className="sr-only">Active Blood Request Feed</h2>
            <span className="results-count-text">
              Showing <strong>{filteredRequests.length}</strong> active request
              {filteredRequests.length !== 1 ? 's' : ''}
            </span>
          </div>

          {filteredRequests.length === 0 ? (
            <EmptyState
              title="No Active Blood Requests"
              message="No active requests match the selected urgency, blood group, or district filters."
              actionText={hasFilters ? 'Reset Filters' : 'Post a Blood Request'}
              onAction={hasFilters ? handleReset : () => navigate('/request-blood')}
            />
          ) : (
            <div className="requests-grid">
              {filteredRequests.map((request) => (
                <RequestCard
                  key={request._id || request.patientHospital + request.bloodType}
                  request={request}
                  onStatusChange={fetchActiveRequests}
                  onViewDetails={setDrawerRequest}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* Request Details Slide-Out Drawer */}
      <Drawer
        isOpen={Boolean(drawerRequest)}
        onClose={() => setDrawerRequest(null)}
        title={drawerRequest ? drawerRequest.patientHospital : ''}
        subtitle={
          drawerRequest
            ? `Request #${String(drawerRequest._id || '').slice(-6).toUpperCase()} · ${drawerRequest.requestType || 'Blood Coordination Request'}`
            : ''
        }
        actions={
          drawerRequest && (
            <>
              <Button variant="outline" size="sm" onClick={() => setDrawerRequest(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const bt = encodeURIComponent(drawerRequest.bloodType);
                  const dist = encodeURIComponent(drawerRequest.district);
                  setDrawerRequest(null);
                  navigate(`/browse-donors?bloodType=${bt}&district=${dist}`);
                }}
              >
                <Search size={14} /> Browse Matching Donors
              </Button>
            </>
          )
        }
      >
        {drawerRequest && (
          <div className="request-drawer-content">
            <div className="drawer-badges-row">
              <StatusBadge type="urgency" value={drawerRequest.urgency || 'Standard'} size="md" />
              <StatusBadge type="status" value={drawerRequest.status || 'Active'} size="md" />
            </div>

            <div className="drawer-summary-grid">
              <div className="drawer-info-box">
                <span className="drawer-info-label">Blood Group</span>
                <span className="drawer-info-value blood-highlight">{drawerRequest.bloodType}</span>
              </div>
              <div className="drawer-info-box">
                <span className="drawer-info-label">Units Required</span>
                <span className="drawer-info-value">
                  <Droplets size={15} /> {drawerRequest.unitsRequired || 1} Unit(s)
                </span>
              </div>
              <div className="drawer-info-box">
                <span className="drawer-info-label">District</span>
                <span className="drawer-info-value">
                  <MapPin size={15} /> {drawerRequest.district}
                </span>
              </div>
              <div className="drawer-info-box">
                <span className="drawer-info-label">Facility / Patient</span>
                <span className="drawer-info-value">
                  <Building2 size={15} /> {drawerRequest.patientHospital}
                </span>
              </div>
            </div>

            <div className="drawer-section">
              <h4>Coordination Contact</h4>
              <p className="drawer-contact-line">
                <strong>Contact Person:</strong>{' '}
                {drawerRequest.contactPerson || 'Hospital Blood Bank Desk'} (
                {drawerRequest.requesterRole || 'Requester'})
              </p>
              {drawerRequest.contactPhone && (
                <div className="drawer-phone-box">
                  {isAuthenticated ? (
                    <a href={`tel:${drawerRequest.contactPhone}`} className="drawer-phone-link">
                      <Phone size={15} /> {drawerRequest.contactPhone}
                    </a>
                  ) : (
                    <div className="drawer-phone-masked">
                      <ShieldCheck size={16} />
                      <div>
                        <div>
                          Phone Protected: <strong>{drawerRequest.contactPhone.slice(0, 3)} ••• ••••</strong>
                        </div>
                        <Link to="/login" className="drawer-signin-link">
                          Sign in to view direct contact number →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="drawer-clinical-note">
              <strong>Clinical Coordination Notice:</strong> All blood donations and cross-matching are performed exclusively by qualified NBTS or hospital blood bank medical personnel.
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
