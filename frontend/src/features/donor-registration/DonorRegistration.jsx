import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Heart,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Phone,
  User,
  MapPin,
  Info,
  Clock,
  CheckSquare,
  Square,
  ArrowRight
} from 'lucide-react';
import { api, SRI_LANKAN_DISTRICTS } from '../../app/api';
import { validateDonorForm } from './validation';
import { useAuth } from '../../context/AuthContext';
import BloodGroupSelector from '../../components/BloodGroupSelector';
import SelectField from '../../components/SelectField';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import './donorRegistration.css';

export default function DonorRegistration() {
  const { userProfile, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    bloodType: '',
    district: '',
    phone: '',
    lastDonationDate: ''
  });

  const [screenChecks, setScreenChecks] = useState({
    ageWeight: true,
    generalHealth: true,
    intervalAware: true
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [successData, setSuccessData] = useState(null);

  // Pre-fill profile fields if user is authenticated
  useEffect(() => {
    if (userProfile) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || userProfile.name || '',
        phone: prev.phone || userProfile.phone || '',
        district: prev.district || userProfile.district || '',
        bloodType: prev.bloodType || userProfile.bloodType || ''
      }));

      // If user already has a donor profile, fetch it
      api.getOwnDonorProfile().then((res) => {
        if (res.success && res.data) {
          setFormData((prev) => ({
            ...prev,
            name: res.data.name || prev.name,
            bloodType: res.data.bloodType || prev.bloodType,
            district: res.data.district || prev.district,
            phone: res.data.phone || prev.phone,
            lastDonationDate: res.data.lastDonationDate ? res.data.lastDonationDate.split('T')[0] : prev.lastDonationDate
          }));
        }
      }).catch(() => {});
    }
  }, [userProfile]);

  useEffect(() => {
    const { errors: validationErrors } = validateDonorForm(formData);
    setErrors(validationErrors);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setServerError('');
  };

  const handleBloodTypeSelect = (bloodType) => {
    setFormData((prev) => ({ ...prev, bloodType }));
    setTouched((prev) => ({ ...prev, bloodType: true }));
  };

  // Indicative eligibility calculation based on 4-month rule
  const calculateIndicativeEligibility = () => {
    if (!formData.lastDonationDate) return null;
    const lastDate = new Date(formData.lastDonationDate);
    if (isNaN(lastDate.getTime())) return null;

    const today = new Date();
    const diffMonths = (today.getFullYear() - lastDate.getFullYear()) * 12 + (today.getMonth() - lastDate.getMonth());
    const isEligible = diffMonths >= 4;

    const nextEligibleDate = new Date(lastDate);
    nextEligibleDate.setMonth(nextEligibleDate.getMonth() + 4);

    return {
      isEligible,
      monthsAgo: Math.max(0, diffMonths),
      nextEligibleDate: nextEligibleDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    };
  };

  const eligibility = calculateIndicativeEligibility();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allTouched = Object.keys(formData).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);

    const { errors: validationErrors, isValid } = validateDonorForm(formData);
    setErrors(validationErrors);

    if (!isValid) return;

    setIsSubmitting(true);
    setServerError('');

    try {
      const response = await api.registerDonor(formData);
      setSuccessData({
        donor: response.data || formData,
        message: response.message || 'Donor profile registered successfully!'
      });
    } catch (err) {
      setServerError(err.message || 'Registration failed. Please check details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = Object.keys(errors).length === 0;
  const maxDate = new Date().toISOString().split('T')[0];

  return (
    <div className="donor-reg-flow-page container">
      <PageHeader
        title="Register as a Voluntary Blood Donor"
        description="Join Sri Lanka's 100% voluntary blood donation community. Save your blood type and district to help patients and hospitals discover potential donors when every minute counts."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Donor Registration' }
        ]}
      />

      <div className="donor-reg-layout-grid">
        {/* Main Form Column */}
        <div className="donor-form-card">
          {serverError && (
            <div className="alert-banner danger" role="alert">
              <AlertCircle size={18} className="shrink-0" />
              <div>
                <strong>Registration Notice:</strong> {serverError}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* Pre-Screening Guidelines Checklist */}
            <div className="form-section-block">
              <h2 className="section-block-title">NBTS Indicative Pre-Screening Criteria</h2>
              <p className="section-block-subtitle">
                Please confirm the standard Sri Lankan voluntary blood donation prerequisites:
              </p>

              <div className="prescreen-checklist">
                <label className="prescreen-item">
                  <input
                    type="checkbox"
                    checked={screenChecks.ageWeight}
                    onChange={(e) => setScreenChecks((p) => ({ ...p, ageWeight: e.target.checked }))}
                  />
                  <span>Between 18 and 60 years old, with body weight of at least 50 kg</span>
                </label>

                <label className="prescreen-item">
                  <input
                    type="checkbox"
                    checked={screenChecks.generalHealth}
                    onChange={(e) => setScreenChecks((p) => ({ ...p, generalHealth: e.target.checked }))}
                  />
                  <span>Free from major chronic cardiovascular, respiratory, or hematological conditions</span>
                </label>

                <label className="prescreen-item">
                  <input
                    type="checkbox"
                    checked={screenChecks.intervalAware}
                    onChange={(e) => setScreenChecks((p) => ({ ...p, intervalAware: e.target.checked }))}
                  />
                  <span>Aware of the official minimum 4-month waiting interval between blood donations</span>
                </label>
              </div>
            </div>

            {/* Blood Group Selection */}
            <div className="form-section-block">
              <label className="form-label required">Your Blood Group</label>
              <BloodGroupSelector
                value={formData.bloodType}
                onChange={handleBloodTypeSelect}
              />
              {touched.bloodType && errors.bloodType && (
                <span className="error-message">
                  <AlertCircle size={14} /> {errors.bloodType}
                </span>
              )}
            </div>

            {/* Personal Details */}
            <div className="form-section-block">
              <h2 className="section-block-title">Donor Information</h2>
              <div className="grid grid-2">
                <div className="form-group">
                  <label htmlFor="name" className="form-label required">Full Name</label>
                  <div className="input-icon-wrap">
                    <User size={16} className="input-leading-icon" />
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Priyantha Jayasuriya"
                      className={`form-input with-icon ${touched.name && errors.name ? 'error' : ''}`}
                      required
                    />
                  </div>
                  {touched.name && errors.name && (
                    <span className="error-message">
                      <AlertCircle size={14} /> {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label required">Contact Phone Number</label>
                  <div className="input-icon-wrap">
                    <Phone size={16} className="input-leading-icon" />
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 0771234567"
                      className={`form-input with-icon ${touched.phone && errors.phone ? 'error' : ''}`}
                      required
                    />
                  </div>
                  {touched.phone && errors.phone && (
                    <span className="error-message">
                      <AlertCircle size={14} /> {errors.phone}
                    </span>
                  )}
                  <span className="help-text">Masked on public search; revealed only to authenticated requesters.</span>
                </div>
              </div>

              <div className="grid grid-2" style={{ marginTop: '0.5rem' }}>
                <SelectField
                  label="Residential District"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  options={SRI_LANKAN_DISTRICTS}
                  placeholder="Select District"
                  error={touched.district ? errors.district : ''}
                  required
                />

                <div className="form-group">
                  <label htmlFor="lastDonationDate" className="form-label required">Last Blood Donation Date</label>
                  <div className="input-icon-wrap">
                    <Calendar size={16} className="input-leading-icon" />
                    <input
                      id="lastDonationDate"
                      name="lastDonationDate"
                      type="date"
                      max={maxDate}
                      value={formData.lastDonationDate}
                      onChange={handleChange}
                      className={`form-input with-icon ${touched.lastDonationDate && errors.lastDonationDate ? 'error' : ''}`}
                      required
                    />
                  </div>
                  {touched.lastDonationDate && errors.lastDonationDate && (
                    <span className="error-message">
                      <AlertCircle size={14} /> {errors.lastDonationDate}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Live Indicative Eligibility Status Preview */}
            {eligibility && (
              <div className={`eligibility-preview-card ${eligibility.isEligible ? 'preview-eligible' : 'preview-ineligible'}`}>
                <div className="preview-header">
                  {eligibility.isEligible ? (
                    <CheckCircle2 size={20} className="text-success" />
                  ) : (
                    <Clock size={20} className="text-warning" />
                  )}
                  <strong>
                    {eligibility.isEligible
                      ? 'Indicatively Eligible for Donation'
                      : 'Under Minimum 4-Month Recovery Interval'}
                  </strong>
                </div>
                <p>
                  {eligibility.isEligible ? (
                    `Approximately ${eligibility.monthsAgo} months elapsed since your last donation. You may respond to active requests, subject to official medical clearance.`
                  ) : (
                    `Under the NBTS 4-month guideline, your next indicative eligible date is ${eligibility.nextEligibleDate}.`
                  )}
                </p>
              </div>
            )}

            {/* Privacy Notice */}
            <div className="donor-privacy-box">
              <ShieldCheck size={20} className="text-primary shrink-0" />
              <div>
                <strong>Privacy &amp; Contact Protection:</strong> Your phone number is masked for public directory visitors (`077 ••• ••••`). Only authenticated platform users coordinating verified patient or hospital requests may request contact coordinates.
              </div>
            </div>

            {/* Submit Button */}
            <div className="form-submit-row">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={isSubmitting}
                disabled={!isFormValid || isSubmitting}
              >
                <Heart size={18} />
                <span>{isSubmitting ? 'Registering...' : 'Complete Donor Registration'}</span>
              </Button>
            </div>
          </form>
        </div>

        {/* Sidebar Info Column */}
        <aside className="donor-sidebar-info">
          <div className="sidebar-card">
            <h2 className="sidebar-card-title">
              <Heart size={18} className="text-primary" aria-hidden="true" />
              <span>Voluntary Donor Impact</span>
            </h2>
            <p className="sidebar-impact-text">
              100% of Sri Lanka's blood supply is provided through voluntary non-remunerated donors. By registering, you help hospital wards quickly discover potential donors in your district during emergency surgical procedures and trauma surges.
            </p>
            <div className="sidebar-stat-box">
              <span className="stat-box-num">466,061</span>
              <span className="stat-box-lbl">National units collected in 2023 baseline</span>
            </div>
          </div>

          <div className="sidebar-card card-nbts-notice">
            <div className="nbts-badge">Official NBTS Context</div>
            <p>
              LifeDrop is a voluntary discovery tool. Indicative eligibility estimates are based on self-reported dates and the 4-month guideline. All donor health screenings, hemoglobin checks, and donations take place at certified NBTS centers or hospital facilities.
            </p>
          </div>
        </aside>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={!!successData}
        onClose={() => setSuccessData(null)}
        title="Donor Profile Registered"
        subtitle="Thank you for joining Sri Lanka's voluntary blood donor network."
        actions={
          <>
            <Link to="/active-requests">
              <Button variant="outline">
                Explore Active Requests
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="primary">
                Go to Donor Dashboard
                <ArrowRight size={16} />
              </Button>
            </Link>
          </>
        }
      >
        <div className="request-success-summary">
          <div className="success-icon-badge">
            <CheckCircle2 size={32} className="text-success" />
          </div>
          <h4>Welcome, {formData.name}!</h4>
          <p>
            Registered as <strong>{formData.bloodType}</strong> voluntary donor in <strong>{formData.district}</strong> district.
          </p>
          <div className="success-next-steps">
            <strong>What happens now:</strong>
            <ol>
              <li>Patients and hospitals in {formData.district} can discover your profile when matching blood is needed.</li>
              <li>You can log into your Donor Dashboard to track requests and update your donation history.</li>
              <li>You can also post blood requests yourself if a family member needs assistance.</li>
            </ol>
          </div>
        </div>
      </Modal>
    </div>
  );
}
