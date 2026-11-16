import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { User, ShoppingBag, Heart, CheckCircle, AlertCircle, ArrowRight, ShieldCheck, Mail, Phone, Calendar, Clock, Package } from 'lucide-react';
import api from '../services/api';
import ProductImage from '../components/ProductImage';
import { uniqueProducts } from '../services/productCatalog';

const sections = ['profile', 'orders', 'wishlist'];

export default function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSection = sections.includes(searchParams.get('section')) ? searchParams.get('section') : 'profile';
  const [profile, setProfile] = useState({ fullName: '', email: '', phoneNumber: '' });
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      api.get('/users/profile'),
      api.get('/orders'),
      api.get('/wishlist'),
      api.get('/products', { params: { size: 500 } }),
    ])
      .then(([profileResponse, orderResponse, wishlistResponse, productResponse]) => {
        if (!active) return;
        setProfile(profileResponse.data || { fullName: '', email: '', phoneNumber: '' });
        setOrders(orderResponse.data || []);
        setWishlist(wishlistResponse.data || []);
        setProducts(uniqueProducts(productResponse.data?.products || []));
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || 'Unable to load your account data.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const saveProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const { data } = await api.put('/users/profile', profile);
      setProfile(data);
      setMessage('Account profile details updated successfully.');
      setTimeout(() => setMessage(''), 4000);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const removeWishlistItem = async (id) => {
    setError('');
    try {
      await api.delete(`/wishlist/${id}`);
      setWishlist((current) => current.filter((entry) => entry.id !== id));
      setMessage('Item removed from wishlist.');
      setTimeout(() => setMessage(''), 3000);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to update your wishlist.');
    }
  };

  const initials = profile.fullName
    ? profile.fullName
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'NC';
  const productById = new Map(products.map((product) => [product.id, product]));

  return (
    <div className="container py-5">
      {/* Account Hero Banner */}
      <div className="nc-card-elevated p-4 mb-4 bg-white">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-4">
          <div className="d-flex align-items-center gap-3">
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'var(--nc-navy)',
                color: '#fff',
                fontSize: '1.4rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--nc-shadow-sm)',
              }}
            >
              {initials}
            </div>
            <div>
              <div className="d-flex align-items-center gap-2">
                <h2 className="nc-section-title mb-0" style={{ fontSize: '1.6rem' }}>
                  {profile.fullName || 'NovaCart Member'}
                </h2>
                <span className="badge bg-primary-subtle text-primary small rounded-pill">Verified Client</span>
              </div>
              <div className="text-muted small mt-1">
                {profile.email} • Member since 2026
              </div>
            </div>
          </div>

          <div className="d-flex gap-3">
            <div className="p-3 bg-light rounded-3 text-center" style={{ minWidth: 100 }}>
              <div className="fw-bold text-dark fs-5">{orders.length}</div>
              <div className="text-muted small">Orders</div>
            </div>
            <div className="p-3 bg-light rounded-3 text-center" style={{ minWidth: 100 }}>
              <div className="fw-bold text-dark fs-5">{wishlist.length}</div>
              <div className="text-muted small">Wishlist</div>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="d-flex gap-2 mt-4 pt-3 border-top" role="tablist">
          <button
            type="button"
            className={`nc-btn nc-btn-sm ${activeSection === 'profile' ? 'nc-btn-primary' : 'nc-btn-light'}`}
            onClick={() => setSearchParams({ section: 'profile' })}
          >
            <User size={15} /> Personal Profile
          </button>
          <button
            type="button"
            className={`nc-btn nc-btn-sm ${activeSection === 'orders' ? 'nc-btn-primary' : 'nc-btn-light'}`}
            onClick={() => setSearchParams({ section: 'orders' })}
          >
            <ShoppingBag size={15} /> Order History ({orders.length})
          </button>
          <button
            type="button"
            className={`nc-btn nc-btn-sm ${activeSection === 'wishlist' ? 'nc-btn-primary' : 'nc-btn-light'}`}
            onClick={() => setSearchParams({ section: 'wishlist' })}
          >
            <Heart size={15} /> Saved Wishlist ({wishlist.length})
          </button>
        </div>
      </div>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading account...</span>
          </div>
          <p className="text-muted mt-2">Loading account details...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger rounded-3 py-2 px-3 small d-flex align-items-center gap-2 mb-4" role="alert">
          <AlertCircle size={16} /> {error}
        </div>
      )}
      {message && (
        <div className="alert alert-success rounded-3 py-2 px-3 small d-flex align-items-center gap-2 mb-4" role="status">
          <CheckCircle size={16} /> {message}
        </div>
      )}

      {/* SECTION: PROFILE */}
      {!loading && !error && activeSection === 'profile' && (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="nc-card-elevated p-4">
              <h4 className="fw-bold text-dark mb-3">Profile Information</h4>
              <p className="text-muted small mb-4">
                Update your contact details for smooth checkout and order notifications.
              </p>

              <form onSubmit={saveProfile}>
                <div className="row g-3">
                  <div className="col-md-6 nc-form-group">
                    <label className="nc-form-label" htmlFor="fullName">Full Legal Name</label>
                    <input
                      id="fullName"
                      type="text"
                      className="nc-form-control"
                      value={profile.fullName || ''}
                      onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                      required
                    />
                  </div>

                  <div className="col-md-6 nc-form-group">
                    <label className="nc-form-label" htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      className="nc-form-control bg-light"
                      value={profile.email || ''}
                      disabled
                      title="Email address cannot be modified once registered"
                    />
                    <small className="text-muted d-block mt-1">Verified account credential</small>
                  </div>

                  <div className="col-md-6 nc-form-group">
                    <label className="nc-form-label" htmlFor="phoneNumber">Phone Number</label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      className="nc-form-control"
                      value={profile.phoneNumber || ''}
                      onChange={(e) => setProfile({ ...profile, phoneNumber: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="nc-btn nc-btn-primary mt-4" disabled={saving}>
                  {saving ? 'Updating Profile...' : 'Save Changes'}
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="nc-card-elevated p-4 bg-light border-0">
              <h5 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <ShieldCheck size={18} className="text-primary" /> Security & Privacy
              </h5>
              <p className="small text-muted" style={{ lineHeight: '1.6' }}>
                Your private information is securely encrypted. We never disclose personal credentials or purchase history to third parties.
              </p>
              <div className="pt-2 border-top">
                <div className="small fw-semibold text-dark">Need assistance?</div>
                <p className="small text-muted mb-2">Our customer care concierge is available 24/7.</p>
                <Link to="/contact" className="nc-btn nc-btn-outline nc-btn-sm w-100">
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: ORDERS */}
      {!loading && !error && activeSection === 'orders' && (
        <div className="nc-card-elevated p-4">
          <h4 className="fw-bold text-dark mb-3">Order History & Tracking</h4>

          {orders.length === 0 ? (
            <div className="nc-empty-state">
              <div className="nc-empty-icon-wrap mx-auto">
                <Package size={36} />
              </div>
              <h4 className="fw-bold text-dark mb-2">No Past Orders Found</h4>
              <p className="text-muted small">You haven't placed an order yet. Browse our curated boutique to discover your next favorite item.</p>
              <Link to="/shop" className="nc-btn nc-btn-primary mt-3">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="nc-table-custom">
                <thead>
                  <tr>
                    <th>Order Number</th>
                    <th>Items</th>
                    <th>Placed On</th>
                    <th>Total Due</th>
                    <th>Payment</th>
                    <th>Fulfillment Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="fw-bold text-dark">
                        {order.orderNumber}
                      </td>
                      <td>
                        <div className="d-flex flex-column gap-2">
                          {(order.items || []).map((item) => (
                            <div key={item.id} className="d-flex align-items-center gap-2">
                              <ProductImage
                                product={item}
                                src={item.imageUrl}
                                alt={item.productName}
                                style={{ width: 44, height: 44, minHeight: 44, borderRadius: '8px', flexShrink: 0 }}
                              />
                              <div className="small">
                                <div className="fw-semibold text-dark">{item.productName}</div>
                                <div className="text-muted">Qty: {item.quantity}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td>
                        <span className="text-muted small">
                          {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'Recent'}
                        </span>
                      </td>
                      <td className="fw-bold text-dark">
                        ${Number(order.totalAmount).toFixed(2)}
                      </td>
                      <td>
                        <span className={`nc-badge ${order.paymentStatus === 'PAID' ? 'nc-badge-success' : 'nc-badge-warning'}`}>
                          {order.paymentStatus}
                        </span>
                        <div className="small text-muted mt-1">
                          {order.paymentMethod === 'SIMULATED_ONLINE' ? 'Simulated Online' : 'Cash on Delivery'}
                        </div>
                      </td>
                      <td>
                        <span
                          className={`nc-badge ${
                            order.status === 'DELIVERED'
                              ? 'nc-badge-success'
                              : order.status === 'CANCELLED'
                              ? 'nc-badge-danger'
                              : 'nc-badge-blue'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* SECTION: WISHLIST */}
      {!loading && !error && activeSection === 'wishlist' && (
        <div className="nc-card-elevated p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold text-dark mb-0">Saved for Later ({wishlist.length})</h4>
            <Link to="/wishlist" className="nc-btn nc-btn-outline nc-btn-sm">
              View Dedicated Wishlist Page →
            </Link>
          </div>

          {wishlist.length === 0 ? (
            <div className="nc-empty-state">
              <div className="nc-empty-icon-wrap mx-auto">
                <Heart size={36} />
              </div>
              <h4 className="fw-bold text-dark mb-2">Your Wishlist is Empty</h4>
              <p className="text-muted small">Save items while browsing to review them here at any time.</p>
              <Link to="/shop" className="nc-btn nc-btn-primary mt-3">
                Browse Catalog
              </Link>
            </div>
          ) : (
            <div className="row g-3">
              {wishlist.map((entry) => (
                <div className="col-md-6" key={entry.id}>
                  <div className="p-3 border rounded-3 d-flex justify-content-between align-items-center bg-light">
                    {productById.has(entry.productId) ? (
                      <div className="d-flex align-items-center gap-3">
                        <ProductImage
                          product={productById.get(entry.productId)}
                          src={productById.get(entry.productId).imageUrl}
                          alt={productById.get(entry.productId).name}
                          style={{ width: 48, height: 48, minHeight: 48, borderRadius: '8px', flexShrink: 0 }}
                        />
                        <div>
                          <Link to={`/product/${entry.productId}`} className="fw-semibold text-dark text-decoration-none">
                            {productById.get(entry.productId).name}
                          </Link>
                          <div className="small text-muted">
                            ${Number(productById.get(entry.productId).discountPrice || productById.get(entry.productId).price).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="small text-muted">Saved product is unavailable.</div>
                    )}
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm rounded-pill"
                      onClick={() => removeWishlistItem(entry.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
