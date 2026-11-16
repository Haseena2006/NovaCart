import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await api.post('/auth/login', form);
      const user = res.data.user;
      login(res.data);
      navigate(user.role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="nc-auth-container">
      {/* Left Column: Editorial Brand Showcase */}
      <div className="nc-auth-side-image">
        <img
          src="/images/auth-lifestyle.jpg"
          alt="NovaCart Editorial Showcase"
          loading="eager"
        />
        <div className="nc-auth-side-overlay">
          <div className="mb-4">
            <span className="badge rounded-pill bg-light text-dark fw-bold px-3 py-2 mb-3">
              The Member Privilege
            </span>
            <h2 className="display-6 fw-bold text-white mb-2" style={{ letterSpacing: '-0.03em' }}>
              Exceptional Design. Effortless Shopping.
            </h2>
            <p className="text-light lead" style={{ opacity: 0.9, fontSize: '1.05rem', maxWidth: '440px' }}>
              Sign in to unlock personalized curation, express checkout, order telemetry, and private seasonal previews.
            </p>
          </div>

          <div className="d-flex align-items-center gap-3 pt-3 border-top border-white border-opacity-25">
            <ShieldCheck size={20} className="text-info" />
            <span className="small text-white text-opacity-75">
              256-Bit Encrypted Authentication • Protected Session Security
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: Clean Auth Card */}
      <div className="nc-auth-form-wrap">
        <div className="text-center mb-4">
          <Link to="/" className="d-inline-block mb-3">
            <Logo variant="dark" height={36} />
          </Link>
          <h2 className="nc-section-title mb-1" style={{ fontSize: '1.85rem' }}>Welcome Back</h2>
          <p className="text-muted small">Please authenticate to continue to your NovaCart account.</p>
        </div>

        {error && (
          <div className="alert alert-danger rounded-3 py-2 px-3 small mb-4" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="nc-form-group">
            <label className="nc-form-label" htmlFor="login-email">
              Email Address
            </label>
            <div className="nc-input-wrapper">
              <input
                id="login-email"
                type="email"
                className="nc-form-control"
                placeholder="name@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                autoComplete="email"
              />
            </div>
          </div>

          {/* Password */}
          <div className="nc-form-group">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <label className="nc-form-label mb-0" htmlFor="login-password">
                Password
              </label>
            </div>
            <div className="nc-input-wrapper">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className="nc-form-control pe-5"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                autoComplete="current-password"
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

          {/* Submit */}
          <button
            type="submit"
            className="nc-btn nc-btn-primary w-100 py-3 mt-3"
            disabled={submitting}
          >
            {submitting ? 'Authenticating...' : 'Sign In to Account'} <ArrowRight size={16} />
          </button>
        </form>

        <div className="text-center mt-4 pt-2 border-top">
          <p className="text-muted small mb-0">
            Don't have a NovaCart account yet?{' '}
            <Link to="/register" className="text-primary fw-bold text-decoration-none">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
