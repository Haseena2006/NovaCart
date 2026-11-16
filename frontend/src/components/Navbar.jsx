import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, User, Search, Menu, X, ArrowRight, ShieldCheck, ChevronDown, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Logo from './Logo';
import api from '../services/api';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const [keyword, setKeyword] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    api.get('/categories')
      .then(({ data }) => setCategories(data || []))
      .catch(() => {});
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setShowUserMenu(false);
  }, [location.pathname]);

  const search = (event) => {
    event.preventDefault();
    if (keyword.trim()) {
      navigate(`/shop?keyword=${encodeURIComponent(keyword.trim())}`);
    } else {
      navigate('/shop');
    }
  };

  const handleLogout = async () => {
    setLogoutError('');
    setShowUserMenu(false);
    try {
      await logout();
    } catch {
      setLogoutError('Session ended locally.');
    } finally {
      navigate('/');
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="nc-navbar">
      {/* Micro Announcement Bar */}
      <div style={{ background: 'var(--nc-navy-950)', color: '#CBD5E1', fontSize: '0.78rem', padding: '0.4rem 0' }}>
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <span className="badge rounded-pill" style={{ background: 'var(--nc-blue-600)', color: '#fff', fontSize: '0.65rem', padding: '0.2rem 0.5rem' }}>
              Complimentary
            </span>
            <span className="d-none d-sm-inline">Thoughtful finds for everyday living</span>
            <span className="d-sm-none">Discover something good</span>
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="d-none d-md-flex align-items-center gap-1 text-light">
              <ShieldCheck size={14} className="text-info" /> A considered collection
            </span>
            <Link to="/contact" className="text-light text-decoration-none hover-white">Support</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container">
        <div className="nc-nav-container">
          {/* Brand Logo */}
          <Link to="/" className="d-flex align-items-center text-decoration-none">
            <Logo variant="dark" height={34} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="d-none d-lg-flex align-items-center gap-1">
            <Link to="/" className={`nc-nav-link ${isActive('/') ? 'active' : ''}`}>
              Home
            </Link>
            <Link to="/shop" className={`nc-nav-link ${isActive('/shop') ? 'active' : ''}`}>
              Shop All
            </Link>

            {/* Categories dropdown / quick link */}
            <div className="dropdown position-relative d-inline-block">
              <Link to="/shop" className="nc-nav-link d-flex align-items-center gap-1" data-bs-toggle="dropdown">
                Categories <ChevronDown size={14} />
              </Link>
              {categories.length > 0 && (
                <ul className="dropdown-menu shadow-lg border-0 rounded-4 p-2 mt-1">
                  {categories.map((cat) => (
                    <li key={cat.id}>
                      <Link className="dropdown-item rounded-3 py-2 px-3 fw-medium" to={`/shop?categoryId=${cat.id}`}>
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                  <li><hr className="dropdown-divider my-1" /></li>
                  <li>
                    <Link className="dropdown-item rounded-3 py-2 px-3 text-primary fw-semibold" to="/shop">
                      Browse All Categories →
                    </Link>
                  </li>
                </ul>
              )}
            </div>

            <Link to="/about" className={`nc-nav-link ${isActive('/about') ? 'active' : ''}`}>
              About
            </Link>
            <Link to="/contact" className={`nc-nav-link ${isActive('/contact') ? 'active' : ''}`}>
              Contact
            </Link>
          </nav>

          {/* Search Box */}
          <form className="nc-search-container d-none d-md-block" onSubmit={search}>
            <Search size={16} className="nc-search-icon" />
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search premium products..."
              className="nc-search-input"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </form>

          {/* Action Icons */}
          <div className="d-flex align-items-center gap-2">
            {/* Wishlist button */}
            {user && (
              <Link to="/wishlist" className="nc-icon-btn" aria-label="Wishlist" title="My Wishlist">
                <Heart size={19} />
              </Link>
            )}

            {/* Cart Button with Count Badge */}
            <Link to="/cart" className="nc-icon-btn" aria-label="Shopping Cart" title="View Cart">
              <ShoppingBag size={19} />
              {cartCount > 0 && (
                <span className="nc-badge-counter">{cartCount}</span>
              )}
            </Link>

            {/* User Account / Auth */}
            {user ? (
              <div className="position-relative">
                <button
                  type="button"
                  className="nc-icon-btn"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  aria-label="User Account Menu"
                  title={user.fullName || user.email}
                >
                  <User size={19} />
                </button>

                {showUserMenu && (
                  <div
                    className="position-absolute end-0 mt-2 bg-white rounded-4 shadow-lg border p-3"
                    style={{ minWidth: '220px', zIndex: 1050 }}
                  >
                    <div className="border-bottom pb-2 mb-2">
                      <div className="fw-bold text-dark text-truncate">{user.fullName || 'NovaCart Member'}</div>
                      <div className="small text-muted text-truncate">{user.email}</div>
                      <span className="nc-badge nc-badge-navy mt-1">
                        {user.role === 'ADMIN' ? 'Administrator' : 'Customer Member'}
                      </span>
                    </div>

                    <Link
                      to={user.role === 'ADMIN' ? '/admin' : '/dashboard'}
                      className="dropdown-item py-2 px-2 rounded-2 fw-semibold"
                      onClick={() => setShowUserMenu(false)}
                    >
                      {user.role === 'ADMIN' ? 'Admin Dashboard' : 'My Account & Orders'}
                    </Link>

                    <Link
                      to="/wishlist"
                      className="dropdown-item py-2 px-2 rounded-2"
                      onClick={() => setShowUserMenu(false)}
                    >
                      My Wishlist
                    </Link>

                    <hr className="my-2" />

                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center gap-2"
                      onClick={handleLogout}
                    >
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="d-none d-sm-flex align-items-center gap-2">
                <Link to="/login" className="nc-btn nc-btn-outline nc-btn-sm">
                  Sign In
                </Link>
                <Link to="/register" className="nc-btn nc-btn-primary nc-btn-sm">
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              className="nc-icon-btn d-lg-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="d-md-none pb-3">
          <form onSubmit={search}>
            <div className="nc-search-container w-100 max-w-100">
              <Search size={16} className="nc-search-icon" />
              <input
                type="search"
                aria-label="Search products"
                placeholder="Search products..."
                className="nc-search-input w-100"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
          </form>
        </div>

        {/* Mobile Collapse Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="d-lg-none bg-white rounded-4 shadow-lg border p-4 mb-3">
            <nav className="d-flex flex-column gap-2 mb-3">
              <Link to="/" className="nc-nav-link py-2" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link to="/shop" className="nc-nav-link py-2" onClick={() => setMobileMenuOpen(false)}>
                Shop Catalog
              </Link>
              <Link to="/about" className="nc-nav-link py-2" onClick={() => setMobileMenuOpen(false)}>
                About NovaCart
              </Link>
              <Link to="/contact" className="nc-nav-link py-2" onClick={() => setMobileMenuOpen(false)}>
                Contact Support
              </Link>
            </nav>

            {!user ? (
              <div className="d-flex flex-column gap-2 pt-2 border-top">
                <Link to="/login" className="nc-btn nc-btn-outline w-100" onClick={() => setMobileMenuOpen(false)}>
                  Sign In
                </Link>
                <Link to="/register" className="nc-btn nc-btn-primary w-100" onClick={() => setMobileMenuOpen(false)}>
                  Create Account
                </Link>
              </div>
            ) : (
              <div className="d-flex flex-column gap-2 pt-2 border-top">
                <Link
                  to={user.role === 'ADMIN' ? '/admin' : '/dashboard'}
                  className="nc-btn nc-btn-primary w-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {user.role === 'ADMIN' ? 'Admin Portal' : 'My Account'}
                </Link>
                <button type="button" className="nc-btn nc-btn-outline w-100 text-danger" onClick={handleLogout}>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {logoutError && (
        <div className="bg-warning-subtle text-dark py-1 text-center small border-top" role="alert">
          {logoutError}
        </div>
      )}
    </header>
  );
}
