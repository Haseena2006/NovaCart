import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin, CheckCircle, ShieldCheck, Heart } from 'lucide-react';
import Logo from './Logo';
import api from '../services/api';

export default function Footer() {
  const [categories, setCategories] = useState([]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    api.get('/categories')
      .then(({ data }) => setCategories(data || []))
      .catch(() => {});
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="nc-footer">
      <div className="container">
        {/* Top Feature Bar */}
        <div className="row g-4 pb-5 mb-5 border-bottom" style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
          <div className="col-md-4 d-flex align-items-center gap-3">
            <div className="nc-benefit-icon-box" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60A5FA' }}>
              <ShieldCheck size={26} />
            </div>
            <div>
              <div className="text-white fw-bold">Authenticity Guaranteed</div>
              <div className="small text-muted">100% verified authentic designer products</div>
            </div>
          </div>
          <div className="col-md-4 d-flex align-items-center gap-3">
            <div className="nc-benefit-icon-box" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60A5FA' }}>
              <Mail size={26} />
            </div>
            <div>
              <div className="text-white fw-bold">24/7 Client Concierge</div>
              <div className="small text-muted">Dedicated expert shopping assistance</div>
            </div>
          </div>
          <div className="col-md-4 d-flex align-items-center gap-3">
            <div className="nc-benefit-icon-box" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60A5FA' }}>
              <CheckCircle size={26} />
            </div>
            <div>
              <div className="text-white fw-bold">Seamless Returns</div>
              <div className="small text-muted">30-day effortless return and exchange policy</div>
            </div>
          </div>
        </div>

        {/* Multi-column grid */}
        <div className="row g-5">
          {/* Brand Col */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="d-inline-block mb-3">
              <Logo variant="light" height={36} />
            </Link>
            <p style={{ color: '#94A3B8', fontSize: '0.92rem', lineHeight: '1.7', maxWidth: '340px' }}>
              NovaCart is a premier commercial e-commerce destination curated for modern living. We bridge exceptional craft, timeless design, and modern convenience.
            </p>
            <div className="d-flex flex-column gap-2 mt-4 text-muted small">
              <div className="d-flex align-items-center gap-2">
                <MapPin size={16} className="text-primary flex-shrink-0" />
                <span>45 Market Street, Suite 800, New York, NY</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <span>+1 (800) 555-NOVA (6682)</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <Mail size={16} className="text-primary flex-shrink-0" />
                <span>concierge@novacart.com</span>
              </div>
            </div>
          </div>

          {/* Catalog Col */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="nc-footer-heading">Collections</h6>
            <ul className="nc-footer-links">
              <li><Link to="/shop">All Products</Link></li>
              {categories.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <Link to={`/shop?categoryId=${category.id}`}>{category.name}</Link>
                </li>
              ))}
              {categories.length === 0 && (
                <>
                  <li><Link to="/shop">Electronics</Link></li>
                  <li><Link to="/shop">Fashion</Link></li>
                  <li><Link to="/shop">Home & Living</Link></li>
                  <li><Link to="/shop">Accessories</Link></li>
                </>
              )}
            </ul>
          </div>

          {/* Customer Care Col */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="nc-footer-heading">Customer Care</h6>
            <ul className="nc-footer-links">
              <li><Link to="/contact">Contact Concierge</Link></li>
              <li><Link to="/about">About NovaCart</Link></li>
              <li><Link to="/shop">Track Your Order</Link></li>
              <li><Link to="/shop">Shipping & Delivery</Link></li>
              <li><Link to="/shop">Returns & Exchanges</Link></li>
              <li><Link to="/contact">FAQs</Link></li>
            </ul>
          </div>

          {/* Newsletter / Join Club */}
          <div className="col-lg-4 col-md-12">
            <h6 className="nc-footer-heading">The NovaCart Edit</h6>
            <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
              Subscribe to receive private preview access, seasonal curation edits, and exclusive member privileges.
            </p>

            <form onSubmit={handleSubscribe}>
              <div className="nc-newsletter-input-group">
                <input
                  type="email"
                  className="nc-newsletter-input"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="nc-btn nc-btn-accent nc-btn-sm"
                  style={{ borderRadius: '999px', padding: '0.45rem 1.15rem' }}
                >
                  Join <ArrowRight size={14} />
                </button>
              </div>
            </form>

            {subscribed && (
              <div className="small text-success mt-2 d-flex align-items-center gap-1">
                <CheckCircle size={14} /> Welcome to NovaCart. Check your inbox shortly.
              </div>
            )}

            {/* Payment security badges */}
            <div className="mt-4 pt-2">
              <span className="small text-muted d-block mb-2">Encrypted & Secure Payments:</span>
              <div className="d-flex flex-wrap gap-2 align-items-center">
                <span className="badge bg-secondary-subtle text-light border px-2 py-1 small">VISA</span>
                <span className="badge bg-secondary-subtle text-light border px-2 py-1 small">Mastercard</span>
                <span className="badge bg-secondary-subtle text-light border px-2 py-1 small">Apple Pay</span>
                <span className="badge bg-secondary-subtle text-light border px-2 py-1 small">PayPal</span>
                <span className="badge bg-secondary-subtle text-light border px-2 py-1 small">Cash on Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="nc-footer-bottom">
          <div>
            © {new Date().getFullYear()} NovaCart Inc. All rights reserved. Built with precision for modern commerce.
          </div>
          <div className="d-flex gap-4">
            <Link to="/about" className="text-muted text-decoration-none hover-white">Privacy Policy</Link>
            <Link to="/about" className="text-muted text-decoration-none hover-white">Terms of Service</Link>
            <Link to="/contact" className="text-muted text-decoration-none hover-white">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
