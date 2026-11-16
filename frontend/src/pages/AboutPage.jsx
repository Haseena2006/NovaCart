import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, Award, Globe, Heart, ArrowRight } from 'lucide-react';
import Logo from '../components/Logo';

export default function AboutPage() {
  return (
    <div>
      {/* Editorial Hero Banner */}
      <section className="nc-hero py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="nc-hero-pill">
                <Sparkles size={14} /> The NovaCart Narrative
              </span>
              <h1 className="nc-hero-title">
                The Intersection of Refined Craft and Modern Commerce.
              </h1>
              <p className="nc-hero-subtitle">
                NovaCart was founded on an exacting conviction: contemporary e-commerce should not be an endless sea of disposable commodities, but an art-directed showcase of products engineered to endure.
              </p>
              <div className="d-flex gap-3">
                <Link to="/shop" className="nc-btn nc-btn-primary">
                  Explore Collections <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="nc-btn nc-btn-outline">
                  Speak with Concierge
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="nc-card-elevated p-2 overflow-hidden shadow-xl">
                <img
                  src="/images/cat-home.jpg"
                  alt="NovaCart Craftsmanship"
                  style={{ width: '100%', height: '420px', objectFit: 'cover', borderRadius: '16px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics & Milestones */}
      <section className="container py-5 my-4">
        <div className="row g-4 text-center">
          <div className="col-md-3 col-6">
            <div className="nc-card-elevated p-4">
              <div className="display-5 fw-extrabold text-primary mb-1">15k+</div>
              <div className="fw-bold text-dark">Orders Delivered</div>
              <p className="small text-muted mb-0">Across 32 global regions</p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="nc-card-elevated p-4">
              <div className="display-5 fw-extrabold text-primary mb-1">99.8%</div>
              <div className="fw-bold text-dark">Satisfaction Score</div>
              <p className="small text-muted mb-0">Verified customer reviews</p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="nc-card-elevated p-4">
              <div className="display-5 fw-extrabold text-primary mb-1">100%</div>
              <div className="fw-bold text-dark">Authenticity</div>
              <p className="small text-muted mb-0">Direct brand partnerships</p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="nc-card-elevated p-4">
              <div className="display-5 fw-extrabold text-primary mb-1">24/7</div>
              <div className="fw-bold text-dark">Client Concierge</div>
              <p className="small text-muted mb-0">Dedicated support team</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Pillars */}
      <section className="container py-5">
        <div className="text-center max-w-700 mx-auto mb-5">
          <span className="nc-section-tag">Core Tenets</span>
          <h2 className="nc-section-title">Built on Uncompromising Principles</h2>
          <p className="nc-section-desc mx-auto">
            From technology integration to tactile packaging, every detail is considered to deliver a seamless shopping experience.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="nc-benefit-card flex-column h-100 p-4">
              <div className="nc-benefit-icon-box mb-3">
                <Award size={26} />
              </div>
              <h3 className="nc-benefit-title fs-5">Meticulous Curation</h3>
              <p className="nc-benefit-text">
                Every category in our boutique undergoes rigorous editorial review. We partner only with makers who respect material integrity and industrial craftsmanship.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="nc-benefit-card flex-column h-100 p-4">
              <div className="nc-benefit-icon-box mb-3">
                <Globe size={26} />
              </div>
              <h3 className="nc-benefit-title fs-5">Transparent Commerce</h3>
              <p className="nc-benefit-text">
                No concealed surcharges, no misleading discounts, and no compromised counterfeit goods. Real-time inventory verification and full transaction transparency.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="nc-benefit-card flex-column h-100 p-4">
              <div className="nc-benefit-icon-box mb-3">
                <ShieldCheck size={26} />
              </div>
              <h3 className="nc-benefit-title fs-5">Unrivaled Service</h3>
              <p className="nc-benefit-text">
                Our support team acts as your personal shopping concierge, helping with sizing, product specifications, expedited deliveries, and seamless 30-day returns.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
