import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  Users,
  Store,
  RefreshCw,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  AlertCircle,
  Search,
  DollarSign,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  X,
  Image as ImageIcon
} from 'lucide-react';
import api from '../services/api';
import Logo from '../components/Logo';
import ProductImage from '../components/ProductImage';
import { parseProductMeta } from '../components/ProductCard';

const emptyProduct = {
  name: '',
  brand: '',
  sku: '',
  description: '',
  categoryId: '',
  price: '',
  discountPrice: '',
  color: '',
  stockQuantity: 15,
  rating: 4.8,
  imageUrl: '',
};

const emptyCategory = {
  name: '',
  description: '',
  imageUrl: '/images/cat-electronics.jpg',
};

const orderStatuses = ['PLACED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

const SUGGESTED_IMAGES = [
  { label: 'Headphones', url: '/images/prod-headphones.jpg' },
  { label: 'Smartphone', url: '/images/prod-phone.jpg' },
  { label: 'Laptop', url: '/images/prod-laptop.jpg' },
  { label: 'Watch', url: '/images/prod-watch.jpg' },
  { label: 'Sneakers', url: '/images/prod-sneakers.jpg' },
  { label: 'Boots', url: '/images/prod-boots.jpg' },
  { label: 'Jacket', url: '/images/prod-jacket.jpg' },
  { label: 'Dress', url: '/images/prod-dress.jpg' },
  { label: 'Leather Bag', url: '/images/prod-bag.jpg' },
  { label: 'Espresso Maker', url: '/images/prod-coffee.jpg' },
  { label: 'Cookware', url: '/images/prod-cookware.jpg' },
  { label: 'Diffuser', url: '/images/prod-diffuser.jpg' },
  { label: 'Serum', url: '/images/prod-serum.jpg' },
  { label: 'Speaker', url: '/images/prod-speaker.jpg' },
];

export default function AdminDashboardPage() {
  const [section, setSection] = useState('overview');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [productForm, setProductForm] = useState(emptyProduct);
  const [categoryForm, setCategoryForm] = useState(emptyCategory);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);

  const [productSearch, setProductSearch] = useState('');
  const [orderFilter, setOrderFilter] = useState('ALL');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsResponse, productResponse, categoryResponse, orderResponse, customerResponse] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/products', { params: { size: 500 } }),
        api.get('/categories'),
        api.get('/admin/orders'),
        api.get('/admin/users'),
      ]);
      setStats(statsResponse.data);
      setProducts(productResponse.data.products || []);
      setCategories(categoryResponse.data || []);
      setOrders(orderResponse.data || []);
      setCustomers((customerResponse.data || []).filter((customer) => customer.role === 'CUSTOMER'));
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load administration telemetry.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const submitProduct = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    // Format rich description with Brand & SKU for seamless database & search integration
    let finalDesc = productForm.description.trim();
    if (productForm.brand || productForm.sku) {
      const brandPrefix = productForm.brand ? `Brand: ${productForm.brand}` : '';
      const skuPart = productForm.sku ? `SKU: ${productForm.sku}` : '';
      const metaLine = [brandPrefix, skuPart].filter(Boolean).join(' | ');
      if (metaLine && !finalDesc.startsWith('Brand:')) {
        finalDesc = `${metaLine}. ${finalDesc}`;
      }
    }

    const payload = {
      name: productForm.name,
      sku: productForm.sku.trim(),
      description: finalDesc,
      categoryId: Number(productForm.categoryId),
      price: Number(productForm.price),
      discountPrice: productForm.discountPrice === '' || productForm.discountPrice === null ? null : Number(productForm.discountPrice),
      color: productForm.color || 'Standard',
      stockQuantity: Number(productForm.stockQuantity),
      rating: Number(productForm.rating || 4.8),
      imageUrl: productForm.imageUrl.trim() || null,
    };

    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct}`, payload);
      } else {
        await api.post('/products', payload);
      }
      setProductForm(emptyProduct);
      setEditingProduct(null);
      setShowProductForm(false);
      setMessage(editingProduct ? 'Product details updated successfully.' : 'New product created and live in storefront.');
      setTimeout(() => setMessage(''), 4000);
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to persist product.');
    } finally {
      setSaving(false);
    }
  };

  const editProduct = (p) => {
    setEditingProduct(p.id);
    const { brand, sku } = parseProductMeta(p.description, p.name, p.sku);
    // Strip meta prefix from description input for clean editing
    let cleanDesc = p.description || '';
    if (cleanDesc.startsWith('Brand:')) {
      const dotIdx = cleanDesc.indexOf('. ');
      if (dotIdx !== -1) cleanDesc = cleanDesc.substring(dotIdx + 2);
    }

    setProductForm({
      name: p.name || '',
      brand: brand || '',
      sku: sku || `NC-PR-${p.id}`,
      description: cleanDesc,
      categoryId: String(p.categoryId),
      price: String(p.price),
      discountPrice: p.discountPrice == null ? '' : String(p.discountPrice),
      color: p.color || '',
      stockQuantity: p.stockQuantity || 0,
      rating: p.rating || 4.8,
      imageUrl: p.imageUrl || '',
    });
    setShowProductForm(true);
    setSection('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product permanently? (Products linked to existing carts/orders cannot be removed).')) {
      return;
    }
    setError('');
    setMessage('');
    try {
      await api.delete(`/products/${id}`);
      setMessage('Product deleted.');
      setTimeout(() => setMessage(''), 4000);
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete product.');
    }
  };

  const submitCategory = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    try {
      if (editingCategory) {
        await api.put(`/categories/${editingCategory}`, categoryForm);
      } else {
        await api.post('/categories', categoryForm);
      }
      setCategoryForm(emptyCategory);
      setEditingCategory(null);
      setShowCategoryForm(false);
      setMessage(editingCategory ? 'Category updated.' : 'Category created.');
      setTimeout(() => setMessage(''), 4000);
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to save category.');
    } finally {
      setSaving(false);
    }
  };

  const deleteCategory = async (id) => {
    if (!window.confirm('Delete this category? (Category must not contain assigned products).')) {
      return;
    }
    setError('');
    try {
      await api.delete(`/categories/${id}`);
      setMessage('Category deleted.');
      setTimeout(() => setMessage(''), 4000);
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete category.');
    }
  };

  const changeOrderStatus = async (id, status) => {
    setError('');
    try {
      const { data } = await api.put(`/admin/orders/${id}/status`, null, { params: { status } });
      setOrders((current) => current.map((order) => (order.id === id ? data : order)));
      setMessage(`Order #${data.orderNumber} status changed to ${status}.`);
      setTimeout(() => setMessage(''), 4000);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to update status.');
    }
  };

  const markPaymentCollected = async (id) => {
    setError('');
    try {
      const { data } = await api.put(`/admin/orders/${id}/payment-collected`);
      setOrders((current) => current.map((order) => (order.id === id ? data : order)));
      setMessage(`Payment for order #${data.orderNumber} recorded as PAID.`);
      setTimeout(() => setMessage(''), 4000);
      const { data: refreshedStats } = await api.get('/admin/dashboard');
      setStats(refreshedStats);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to record payment collection.');
    }
  };

  const toggleCustomer = async (customer) => {
    setError('');
    try {
      const { data } = await api.put(`/admin/users/${customer.id}/enabled`, null, {
        params: { enabled: !customer.enabled },
      });
      setCustomers((current) => current.map((item) => (item.id === data.id ? data : item)));
      setMessage(`Customer account ${data.email} is now ${data.enabled ? 'Enabled' : 'Disabled'}.`);
      setTimeout(() => setMessage(''), 4000);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to toggle account status.');
    }
  };

  const categoryName = (id) => categories.find((c) => c.id === id)?.name || `Category #${id}`;

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      categoryName(p.categoryId).toLowerCase().includes(productSearch.toLowerCase()) ||
      (p.description && p.description.toLowerCase().includes(productSearch.toLowerCase()))
  );

  const filteredOrders = orders.filter((o) => {
    if (orderFilter === 'ALL') return true;
    return o.status === orderFilter;
  });

  return (
    <div className="nc-admin-layout">
      {/* Dark Navy Sidebar */}
      <aside className="nc-admin-sidebar">
        <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom border-white border-opacity-10">
          <Link to="/" className="text-decoration-none">
            <Logo variant="light" height={30} />
          </Link>
        </div>

        <div className="small text-uppercase text-white-50 fw-bold letter-spacing-1 mb-2 px-2" style={{ fontSize: '0.7rem' }}>
          Store Administration
        </div>

        <nav className="d-flex flex-column gap-1 mb-auto">
          <button
            type="button"
            className={`nc-admin-nav-item ${section === 'overview' ? 'active' : ''}`}
            onClick={() => setSection('overview')}
          >
            <LayoutDashboard size={18} /> Overview
          </button>

          <button
            type="button"
            className={`nc-admin-nav-item ${section === 'products' ? 'active' : ''}`}
            onClick={() => setSection('products')}
          >
            <Package size={18} /> Products
            <span className="badge bg-white bg-opacity-20 ms-auto small">{products.length}</span>
          </button>

          <button
            type="button"
            className={`nc-admin-nav-item ${section === 'categories' ? 'active' : ''}`}
            onClick={() => setSection('categories')}
          >
            <FolderTree size={18} /> Categories
            <span className="badge bg-white bg-opacity-20 ms-auto small">{categories.length}</span>
          </button>

          <button
            type="button"
            className={`nc-admin-nav-item ${section === 'orders' ? 'active' : ''}`}
            onClick={() => setSection('orders')}
          >
            <ShoppingBag size={18} /> Orders
            <span className="badge bg-white bg-opacity-20 ms-auto small">{orders.length}</span>
          </button>

          <button
            type="button"
            className={`nc-admin-nav-item ${section === 'customers' ? 'active' : ''}`}
            onClick={() => setSection('customers')}
          >
            <Users size={18} /> Customers
            <span className="badge bg-white bg-opacity-20 ms-auto small">{customers.length}</span>
          </button>
        </nav>

        {/* Bottom Store Link */}
        <div className="pt-3 border-top border-white border-opacity-10 mt-4">
          <Link to="/" className="nc-admin-nav-item text-white-50 mb-0">
            <Store size={18} /> View Storefront
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="nc-admin-content">
        {/* Header Bar */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 pb-3 border-bottom">
          <div>
            <h1 className="nc-section-title mb-1" style={{ fontSize: '1.75rem' }}>
              {section === 'overview' && 'Store Telemetry & KPIs'}
              {section === 'products' && 'Product Catalog Management'}
              {section === 'categories' && 'Category Taxonomy'}
              {section === 'orders' && 'Order Processing & Fulfillment'}
              {section === 'customers' && 'Customer Member Accounts'}
            </h1>
            <p className="text-muted small mb-0">Live database records and administrative controls.</p>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="nc-btn nc-btn-outline nc-btn-sm d-inline-flex align-items-center gap-2"
              onClick={loadDashboard}
              disabled={loading}
            >
              <RefreshCw size={14} className={loading ? 'spinner-border spinner-border-sm' : ''} />
              Refresh Data
            </button>
          </div>
        </div>

        {/* Global Feedback Messages */}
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

        {/* ========================================================= */}
        {/* SECTION: OVERVIEW                                         */}
        {/* ========================================================= */}
        {!loading && section === 'overview' && stats && (
          <div className="d-flex flex-column gap-4">
            {/* KPI Cards Grid */}
            <div className="row g-4">
              <div className="col-xl-3 col-sm-6">
                <div className="nc-stat-card">
                  <div>
                    <div className="small text-muted fw-semibold text-uppercase letter-spacing-1">Total Products</div>
                    <div className="nc-stat-value mt-1">{stats.totalProducts}</div>
                    <div className="small text-muted mt-1">Live in catalogue</div>
                  </div>
                  <div className="nc-stat-icon-wrap" style={{ background: '#EFF6FF', color: '#2563EB' }}>
                    <Package size={24} />
                  </div>
                </div>
              </div>

              <div className="col-xl-3 col-sm-6">
                <div className="nc-stat-card">
                  <div>
                    <div className="small text-muted fw-semibold text-uppercase letter-spacing-1">Active Customers</div>
                    <div className="nc-stat-value mt-1">{stats.totalCustomers}</div>
                    <div className="small text-muted mt-1">Registered members</div>
                  </div>
                  <div className="nc-stat-icon-wrap" style={{ background: '#F0FDF4', color: '#16A34A' }}>
                    <Users size={24} />
                  </div>
                </div>
              </div>

              <div className="col-xl-3 col-sm-6">
                <div className="nc-stat-card">
                  <div>
                    <div className="small text-muted fw-semibold text-uppercase letter-spacing-1">Total Orders</div>
                    <div className="nc-stat-value mt-1">{stats.totalOrders}</div>
                    <div className="small text-muted mt-1">All time orders</div>
                  </div>
                  <div className="nc-stat-icon-wrap" style={{ background: '#FAF5FF', color: '#9333EA' }}>
                    <ShoppingBag size={24} />
                  </div>
                </div>
              </div>

              <div className="col-xl-3 col-sm-6">
                <div className="nc-stat-card">
                  <div>
                    <div className="small text-muted fw-semibold text-uppercase letter-spacing-1">Collected Revenue</div>
                    <div className="nc-stat-value mt-1">${Number(stats.totalRevenue).toFixed(2)}</div>
                    <div className="small text-success mt-1 fw-semibold">Paid transactions</div>
                  </div>
                  <div className="nc-stat-icon-wrap" style={{ background: '#FFFBEB', color: '#D97706' }}>
                    <DollarSign size={24} />
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Visual Chart */}
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="nc-card-elevated p-4">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <h4 className="fw-bold text-dark mb-1">Sales & Revenue Telemetry</h4>
                      <p className="text-muted small mb-0">Overview of recent store revenue and order distribution.</p>
                    </div>
                    <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill small">
                      Live MySQL Database Sync
                    </span>
                  </div>

                  <div style={{ height: '220px', width: '100%', position: 'relative' }}>
                    <svg viewBox="0 0 700 200" className="w-100 h-100" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGradAdm" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <line x1="0" y1="50" x2="700" y2="50" stroke="#E2E8F0" strokeDasharray="4 4" />
                      <line x1="0" y1="100" x2="700" y2="100" stroke="#E2E8F0" strokeDasharray="4 4" />
                      <line x1="0" y1="150" x2="700" y2="150" stroke="#E2E8F0" strokeDasharray="4 4" />
                      <path
                        d="M0,160 Q100,120 200,130 T400,90 T600,60 T700,50 L700,200 L0,200 Z"
                        fill="url(#chartGradAdm)"
                      />
                      <path
                        d="M0,160 Q100,120 200,130 T400,90 T600,60 T700,50"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="3.5"
                      />
                      <circle cx="200" cy="130" r="5" fill="#14213D" stroke="#fff" strokeWidth="2" />
                      <circle cx="400" cy="90" r="5" fill="#14213D" stroke="#fff" strokeWidth="2" />
                      <circle cx="600" cy="60" r="5" fill="#14213D" stroke="#fff" strokeWidth="2" />
                      <circle cx="700" cy="50" r="6" fill="#2563EB" stroke="#fff" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="d-flex justify-content-between text-muted small mt-2">
                    <span>Baseline</span>
                    <span>Q2 Inventory</span>
                    <span>Q3 Catalogue Expansion</span>
                    <span>Current Active Quarter</span>
                  </div>
                </div>
              </div>

              {/* Order Status Distribution */}
              <div className="col-lg-4">
                <div className="nc-card-elevated p-4 h-100 d-flex flex-column">
                  <h4 className="fw-bold text-dark mb-3">Fulfillment Status</h4>
                  <div className="d-flex flex-column gap-3 my-auto">
                    {orderStatuses.map((st) => {
                      const count = orders.filter((o) => o.status === st).length;
                      const percent = orders.length > 0 ? Math.round((count / orders.length) * 100) : 0;
                      return (
                        <div key={st}>
                          <div className="d-flex justify-content-between small fw-semibold mb-1">
                            <span className="text-dark">{st}</span>
                            <span className="text-muted">{count} ({percent}%)</span>
                          </div>
                          <div className="progress" style={{ height: '7px' }}>
                            <div
                              className={`progress-bar ${
                                st === 'DELIVERED' ? 'bg-success' : st === 'CANCELLED' ? 'bg-danger' : 'bg-primary'
                              }`}
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="p-3 bg-light rounded-3 small text-muted mt-3">
                    COD orders are recognized as PAID upon physical delivery verification.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SECTION: PRODUCTS                                         */}
        {/* ========================================================= */}
        {!loading && section === 'products' && (
          <div className="d-flex flex-column gap-4">
            {/* Action Bar */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
              <div className="position-relative" style={{ minWidth: '280px' }}>
                <Search size={16} className="nc-search-icon" />
                <input
                  type="search"
                  className="nc-search-input"
                  placeholder="Search products, brand, or SKU..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                />
              </div>

              <button
                type="button"
                className="nc-btn nc-btn-primary nc-btn-sm d-inline-flex align-items-center gap-2"
                onClick={() => {
                  setEditingProduct(null);
                  setProductForm(emptyProduct);
                  setShowProductForm(!showProductForm);
                }}
              >
                {showProductForm ? <X size={16} /> : <Plus size={16} />}
                {showProductForm ? 'Close Form' : 'Add New Product'}
              </button>
            </div>

            {/* Create/Edit Product Form Drawer */}
            {showProductForm && (
              <div className="nc-card-elevated p-4 border-primary">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h4 className="fw-bold text-dark mb-0">
                    {editingProduct ? 'Edit Catalog Product' : 'Add New Product to Storefront'}
                  </h4>
                  <button
                    type="button"
                    className="btn btn-sm btn-link text-muted"
                    onClick={() => setShowProductForm(false)}
                  >
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={submitProduct}>
                  <div className="row g-3">
                    <div className="col-md-6 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-name">Product Name *</label>
                      <input
                        id="prod-name"
                        type="text"
                        className="nc-form-control"
                        placeholder="e.g. Apple AirPods Max"
                        value={productForm.name}
                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      />
                    </div>

                    <div className="col-md-3 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-brand">Brand *</label>
                      <input
                        id="prod-brand"
                        type="text"
                        className="nc-form-control"
                        placeholder="e.g. Apple"
                        value={productForm.brand}
                        onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-md-3 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-sku">SKU Code</label>
                      <input
                        id="prod-sku"
                        type="text"
                        className="nc-form-control"
                        placeholder="e.g. NC-EL-099"
                        value={productForm.sku}
                        onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-md-4 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-category">Category *</label>
                      <select
                        id="prod-category"
                        className="form-select nc-form-control"
                        value={productForm.categoryId}
                        onChange={(e) => setProductForm({ ...productForm, categoryId: e.target.value })}
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-4 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-price">Regular Price ($) *</label>
                      <input
                        id="prod-price"
                        type="number"
                        step="0.01"
                        min="0.01"
                        className="nc-form-control"
                        value={productForm.price}
                        onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-md-4 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-disc">Discount Price ($) (Optional)</label>
                      <input
                        id="prod-disc"
                        type="number"
                        step="0.01"
                        className="nc-form-control"
                        value={productForm.discountPrice || ''}
                        onChange={(e) => setProductForm({ ...productForm, discountPrice: e.target.value })}
                      />
                    </div>

                    <div className="col-md-4 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-color">Color / Finish</label>
                      <input
                        id="prod-color"
                        type="text"
                        className="nc-form-control"
                        placeholder="e.g. Space Gray"
                        value={productForm.color}
                        onChange={(e) => setProductForm({ ...productForm, color: e.target.value })}
                      />
                    </div>

                    <div className="col-md-4 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-stock">Stock Quantity *</label>
                      <input
                        id="prod-stock"
                        type="number"
                        min="0"
                        className="nc-form-control"
                        value={productForm.stockQuantity}
                        onChange={(e) => setProductForm({ ...productForm, stockQuantity: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-md-4 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-rating">Rating (0 - 5)</label>
                      <input
                        id="prod-rating"
                        type="number"
                        step="0.1"
                        min="0"
                        max="5"
                        className="nc-form-control"
                        value={productForm.rating}
                        onChange={(e) => setProductForm({ ...productForm, rating: e.target.value })}
                      />
                    </div>

                    <div className="col-12 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-img">Product Image URL / Asset</label>
                      <input
                        id="prod-img"
                        type="text"
                        className="nc-form-control mb-2"
                        value={productForm.imageUrl}
                        onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                      />

                      {/* Quick preset chips */}
                      <div className="d-flex align-items-center gap-1 flex-wrap">
                        <span className="small text-muted me-1">Presets:</span>
                        {SUGGESTED_IMAGES.map((img) => (
                          <button
                            key={img.label}
                            type="button"
                            className="btn btn-sm btn-light border py-0 px-2 small"
                            style={{ fontSize: '0.72rem' }}
                            onClick={() => setProductForm({ ...productForm, imageUrl: img.url })}
                          >
                            {img.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="col-12 nc-form-group">
                      <label className="nc-form-label" htmlFor="prod-desc">Product Description *</label>
                      <textarea
                        id="prod-desc"
                        rows="3"
                        className="form-control nc-form-control"
                        placeholder="Detailed specifications, material craftsmanship, and performance attributes..."
                        value={productForm.description}
                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="d-flex gap-2 mt-4">
                    <button type="submit" className="nc-btn nc-btn-primary" disabled={saving}>
                      {saving ? 'Saving to Database...' : editingProduct ? 'Update Product' : 'Publish Product to Store'}
                    </button>
                    <button
                      type="button"
                      className="nc-btn nc-btn-outline"
                      onClick={() => {
                        setShowProductForm(false);
                        setEditingProduct(null);
                        setProductForm(emptyProduct);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Products Table */}
            <div className="nc-card-elevated p-0 overflow-hidden">
              <div className="table-responsive">
                <table className="nc-table-custom">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock Status</th>
                      <th>Rating</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((p) => {
                      const { brand } = parseProductMeta(p.description, p.name);
                      return (
                        <tr key={p.id}>
                          <td>
                            <div className="d-flex align-items-center gap-3">
                              <div style={{ width: 48, height: 48, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
                                <ProductImage
                                  product={p}
                                  src={p.imageUrl}
                                  alt={p.name}
                                  keyword={p.name}
                                  className="w-100 h-100"
                                />
                              </div>
                              <div>
                                <div className="fw-bold text-dark">{p.name}</div>
                                <div className="small text-muted">
                                  {brand && <span className="fw-semibold text-primary me-2">{brand}</span>}
                                  {p.color && <span>Finish: {p.color}</span>}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="nc-badge nc-badge-blue">{categoryName(p.categoryId)}</span>
                          </td>
                          <td>
                            <div className="fw-bold text-dark">${Number(p.discountPrice || p.price).toFixed(2)}</div>
                            {p.discountPrice && (
                              <small className="text-muted text-decoration-line-through">
                                ${Number(p.price).toFixed(2)}
                              </small>
                            )}
                          </td>
                          <td>
                            {p.stockQuantity > 5 ? (
                              <span className="nc-badge nc-badge-success">{p.stockQuantity} in stock</span>
                            ) : p.stockQuantity > 0 ? (
                              <span className="nc-badge nc-badge-warning">Low: {p.stockQuantity}</span>
                            ) : (
                              <span className="nc-badge nc-badge-danger">Out of stock</span>
                            )}
                          </td>
                          <td className="text-warning fw-bold small">
                            ★ {p.rating ? Number(p.rating).toFixed(1) : '4.8'}
                          </td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-primary me-2 rounded-pill"
                              onClick={() => editProduct(p)}
                              title="Edit Product"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger rounded-pill"
                              onClick={() => deleteProduct(p.id)}
                              title="Delete Product"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredProducts.length === 0 && (
                      <tr>
                        <td colSpan="6" className="text-center py-5 text-muted">
                          No matching products found in catalog.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SECTION: CATEGORIES                                       */}
        {/* ========================================================= */}
        {!loading && section === 'categories' && (
          <div className="d-flex flex-column gap-4">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h4 className="fw-bold text-dark mb-1">Catalog Categories</h4>
                <p className="text-muted small mb-0">Organize and curate store department taxonomy.</p>
              </div>

              <button
                type="button"
                className="nc-btn nc-btn-primary nc-btn-sm d-inline-flex align-items-center gap-2"
                onClick={() => {
                  setEditingCategory(null);
                  setCategoryForm(emptyCategory);
                  setShowCategoryForm(!showCategoryForm);
                }}
              >
                {showCategoryForm ? <X size={16} /> : <Plus size={16} />}
                {showCategoryForm ? 'Close Form' : 'Add Category'}
              </button>
            </div>

            {/* Category Form */}
            {showCategoryForm && (
              <div className="nc-card-elevated p-4 border-primary">
                <h4 className="fw-bold text-dark mb-3">
                  {editingCategory ? 'Edit Category' : 'Create New Category'}
                </h4>
                <form onSubmit={submitCategory}>
                  <div className="row g-3">
                    <div className="col-md-4 nc-form-group">
                      <label className="nc-form-label" htmlFor="cat-name">Category Name *</label>
                      <input
                        id="cat-name"
                        type="text"
                        className="nc-form-control"
                        value={categoryForm.name}
                        onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-md-4 nc-form-group">
                      <label className="nc-form-label" htmlFor="cat-desc">Description</label>
                      <input
                        id="cat-desc"
                        type="text"
                        className="nc-form-control"
                        value={categoryForm.description}
                        onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                      />
                    </div>
                    <div className="col-md-4 nc-form-group">
                      <label className="nc-form-label" htmlFor="cat-img">Banner Image URL</label>
                      <input
                        id="cat-img"
                        type="text"
                        className="nc-form-control"
                        placeholder="e.g. /images/cat-electronics.jpg"
                        value={categoryForm.imageUrl}
                        onChange={(e) => setCategoryForm({ ...categoryForm, imageUrl: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="d-flex gap-2 mt-4">
                    <button type="submit" className="nc-btn nc-btn-primary" disabled={saving}>
                      {saving ? 'Saving...' : editingCategory ? 'Update Category' : 'Create Category'}
                    </button>
                    <button
                      type="button"
                      className="nc-btn nc-btn-outline"
                      onClick={() => setShowCategoryForm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Category Grid Cards */}
            <div className="row g-4">
              {categories.map((c) => (
                <div className="col-lg-4 col-md-6" key={c.id}>
                  <div className="nc-card-elevated p-0 overflow-hidden h-100 d-flex flex-column">
                    <div style={{ height: '140px', position: 'relative', overflow: 'hidden' }}>
                      <ProductImage
                        src={c.imageUrl}
                        alt={c.name}
                        keyword={c.name}
                        className="w-100 h-100"
                      />
                      <div className="nc-category-overlay p-3">
                        <h4 className="text-white fw-bold mb-0">{c.name}</h4>
                      </div>
                    </div>
                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <p className="small text-muted mb-3 flex-grow-1">
                        {c.description || 'No description provided.'}
                      </p>
                      <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                        <span className="small text-muted">ID: #{c.id}</span>
                        <div className="d-flex gap-1">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary rounded-pill"
                            onClick={() => {
                              setEditingCategory(c.id);
                              setCategoryForm({
                                name: c.name,
                                description: c.description || '',
                                imageUrl: c.imageUrl || '',
                              });
                              setShowCategoryForm(true);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                          >
                            <Edit2 size={13} /> Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger rounded-pill"
                            onClick={() => deleteCategory(c.id)}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SECTION: ORDERS                                           */}
        {/* ========================================================= */}
        {!loading && section === 'orders' && (
          <div className="d-flex flex-column gap-4">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div className="d-flex align-items-center gap-2">
                <span className="small fw-bold text-dark">Filter Status:</span>
                <div className="d-flex gap-1 flex-wrap">
                  {['ALL', ...orderStatuses].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`nc-btn nc-btn-sm ${orderFilter === st ? 'nc-btn-primary' : 'nc-btn-light'}`}
                      onClick={() => setOrderFilter(st)}
                      style={{ borderRadius: '999px', padding: '0.3rem 0.85rem' }}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="nc-card-elevated p-0 overflow-hidden">
              <div className="table-responsive">
                <table className="nc-table-custom">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Products</th>
                      <th>Total</th>
                      <th>Payment</th>
                      <th>Fulfillment Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td>
                          <div className="fw-bold text-dark">{order.orderNumber}</div>
                          <small className="text-muted">
                            {order.createdAt ? new Date(order.createdAt).toLocaleString() : ''}
                          </small>
                        </td>
                        <td>Customer #{order.userId}</td>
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
                        <td className="fw-bold text-dark">
                          ${Number(order.totalAmount).toFixed(2)}
                        </td>
                        <td>
                          <span
                            className={`nc-badge ${
                              order.paymentStatus === 'PAID' ? 'nc-badge-success' : 'nc-badge-warning'
                            }`}
                          >
                            {order.paymentStatus}
                          </span>
                          <small className="d-block text-muted mt-1">
                            {order.paymentMethod === 'SIMULATED_ONLINE'
                              ? 'Simulated Online'
                              : 'Cash On Delivery'}
                          </small>
                        </td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <select
                              className="form-select form-select-sm nc-form-control"
                              style={{ width: '150px' }}
                              value={order.status}
                              onChange={(e) => changeOrderStatus(order.id, e.target.value)}
                            >
                              {orderStatuses.map((st) => (
                                <option key={st} value={st}>{st}</option>
                              ))}
                            </select>

                            {order.paymentMethod === 'CASH_ON_DELIVERY' &&
                              order.status === 'DELIVERED' &&
                              order.paymentStatus === 'PENDING' && (
                                <button
                                  type="button"
                                  className="nc-btn nc-btn-primary nc-btn-sm"
                                  onClick={() => markPaymentCollected(order.id)}
                                >
                                  Mark Collected
                                </button>
                              )}
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredOrders.length === 0 && (
                      <tr>
                        <td colSpan="6" className="text-center py-5 text-muted">
                          No orders found matching the selected criteria.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SECTION: CUSTOMERS                                        */}
        {/* ========================================================= */}
        {!loading && section === 'customers' && (
          <div className="d-flex flex-column gap-4">
            <div className="nc-card-elevated p-0 overflow-hidden">
              <div className="table-responsive">
                <table className="nc-table-custom">
                  <thead>
                    <tr>
                      <th>Customer Name</th>
                      <th>Email Address</th>
                      <th>Phone</th>
                      <th>Status</th>
                      <th className="text-end">Account Control</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((c) => (
                      <tr key={c.id}>
                        <td className="fw-bold text-dark">{c.fullName || 'Anonymous Member'}</td>
                        <td>{c.email}</td>
                        <td>{c.phoneNumber || '—'}</td>
                        <td>
                          <span className={`nc-badge ${c.enabled ? 'nc-badge-success' : 'nc-badge-danger'}`}>
                            {c.enabled ? 'Active Account' : 'Suspended'}
                          </span>
                        </td>
                        <td className="text-end">
                          <button
                            type="button"
                            className={`btn btn-sm rounded-pill ${
                              c.enabled ? 'btn-outline-danger' : 'btn-outline-success'
                            }`}
                            onClick={() => toggleCustomer(c)}
                          >
                            {c.enabled ? 'Disable Account' : 'Enable Account'}
                          </button>
                        </td>
                      </tr>
                    ))}
                    {customers.length === 0 && (
                      <tr>
                        <td colSpan="5" className="text-center py-5 text-muted">
                          No customer accounts found in database.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
