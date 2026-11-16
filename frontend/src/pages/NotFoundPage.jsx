import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Compass, ShoppingBag } from 'lucide-react';
import Logo from '../components/Logo';

export default function NotFoundPage() {
  return (
    <div className="container py-5 text-center my-auto">
      <div className="nc-card-elevated p-5 max-w-600 mx-auto my-5">
        <div className="mb-4">
          <Logo variant="dark" height={36} />
        </div>

        <div className="display-1 fw-extrabold text-primary mb-2" style={{ letterSpacing: '-0.04em' }}>
          404
        </div>
        <h2 className="nc-section-title mb-3" style={{ fontSize: '1.75rem' }}>
          Page Not Located
        </h2>
        <p className="text-muted mb-4" style={{ maxWidth: '420px', margin: '0 auto', lineHeight: '1.6' }}>
          The boutique URL you requested does not exist or may have been relocated. Discover our signature collections below.
        </p>

        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/" className="nc-btn nc-btn-primary">
            <Home size={16} /> Return Home
          </Link>
          <Link to="/shop" className="nc-btn nc-btn-outline">
            <ShoppingBag size={16} /> Explore Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
