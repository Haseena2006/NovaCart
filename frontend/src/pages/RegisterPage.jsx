import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';
import api from '../services/api';
import Logo from '../components/Logo';

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match. Please verify both fields.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to complete registration. Please check fields and retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="nc-auth-container">
      {/* Left Column: Brand Lifestyle Showcase */}
      <div className="nc-auth-side-image">
        <img
          src="/images/cat-fashion.jpg"
          alt="NovaCart Membership"
          loading="eager"
        />
        <div className="nc-auth-side-overlay">
          <div className="mb-4">
            <span className="badge rounded-pill bg-light text-dark fw-bold px-3 py-2 mb-3">
              Join NovaCart
            </span>
            <h2 className="display-6 fw-bold text-white mb-2" style={{ letterSpacing: '-0.03em' }}>
              Your Gateway to Unrivaled Shopping.
            </h2>
            <p className="text-light lead" style={{ opacity: 0.9, fontSize: '1.05rem', maxWidth: '440px' }}>
              Experience the pinnacle of customer service, seamless order tracking, express deliveries, and tailored collections.
            </p>
          </div>

          <div className="d-flex flex-column gap-2 pt-3 border-top border-white border-opacity-25 small text-white text-opacity-75">
            <div className="d-flex align-items-center gap-2">
              <CheckCircle size={16} className="text-success" /> Complimentary delivery over $5,000
            </div>
            <div className="d-flex align-items-center gap-2">
              <CheckCircle size={16} className="text-success" /> 30-day effortless returns and refunds
            </div>
            <div className="d-flex align-items-center gap-2">
              <CheckCircle size={16} className="text-success" /> Verified authentic luxury goods
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Register Form */}
      <div className="nc-auth-form-wrap" style={{ maxWidth: '640px' }}>
        <div className="text-center mb-4">
          <Link to="/" className="d-inline-block mb-3">
            <Logo variant="dark" height={36} />
          </Link>
          <h2 className="nc-section-title mb-1" style={{ fontSize: '1.85rem' }}>Create Account</h2>
          <p className="text-muted small">Join NovaCart today to begin your elevated shopping journey.</p>
        </div>

        {error && (
          <div className="alert alert-danger rounded-3 py-2 px-3 small mb-4" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            {/* Full Name */}
            <div className="col-md-6 nc-form-group">
              <label className="nc-form-label" htmlFor="reg-name">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                className="nc-form-control"
                placeholder="Eleanor Vance"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                required
              />
            </div>

            {/* Email */}
            <div className="col-md-6 nc-form-group">
              <label className="nc-form-label" htmlFor="reg-email">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                className="nc-form-control"
                placeholder="name@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            {/* Phone */}
            <div className="col-12 nc-form-group">
              <label className="nc-form-label" htmlFor="reg-phone">
                Phone Number
              </label>
              <input
                id="reg-phone"
                type="tel"
                className="nc-form-control"
                placeholder="+1 (555) 019-2834"
                value={form.phoneNumber}
                onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                required
              />
            </div>

            {/* Password */}
            <div className="col-md-6 nc-form-group">
              <label className="nc-form-label" htmlFor="reg-password">
                Password
              </label>
              <div className="nc-input-wrapper">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  className="nc-form-control pe-5"
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  className="nc-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="col-md-6 nc-form-group">
              <label className="nc-form-label" htmlFor="reg-confirm">
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                className="nc-form-control"
                placeholder="Re-enter password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="nc-btn nc-btn-primary w-100 py-3 mt-4"
            disabled={submitting}
          >
            {submitting ? 'Creating Membership...' : 'Complete Registration'} <ArrowRight size={16} />
          </button>
        </form>

        <div className="text-center mt-4 pt-2 border-top">
          <p className="text-muted small mb-0">
            Already registered?{' '}
            <Link to="/login" className="text-primary fw-bold text-decoration-none">
              Sign In to account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
