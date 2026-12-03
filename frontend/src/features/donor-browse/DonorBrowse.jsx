import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api, SRI_LANKAN_DISTRICTS } from '../../app/api';
import DonorCard from '../../components/DonorCard';
import PageHeader from '../../components/PageHeader';
import BloodGroupSelector from '../../components/BloodGroupSelector';
import SelectField from '../../components/SelectField';
import LoadingState from '../../components/LoadingState';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';
import { Filter, RotateCcw, ShieldCheck, X, HeartHandshake } from 'lucide-react';
import './donorBrowse.css';

const isIndicativelyEligible = (lastDonationDate) => {
  if (!lastDonationDate) return true;
  const lastDate = new Date(lastDonationDate);
  if (isNaN(lastDate.getTime())) return true;
  const today = new Date();
  const diffMonths =
    (today.getFullYear() - lastDate.getFullYear()) * 12 +
    (today.getMonth() - lastDate.getMonth());
  return diffMonths >= 4;
};

export default function DonorBrowse() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedBloodType, setSelectedBloodType] = useState(
    searchParams.get('bloodType') || 'All'
  );
  const [selectedDistrict, setSelectedDistrict] = useState(
    searchParams.get('district') || 'All'
  );
  const [eligibilityFilter, setEligibilityFilter] = useState('All');
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const btParam = searchParams.get('bloodType');
    const distParam = searchParams.get('district');
    if (btParam) setSelectedBloodType(btParam);
    if (distParam) setSelectedDistrict(distParam);
  }, [searchParams]);

  const fetchDonors = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getDonors(selectedBloodType, selectedDistrict);
      setDonors(response.data || []);
    } catch (err) {
      setError(err.message || 'Unable to connect to LifeDrop donor directory server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, [selectedBloodType, selectedDistrict]);

  const updateParams = (bt, dist) => {
    const newParams = {};
    if (bt && bt !== 'All') newParams.bloodType = bt;
    if (dist && dist !== 'All') newParams.district = dist;
    setSearchParams(newParams);
  };

  const handleBloodTypeChange = (group) => {
    setSelectedBloodType(group);
    updateParams(group, selectedDistrict);
  };

  const handleDistrictChange = (e) => {
    const val = e.target.value;
    setSelectedDistrict(val);
    updateParams(selectedBloodType, val);
  };

  const handleReset = () => {
    setSelectedBloodType('All');
    setSelectedDistrict('All');
    setEligibilityFilter('All');
    setSearchParams({});
  };

  const filteredDonors = useMemo(() => {
    if (eligibilityFilter === 'Eligible') {
      return donors.filter((d) => isIndicativelyEligible(d.lastDonationDate));
    }
    return donors;
  }, [donors, eligibilityFilter]);

  const districtOptions = [
    { value: 'All', label: 'All 25 Sri Lankan Districts' },
    ...SRI_LANKAN_DISTRICTS
  ];

  const eligibilityOptions = [
    { value: 'All', label: 'All Registered Donors' },
    { value: 'Eligible', label: 'Indicatively Eligible Only (4-Month Rule)' }
  ];

  const hasActiveFilters =
    selectedBloodType !== 'All' ||
    selectedDistrict !== 'All' ||
    eligibilityFilter !== 'All';

  return (
    <div className="browse-page container section">
      <PageHeader
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Find Potential Donors' }
        ]}
        title="Find Potential Donors"
        description="Search registered voluntary donors by blood group and district. Results show indicative eligibility and protect donor addresses."
        actions={
          <Link to="/register-donor">
            <Button variant="primary" size="md">
              <HeartHandshake size={16} /> Register as Donor
            </Button>
          </Link>
        }
      />

      <div className="browse-privacy-notice">
        <ShieldCheck size={16} aria-hidden="true" />
        <span>
          <strong>Privacy & Clinical Note:</strong> Phone numbers are masked for public visitors. Sign in to coordinate directly. Final medical suitability is always confirmed by NBTS or hospital medical officers.
        </span>
      </div>

      <section className="filter-card" aria-label="Donor search filters">
        <div className="filter-header">
          <div className="filter-title">
            <Filter size={18} className="filter-icon" aria-hidden="true" />
            <span>Search & Filter Directory</span>
          </div>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={handleReset} className="reset-btn">
              <RotateCcw size={14} /> Reset Filters
            </Button>
          )}
        </div>

        <div className="filter-blood-section">
          <span className="filter-field-label">Blood Group</span>
          <BloodGroupSelector
            value={selectedBloodType}
            onChange={handleBloodTypeChange}
            includeAll
            allLabel="All Groups"
          />
        </div>

        <div className="filter-grid">
          <SelectField
            label="District"
            name="district"
            value={selectedDistrict}
            onChange={handleDistrictChange}
            options={districtOptions}
            placeholder={null}
          />
          <SelectField
            label="Indicative Eligibility"
            name="eligibility"
            value={eligibilityFilter}
            onChange={(e) => setEligibilityFilter(e.target.value)}
            options={eligibilityOptions}
            placeholder={null}
          />
        </div>

        {hasActiveFilters && (
          <div className="active-filter-chips">
            <span className="chips-label">Active filters:</span>
            {selectedBloodType !== 'All' && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => handleBloodTypeChange('All')}
              >
                Blood: {selectedBloodType} <X size={12} />
              </button>
            )}
            {selectedDistrict !== 'All' && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => {
                  setSelectedDistrict('All');
                  updateParams(selectedBloodType, 'All');
                }}
              >
                District: {selectedDistrict} <X size={12} />
              </button>
            )}
            {eligibilityFilter !== 'All' && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => setEligibilityFilter('All')}
              >
                Indicatively Eligible <X size={12} />
              </button>
            )}
          </div>
        )}
      </section>

      {error ? (
        <ErrorState
          title="Directory Server Notice"
          message={error}
          onRetry={fetchDonors}
        />
      ) : loading ? (
        <LoadingState message="Fetching registered blood donors..." />
      ) : (
        <>
          <div className="results-count-bar">
            <h2 className="sr-only">Matching Registered Donors</h2>
            <span className="results-count-text">
              Showing <strong>{filteredDonors.length}</strong> registered donor
              {filteredDonors.length !== 1 ? 's' : ''}
            </span>
          </div>

          {filteredDonors.length === 0 ? (
            <EmptyState
              title="No Voluntary Donors Found"
              message={`No registered donors currently match ${
                selectedBloodType !== 'All' ? selectedBloodType : 'your criteria'
              } in ${selectedDistrict !== 'All' ? selectedDistrict : 'the selected region'}.`}
              actionText="Reset Search Filters"
              onAction={handleReset}
            />
          ) : (
            <div className="donors-grid">
              {filteredDonors.map((donor) => (
                <DonorCard key={donor._id} donor={donor} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
