import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, Banknote, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/ProductImage';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, loading: cartLoading, refresh } = useCart();
  const [form, setForm] = useState({
    deliveryName: '',
    phoneNumber: '',
    deliveryAddress: '',
    city: '',
    state: '',
    postalCode: '',
    paymentMethod: 'CASH_ON_DELIVERY',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/users/profile')
      .then(({ data }) => {
        setForm((current) => ({
          ...current,
          deliveryName: current.deliveryName || data.fullName || '',
          phoneNumber: current.phoneNumber || data.phoneNumber || '',
        }));
      })
      .catch((requestError) => {
        setError(requestError.response?.data?.message || 'Unable to load profile data.');
      });
  }, []);

  const subtotal = items.reduce((sum, item) => sum + Number(item.unitPrice) * item.quantity, 0);
  const delivery = subtotal > 5000 || subtotal === 0 ? 0 : 250;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await api.post('/checkout', form);
      await refresh();
      navigate('/dashboard?section=orders');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to place your order. Please check item stock.');
    } finally {
      setSubmitting(false);
    }
  };

  if (cartLoading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary my-5" role="status">
          <span className="visually-hidden">Loading checkout...</span>
        </div>
        <p className="text-muted">Preparing secure checkout...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container py-5">
        <div className="nc-card-elevated text-center py-5 my-5">
          <h3 className="fw-bold text-dark mb-2">No items to checkout</h3>
          <p className="text-muted mb-4">Your bag is currently empty. Please add items before proceeding.</p>
          <Link to="/shop" className="nc-btn nc-btn-primary">
            Browse Boutique Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Header & Steps */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <span className="nc-section-tag">Final Step</span>
          <h1 className="nc-section-title mb-1">Secure Checkout</h1>
          <p className="text-muted small mb-0">Please enter your shipping address and select payment authorization.</p>
        </div>

        <div className="d-flex align-items-center gap-2 small fw-semibold">
          <Link to="/cart" className="badge rounded-pill bg-light text-muted border px-3 py-2 text-decoration-none">
            1. Bag
          </Link>
          <span className="text-muted">→</span>
          <span className="badge rounded-pill bg-primary text-white px-3 py-2">
            2. Checkout
          </span>
          <span className="text-muted">→</span>
          <span className="badge rounded-pill bg-light text-muted border px-3 py-2">
            3. Confirmation
          </span>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger rounded-3 p-3 mb-4" role="alert">
          {error}
        </div>
      )}

      <div className="row g-5">
        {/* Left Column: Delivery & Payment Details */}
        <div className="col-lg-7">
          <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
            {/* Delivery Info Box */}
            <div className="nc-card-elevated p-4">
              <h4 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <Truck size={20} className="text-primary" /> Delivery Information
              </h4>

              <div className="row g-3">
                <div className="col-md-6 nc-form-group">
                  <label className="nc-form-label" htmlFor="deliveryName">Full Name</label>
                  <input
                    id="deliveryName"
                    type="text"
                    className="nc-form-control"
                    placeholder="Eleanor Vance"
                    value={form.deliveryName}
                    onChange={(e) => setForm({ ...form, deliveryName: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6 nc-form-group">
                  <label className="nc-form-label" htmlFor="phoneNumber">Phone Number</label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    className="nc-form-control"
                    placeholder="+1 (555) 019-2834"
                    value={form.phoneNumber}
                    onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                    required
                  />
                </div>

                <div className="col-12 nc-form-group">
                  <label className="nc-form-label" htmlFor="deliveryAddress">Street Address</label>
                  <input
                    id="deliveryAddress"
                    type="text"
                    className="nc-form-control"
                    placeholder="45 Market Street, Apt 12B"
                    value={form.deliveryAddress}
                    onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-5 nc-form-group">
                  <label className="nc-form-label" htmlFor="city">City</label>
                  <input
                    id="city"
                    type="text"
                    className="nc-form-control"
                    placeholder="New York"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-4 nc-form-group">
                  <label className="nc-form-label" htmlFor="state">State / Province</label>
                  <input
                    id="state"
                    type="text"
                    className="nc-form-control"
                    placeholder="NY"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-3 nc-form-group">
                  <label className="nc-form-label" htmlFor="postalCode">Postal Code</label>
                  <input
                    id="postalCode"
                    type="text"
                    className="nc-form-control"
                    placeholder="10001"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector Cards */}
            <div className="nc-card-elevated p-4">
              <h4 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <CreditCard size={20} className="text-primary" /> Payment Method
              </h4>

              <div className="d-flex flex-column gap-3">
                {/* Cash on delivery */}
                <label
                  className={`p-3 border rounded-3 d-flex align-items-start gap-3 cursor-pointer transition-all ${
                    form.paymentMethod === 'CASH_ON_DELIVERY' ? 'border-primary bg-light' : ''
                  }`}
                  style={{ cursor: 'pointer' }}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="CASH_ON_DELIVERY"
                    checked={form.paymentMethod === 'CASH_ON_DELIVERY'}
                    onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                    className="mt-1"
                  />
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center gap-2">
                      <Banknote size={18} className="text-success" />
                      <strong className="text-dark">Cash on Delivery (COD)</strong>
                      <span className="badge bg-success-subtle text-success small">Verified</span>
                    </div>
                    <p className="small text-muted mb-0 mt-1">
                      Pay securely upon physical delivery by cash or mobile terminal.
                    </p>
                  </div>
                </label>

                {/* Simulated Online Payment */}
                <label
                  className={`p-3 border rounded-3 d-flex align-items-start gap-3 cursor-pointer transition-all ${
                    form.paymentMethod === 'SIMULATED_ONLINE' ? 'border-primary bg-light' : ''
                  }`}
                  style={{ cursor: 'pointer' }}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="SIMULATED_ONLINE"
                    checked={form.paymentMethod === 'SIMULATED_ONLINE'}
                    onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                    className="mt-1"
                  />
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center gap-2">
                      <CreditCard size={18} className="text-primary" />
                      <strong className="text-dark">Simulated Online Payment</strong>
                      <span className="badge bg-primary-subtle text-primary small">Instant Demo</span>
                    </div>
                    <p className="small text-muted mb-0 mt-1">
                      Simulated card transaction for testing order processing without charging real cards.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="d-flex justify-content-between align-items-center pt-2">
              <Link to="/cart" className="nc-btn nc-btn-outline nc-btn-sm">
                <ArrowLeft size={16} /> Return to Cart
              </Link>
              <button
                type="submit"
                className="nc-btn nc-btn-primary py-3 px-5"
                disabled={submitting}
              >
                {submitting ? 'Placing Order...' : 'Place Order'} <ArrowRight size={16} />
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Order Summary Preview */}
        <aside className="col-lg-5">
          <div className="nc-card-elevated p-4 position-sticky" style={{ top: '100px' }}>
            <h4 className="fw-bold text-dark mb-3">Order Overview</h4>

            {/* List of items */}
            <div className="d-flex flex-column gap-3 mb-4" style={{ maxHeight: '280px', overflowY: 'auto' }}>
              {items.map((item) => (
                <div key={item.id} className="d-flex align-items-center justify-content-between gap-3">
                  <div className="d-flex align-items-center gap-2 text-truncate">
                    <div style={{ width: 44, height: 44, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
                      <ProductImage
                        src={item.imageUrl}
                        alt={item.productName}
                        keyword={item.productName}
                        className="w-100 h-100"
                      />
                    </div>
                    <div className="text-truncate">
                      <div className="fw-semibold text-dark small text-truncate">{item.productName}</div>
                      <div className="text-muted small">Qty: {item.quantity}</div>
                    </div>
                  </div>
                  <div className="fw-bold text-dark text-nowrap small">
                    ${(Number(item.unitPrice) * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <hr className="my-3" />

            <div className="d-flex justify-content-between mb-2 text-muted small">
              <span>Subtotal</span>
              <span className="text-dark fw-semibold">${subtotal.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mb-2 text-muted small">
              <span>Delivery Fee</span>
              <span>
                {delivery === 0 ? (
                  <span className="text-success fw-bold">FREE</span>
                ) : (
                  <span className="text-dark fw-semibold">${delivery.toFixed(2)}</span>
                )}
              </span>
            </div>

            <hr className="my-3" />

            <div className="d-flex justify-content-between align-items-baseline mb-3">
              <span className="fw-bold text-dark fs-5">Total Due</span>
              <span className="display-6 fw-extrabold text-primary fs-3">
                ${(subtotal + delivery).toFixed(2)}
              </span>
            </div>

            <div className="p-3 bg-light rounded-3 small text-muted mb-3" style={{ fontSize: '0.8rem' }}>
              <div className="d-flex align-items-center gap-2 mb-1 text-dark fw-semibold">
                <ShieldCheck size={16} className="text-success" /> Server-Verified Inventory
              </div>
              The backend recalculates final totals using current verified prices and stock locks before order placement.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
