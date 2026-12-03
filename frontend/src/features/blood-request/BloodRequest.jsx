import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FilePlus,
  AlertCircle,
  Clock,
  Activity,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Users,
  Search,
  ArrowRight,
  Info,
  Phone,
  User,
  Plus,
  Minus
} from 'lucide-react';
import { api, SRI_LANKAN_DISTRICTS, BLOOD_TYPES } from '../../app/api';
import { validateRequestForm } from './validation';
import { useAuth } from '../../context/AuthContext';
import BloodGroupSelector from '../../components/BloodGroupSelector';
import SelectField from '../../components/SelectField';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import './bloodRequest.css';

export default function BloodRequest() {
  const { userProfile, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    patientHospital: '',
    bloodType: '',
    requestType: 'Patient / family requirement',
    unitsRequired: 2,
    urgency: 'Standard',
    district: '',
    contactPerson: '',
    contactPhone: '',
    notes: ''
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [successData, setSuccessData] = useState(null);

  // Sync profile defaults when user is logged in
  useEffect(() => {
    if (userProfile) {
      setFormData((prev) => ({
        ...prev,
        district: prev.district || userProfile.district || '',
        contactPerson: prev.contactPerson || userProfile.name || '',
        contactPhone: prev.contactPhone || userProfile.phone || '',
        requestType: userProfile.role === 'HospitalStaff' ? 'Hospital requirement' : prev.requestType
      }));
    }
  }, [userProfile]);

  useEffect(() => {
    const { errors: validationErrors } = validateRequestForm(formData);
    setErrors(validationErrors);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setServerError('');
  };

  const handleBloodGroupChange = (bloodType) => {
    setFormData((prev) => ({ ...prev, bloodType }));
    setTouched((prev) => ({ ...prev, bloodType: true }));
  };

  const handleUrgencySelect = (urgency) => {
    setFormData((prev) => ({ ...prev, urgency }));
    setTouched((prev) => ({ ...prev, urgency: true }));
  };

  const handleTypeSelect = (requestType) => {
    setFormData((prev) => ({ ...prev, requestType }));
    setTouched((prev) => ({ ...prev, requestType: true }));
  };

  const handleUnitsChange = (delta) => {
    setFormData((prev) => {
      const current = Number(prev.unitsRequired) || 1;
      const next = Math.max(1, Math.min(20, current + delta));
      return { ...prev, unitsRequired: next };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allTouched = Object.keys(formData).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);

    const { errors: validationErrors, isValid } = validateRequestForm(formData);
    setErrors(validationErrors);

    if (!isValid) return;

    setIsSubmitting(true);
    setServerError('');

    try {
      const payload = {
        ...formData,
        unitsRequired: Number(formData.unitsRequired) || 1,
        contactPerson: formData.contactPerson || userProfile?.name || 'Authenticated Requester',
        contactPhone: formData.contactPhone || userProfile?.phone || ''
      };

      const response = await api.submitRequest(payload);
      setSuccessData({
        request: response.data || payload,
        message: response.message || 'Blood request published successfully!'
      });
    } catch (err) {
      setServerError(err.message || 'Failed to submit blood request. Please verify network connectivity.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = Object.keys(errors).length === 0;

  return (
    <div className="request-flow-page container">
      <PageHeader
        title="Create an Active Blood Request"
        description="Publish a patient or hospital blood requirement to coordinate with registered voluntary donors across Sri Lanka's 25 districts."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Request Blood' }
        ]}
      />

      <div className="request-layout-grid">
        {/* Main Form Column */}
        <div className="request-form-card">
          {serverError && (
            <div className="alert-banner danger" role="alert">
              <AlertCircle size={18} className="shrink-0" />
              <div>
                <strong>Submission Error:</strong> {serverError}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* 1. Request Category Selector */}
            <div className="form-section-block">
              <label className="form-label required">Request Type</label>
              <div className="request-type-cards">
                <button
                  type="button"
                  className={`type-card ${formData.requestType === 'Patient / family requirement' ? 'selected' : ''}`}
                  onClick={() => handleTypeSelect('Patient / family requirement')}
                >
                  <div className="type-card-icon">
                    <Users size={20} />
                  </div>
                  <div className="type-card-text">
                    <span className="type-card-title">Patient / Family Requirement</span>
                    <span className="type-card-desc">For patients, relatives, or family representatives</span>
                  </div>
                </button>

                <button
                  type="button"
                  className={`type-card ${formData.requestType === 'Hospital requirement' ? 'selected' : ''}`}
                  onClick={() => handleTypeSelect('Hospital requirement')}
                >
                  <div className="type-card-icon">
                    <Building2 size={20} />
                  </div>
                  <div className="type-card-text">
                    <span className="type-card-title">Hospital Requirement</span>
                    <span className="type-card-desc">For hospital wards, ICU, surgical teams, and clinical officers</span>
                  </div>
                </button>
              </div>
            </div>

            {/* 2. Blood Group Selection */}
            <div className="form-section-block">
              <label className="form-label required">Select Blood Group Needed</label>
              <BloodGroupSelector
                value={formData.bloodType}
                onChange={handleBloodGroupChange}
              />
              {touched.bloodType && errors.bloodType && (
                <span className="error-message">
                  <AlertCircle size={14} /> {errors.bloodType}
                </span>
              )}
            </div>

            {/* 3. Urgency Classification */}
            <div className="form-section-block">
              <label className="form-label required">Urgency Classification</label>
              <div className="urgency-selector-grid">
                {/* Critical */}
                <button
                  type="button"
                  className={`urgency-card urgency-critical ${formData.urgency === 'Critical' ? 'selected' : ''}`}
                  onClick={() => handleUrgencySelect('Critical')}
                >
                  <div className="urgency-card-header">
                    <AlertCircle size={18} className="urgency-icon" />
                    <span className="urgency-card-title">Critical</span>
                  </div>
                  <span className="urgency-card-time">&lt; 6 Hours</span>
                  <p className="urgency-card-desc">
                    Immediate trauma, active hemorrhage, ICU, or emergency surgery.
                  </p>
                </button>

                {/* Urgent */}
                <button
                  type="button"
                  className={`urgency-card urgency-urgent ${formData.urgency === 'Urgent' ? 'selected' : ''}`}
                  onClick={() => handleUrgencySelect('Urgent')}
                >
                  <div className="urgency-card-header">
                    <Clock size={18} className="urgency-icon" />
                    <span className="urgency-card-title">Urgent</span>
                  </div>
                  <span className="urgency-card-time">&lt; 24 Hours</span>
                  <p className="urgency-card-desc">
                    Required for planned surgery, chemotherapy, or postpartum care.
                  </p>
                </button>

                {/* Standard */}
                <button
                  type="button"
                  className={`urgency-card urgency-standard ${formData.urgency === 'Standard' ? 'selected' : ''}`}
                  onClick={() => handleUrgencySelect('Standard')}
                >
                  <div className="urgency-card-header">
                    <Activity size={18} className="urgency-icon" />
                    <span className="urgency-card-title">Standard</span>
                  </div>
                  <span className="urgency-card-time">Planned / 24h+</span>
                  <p className="urgency-card-desc">
                    Scheduled procedure, elective surgery, or thalassemia support.
                  </p>
                </button>
              </div>
              {touched.urgency && errors.urgency && (
                <span className="error-message">
                  <AlertCircle size={14} /> {errors.urgency}
                </span>
              )}
            </div>

            {/* 4. Units Required Stepper */}
            <div className="form-section-block">
              <label className="form-label required">Requested Units (Pints)</label>
              <div className="units-stepper-row">
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => handleUnitsChange(-1)}
                  disabled={formData.unitsRequired <= 1}
                  aria-label="Decrease units"
                >
                  <Minus size={16} />
                </button>
                <div className="stepper-display">
                  <span className="stepper-number">{formData.unitsRequired}</span>
                  <span className="stepper-unit-label">Units</span>
                </div>
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => handleUnitsChange(1)}
                  disabled={formData.unitsRequired >= 20}
                  aria-label="Increase units"
                >
                  <Plus size={16} />
                </button>
              </div>
              <span className="help-text">
                LifeDrop coordinates donor discovery. Official transfusion and blood grouping will be validated by the attending hospital.
              </span>
            </div>

            {/* 5. Location & Facility Details */}
            <div className="form-section-block">
              <div className="grid grid-2">
                <SelectField
                  label="District"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  options={SRI_LANKAN_DISTRICTS}
                  placeholder="Select District"
                  error={touched.district ? errors.district : ''}
                  required
                />

                <div className="form-group">
                  <label htmlFor="patientHospital" className="form-label required">
                    Hospital Name &amp; Ward / Bed Details
                  </label>
                  <input
                    id="patientHospital"
                    name="patientHospital"
                    type="text"
                    value={formData.patientHospital}
                    onChange={handleChange}
                    placeholder="e.g. Teaching Hospital Jaffna - Ward 4B"
                    className={`form-input ${touched.patientHospital && errors.patientHospital ? 'error' : ''}`}
                    required
                  />
                  {touched.patientHospital && errors.patientHospital && (
                    <span className="error-message">
                      <AlertCircle size={14} /> {errors.patientHospital}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* 6. Contact Information */}
            <div className="form-section-block">
              <h2 className="section-block-title">Requester Contact Coordinates</h2>
              <p className="section-block-subtitle">
                This information will be displayed to authenticated platform users responding to your request.
              </p>

              <div className="grid grid-2">
                <div className="form-group">
                  <label htmlFor="contactPerson" className="form-label required">Contact Person</label>
                  <div className="input-icon-wrap">
                    <User size={16} className="input-leading-icon" />
                    <input
                      id="contactPerson"
                      name="contactPerson"
                      type="text"
                      value={formData.contactPerson}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className="form-input with-icon"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contactPhone" className="form-label required">Phone Number</label>
                  <div className="input-icon-wrap">
                    <Phone size={16} className="input-leading-icon" />
                    <input
                      id="contactPhone"
                      name="contactPhone"
                      type="tel"
                      value={formData.contactPhone}
                      onChange={handleChange}
                      placeholder="e.g. 0771234567"
                      className="form-input with-icon"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy & Auth Banner */}
            <div className="request-auth-banner">
              <ShieldCheck size={20} className="text-success shrink-0" />
              <div>
                <strong>Authenticated Coordination:</strong> Your request will be immediately visible on the Active Blood Requests board. Phone numbers are protected against automated scraping and revealed only to authenticated platform users.
              </div>
            </div>

            {/* Submit Action */}
            <div className="form-submit-row">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={isSubmitting}
                disabled={!isFormValid || isSubmitting}
              >
                <FilePlus size={18} />
                <span>{isSubmitting ? 'Publishing Request...' : 'Publish Active Blood Request'}</span>
              </Button>
            </div>
          </form>
        </div>

        {/* Sidebar Context Card */}
        <aside className="request-sidebar-info">
          <div className="sidebar-card">
            <h2 className="sidebar-card-title">
              <Info size={18} className="text-primary" aria-hidden="true" />
              <span>Guidelines for Requesters</span>
            </h2>
            <ul className="sidebar-guidelines-list">
              <li>
                <strong>Provide clear hospital info:</strong> Include exact ward number, unit, or hospital branch to help donors locate the transfusion center quickly.
              </li>
              <li>
                <strong>Hospital Screening:</strong> Donors who respond will still complete standard NBTS medical screening before collection.
              </li>
              <li>
                <strong>Update when fulfilled:</strong> Once units are received, mark the request as fulfilled in your dashboard to release donors for other patients.
              </li>
            </ul>
          </div>

          <div className="sidebar-card card-nbts-notice">
            <div className="nbts-badge">Sri Lanka NBTS Complement</div>
            <p>
              LifeDrop is an independent voluntary coordination network. All collection, testing, and blood distribution procedures are conducted by certified medical officers at designated NBTS blood banks and hospitals.
            </p>
          </div>
        </aside>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={!!successData}
        onClose={() => setSuccessData(null)}
        title="Blood Request Published"
        subtitle="Your request is now active and accessible across the LifeDrop network."
        actions={
          <>
            <Link to="/active-requests">
              <Button variant="outline">
                View in Active Requests
              </Button>
            </Link>
            <Button
              variant="primary"
              onClick={() => {
                const b = successData?.request?.bloodType || '';
                const d = successData?.request?.district || '';
                navigate(`/browse-donors?bloodType=${encodeURIComponent(b)}&district=${encodeURIComponent(d)}`);
              }}
            >
              <Search size={16} />
              <span>Find Potential Donors</span>
            </Button>
          </>
        }
      >
        <div className="request-success-summary">
          <div className="success-icon-badge">
            <CheckCircle2 size={32} className="text-success" />
          </div>
          <h4>Request Registered Successfully</h4>
          <p>
            {formData.unitsRequired} unit(s) of <strong>{formData.bloodType}</strong> for <strong>{formData.patientHospital}</strong> in <strong>{formData.district}</strong> district.
          </p>
          <div className="success-next-steps">
            <strong>Next Steps:</strong>
            <ol>
              <li>Search for matching registered donors in {formData.district} immediately.</li>
              <li>Coordinate with attending medical staff at the facility.</li>
              <li>Update request status to "Fulfilled" once donations are completed.</li>
            </ol>
          </div>
        </div>
      </Modal>
    </div>
  );
}
