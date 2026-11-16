import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  SlidersHorizontal,
  Search,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Star,
  Check,
  RefreshCw,
  Filter
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { uniqueProducts } from '../services/productCatalog';

const POPULAR_BRANDS = [
  'Apple',
  'Sony',
  'Bose',
  'Samsung',
  'Dell',
  'Lenovo',
  'Nike',
  'Barbour',
  'Omega',
  'Rimowa',
  'Breville',
  'Dyson',
  'SkinCeuticals',
  'Aesop',
];

const PRICE_PRESETS = [
  { label: 'All Prices', min: '', max: '' },
  { label: 'Under $100', min: '0', max: '100' },
  { label: '$100 – $500', min: '100', max: '500' },
  { label: '$500 – $1,000', min: '500', max: '1000' },
  { label: '$1,000 & Above', min: '1000', max: '' },
];

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL query parameters
  const keyword = searchParams.get('keyword') || '';
  const categoryId = searchParams.get('categoryId') || '';
  const brand = searchParams.get('brand') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const inStock = searchParams.get('inStock') === 'true';
  const minRating = searchParams.get('minRating') || '';
  const sortBy = searchParams.get('sortBy') || 'newest';
  const page = parseInt(searchParams.get('page') || '1', 10);
  const pageSize = 12;

  // Local state for price inputs
  const [customMin, setCustomMin] = useState(minPrice);
  const [customMax, setCustomMax] = useState(maxPrice);
  const [searchInput, setSearchInput] = useState(keyword);

  // Sync state if URL changes
  useEffect(() => {
    setSearchInput(keyword);
    setCustomMin(minPrice);
    setCustomMax(maxPrice);
  }, [keyword, minPrice, maxPrice]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    // If a brand is selected, we combine it with keyword or query keyword
    const effectiveKeyword = brand ? `${brand} ${keyword}`.trim() : keyword;

    const params = {
      keyword: effectiveKeyword || undefined,
      categoryId: categoryId ? Number(categoryId) : undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      inStock: inStock ? true : undefined,
      minRating: minRating ? Number(minRating) : undefined,
      sortBy: sortBy || 'newest',
      page: page,
      size: pageSize,
    };

    Promise.all([api.get('/products', { params }), api.get('/categories')])
      .then(([productResponse, categoryResponse]) => {
        if (!active) return;
        setProducts(uniqueProducts(productResponse.data.products || []));
        setTotalProducts(productResponse.data.total || 0);
        setCategories(categoryResponse.data || []);
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.data?.message || 'Unable to load catalog products.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [keyword, categoryId, brand, minPrice, maxPrice, inStock, minRating, sortBy, page]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === null || value === '' || value === false || value === undefined) {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
    // Reset to page 1 whenever filter changes (unless changing page)
    if (key !== 'page') {
      next.delete('page');
    }
    setSearchParams(next);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParam('keyword', searchInput.trim());
  };

  const handlePriceApply = (e) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (customMin) next.set('minPrice', customMin);
    else next.delete('minPrice');

    if (customMax) next.set('maxPrice', customMax);
    else next.delete('maxPrice');

    next.delete('page');
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchInput('');
    setCustomMin('');
    setCustomMax('');
    setSearchParams(new URLSearchParams());
  };

  const categoryNames = new Map(categories.map((c) => [c.id, c.name]));
  const currentCategoryName = categoryId ? categoryNames.get(Number(categoryId)) : null;

  const totalPages = Math.ceil(totalProducts / pageSize);

  const hasActiveFilters = Boolean(
    keyword || categoryId || brand || minPrice || maxPrice || inStock || minRating
  );

  return (
    <div className="container py-5">
      {/* Breadcrumb Navigation */}
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small text-muted">
          <li className="breadcrumb-item"><Link to="/" className="text-muted">Home</Link></li>
          <li className="breadcrumb-item active text-dark fw-semibold" aria-current="page">Catalog</li>
          {currentCategoryName && (
            <li className="breadcrumb-item active text-primary fw-bold" aria-current="page">
              {currentCategoryName}
            </li>
          )}
        </ol>
      </nav>

      {/* Top Title & Toolbar */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 pb-3 border-bottom">
        <div>
          <h1 className="nc-section-title mb-1" style={{ fontSize: '2rem' }}>
            {keyword
              ? `Search: "${keyword}"`
              : currentCategoryName
              ? currentCategoryName
              : brand
              ? `${brand} Collection`
              : 'Curated Boutique Catalog'}
          </h1>
          <p className="text-muted small mb-0">
            {loading ? 'Querying inventory...' : `Showing ${products.length} of ${totalProducts} authentic items`}
          </p>
        </div>

        {/* Search bar & Sort Controls */}
        <div className="d-flex align-items-center gap-3 flex-wrap">
          {/* Mobile Filter Toggle */}
          <button
            type="button"
            className="nc-btn nc-btn-outline nc-btn-sm d-lg-none"
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
          >
            <Filter size={16} /> Filters {hasActiveFilters && '•'}
          </button>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="position-relative" style={{ minWidth: '220px' }}>
            <Search size={15} className="nc-search-icon" />
            <input
              type="search"
              className="nc-search-input"
              placeholder="Search title, brand, SKU..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </form>

          {/* Sort By Dropdown */}
          <div className="d-flex align-items-center gap-2">
            <label htmlFor="shop-sort-select" className="small text-muted fw-semibold text-nowrap d-none d-sm-inline">
              Sort:
            </label>
            <select
              id="shop-sort-select"
              className="form-select form-select-sm nc-form-control"
              style={{ width: '185px' }}
              value={sortBy}
              onChange={(e) => updateParam('sortBy', e.target.value)}
            >
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Pills Bar */}
      {hasActiveFilters && (
        <div className="d-flex flex-wrap align-items-center gap-2 mb-4 p-2 bg-light rounded-3 border">
          <span className="small fw-bold text-muted ms-2">Active:</span>

          {keyword && (
            <span className="badge bg-white text-dark border px-2 py-1 rounded-pill small d-flex align-items-center gap-1">
              Search: "{keyword}"
              <button type="button" className="btn-close btn-close-sm" onClick={() => updateParam('keyword', '')} />
            </span>
          )}

          {categoryId && currentCategoryName && (
            <span className="badge bg-white text-dark border px-2 py-1 rounded-pill small d-flex align-items-center gap-1">
              Category: {currentCategoryName}
              <button type="button" className="btn-close btn-close-sm" onClick={() => updateParam('categoryId', '')} />
            </span>
          )}

          {brand && (
            <span className="badge bg-white text-dark border px-2 py-1 rounded-pill small d-flex align-items-center gap-1">
              Brand: {brand}
              <button type="button" className="btn-close btn-close-sm" onClick={() => updateParam('brand', '')} />
            </span>
          )}

          {(minPrice || maxPrice) && (
            <span className="badge bg-white text-dark border px-2 py-1 rounded-pill small d-flex align-items-center gap-1">
              Price: ${minPrice || '0'} – ${maxPrice || '∞'}
              <button
                type="button"
                className="btn-close btn-close-sm"
                onClick={() => {
                  const next = new URLSearchParams(searchParams);
                  next.delete('minPrice');
                  next.delete('maxPrice');
                  setSearchParams(next);
                }}
              />
            </span>
          )}

          {inStock && (
            <span className="badge bg-white text-dark border px-2 py-1 rounded-pill small d-flex align-items-center gap-1">
              In Stock Only
              <button type="button" className="btn-close btn-close-sm" onClick={() => updateParam('inStock', false)} />
            </span>
          )}

          {minRating && (
            <span className="badge bg-white text-dark border px-2 py-1 rounded-pill small d-flex align-items-center gap-1">
              Rating: {minRating}★+
              <button type="button" className="btn-close btn-close-sm" onClick={() => updateParam('minRating', '')} />
            </span>
          )}

          <button
            type="button"
            className="btn btn-link text-danger p-0 ms-auto me-2 small fw-semibold text-decoration-none"
            onClick={clearAllFilters}
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Grid with Sidebar Filter */}
      <div className="row g-4 align-items-start">
        {/* Left Sidebar Filter (Responsive) */}
        <aside className={`col-lg-3 ${mobileFilterOpen ? 'd-block' : 'd-none d-lg-block'}`}>
          <div className="nc-card-elevated p-4 position-sticky" style={{ top: '90px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
              <h5 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                <SlidersHorizontal size={17} /> Filter Catalog
              </h5>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn-link text-danger p-0 small text-decoration-none"
                  onClick={clearAllFilters}
                >
                  Reset
                </button>
              )}
            </div>

            {/* Categories */}
            <div className="mb-4">
              <label className="nc-form-label text-uppercase text-muted" style={{ fontSize: '0.75rem' }}>
                Categories
              </label>
              <div className="d-flex flex-column gap-1">
                <button
                  type="button"
                  className={`btn btn-sm text-start py-1 px-2 rounded-2 ${
                    !categoryId ? 'fw-bold text-primary bg-light' : 'text-dark'
                  }`}
                  onClick={() => updateParam('categoryId', '')}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`btn btn-sm text-start py-1 px-2 rounded-2 ${
                      String(cat.id) === categoryId ? 'fw-bold text-primary bg-light' : 'text-dark'
                    }`}
                    onClick={() => updateParam('categoryId', cat.id)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div className="mb-4">
              <label className="nc-form-label text-uppercase text-muted" style={{ fontSize: '0.75rem' }}>
                Featured Brands
              </label>
              <div className="d-flex flex-wrap gap-1">
                {POPULAR_BRANDS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`btn btn-sm py-1 px-2 rounded-pill small ${
                      brand === b ? 'btn-primary' : 'btn-outline-secondary'
                    }`}
                    style={{ fontSize: '0.75rem' }}
                    onClick={() => updateParam('brand', brand === b ? '' : b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Presets & Custom Range */}
            <div className="mb-4">
              <label className="nc-form-label text-uppercase text-muted" style={{ fontSize: '0.75rem' }}>
                Price Range
              </label>
              <div className="d-flex flex-column gap-1 mb-2">
                {PRICE_PRESETS.map((p, idx) => {
                  const isSelected = minPrice === p.min && maxPrice === p.max;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`btn btn-sm text-start py-1 px-2 rounded-2 ${
                        isSelected ? 'fw-bold text-primary bg-light' : 'text-dark'
                      }`}
                      style={{ fontSize: '0.82rem' }}
                      onClick={() => {
                        const next = new URLSearchParams(searchParams);
                        if (p.min) next.set('minPrice', p.min);
                        else next.delete('minPrice');
                        if (p.max) next.set('maxPrice', p.max);
                        else next.delete('maxPrice');
                        next.delete('page');
                        setSearchParams(next);
                      }}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>

              {/* Custom Min / Max inputs */}
              <form onSubmit={handlePriceApply} className="d-flex align-items-center gap-1 mt-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="form-control form-control-sm nc-form-control p-1 text-center"
                  style={{ width: '70px', fontSize: '0.8rem' }}
                  value={customMin}
                  onChange={(e) => setCustomMin(e.target.value)}
                />
                <span className="text-muted">–</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="form-control form-control-sm nc-form-control p-1 text-center"
                  style={{ width: '70px', fontSize: '0.8rem' }}
                  value={customMax}
                  onChange={(e) => setCustomMax(e.target.value)}
                />
                <button type="submit" className="btn btn-sm btn-outline-primary p-1 px-2" style={{ fontSize: '0.78rem' }}>
                  Go
                </button>
              </form>
            </div>

            {/* Customer Rating Filter */}
            <div className="mb-4">
              <label className="nc-form-label text-uppercase text-muted" style={{ fontSize: '0.75rem' }}>
                Minimum Rating
              </label>
              <div className="d-flex flex-column gap-1">
                {['4.8', '4.5', '4.0'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`btn btn-sm text-start py-1 px-2 rounded-2 d-flex align-items-center gap-1 ${
                      minRating === r ? 'fw-bold text-primary bg-light' : 'text-dark'
                    }`}
                    style={{ fontSize: '0.82rem' }}
                    onClick={() => updateParam('minRating', minRating === r ? '' : r)}
                  >
                    <span className="text-warning">★</span> {r} Stars & Above
                  </button>
                ))}
              </div>
            </div>

            {/* Stock Availability Switch */}
            <div className="pt-2 border-top">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="stockSwitch"
                  checked={inStock}
                  onChange={(e) => updateParam('inStock', e.target.checked)}
                />
                <label className="form-check-label small fw-semibold text-dark" htmlFor="stockSwitch">
                  In Stock Only
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Product Grid */}
        <div className="col-lg-9">
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary my-4" role="status">
                <span className="visually-hidden">Loading products...</span>
              </div>
              <p className="text-muted">Loading verified boutique catalog...</p>
            </div>
          )}

          {error && (
            <div className="alert alert-danger rounded-4 p-4 shadow-sm" role="alert">
              <h5 className="alert-heading fw-bold">Inventory Notice</h5>
              <p className="mb-0">{error}</p>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="nc-card-elevated text-center py-5">
              <div className="nc-empty-icon-wrap mx-auto">
                <Search size={36} />
              </div>
              <h3 className="fw-bold text-dark mb-2">No Matching Products</h3>
              <p className="text-muted mx-auto" style={{ maxWidth: '420px' }}>
                We couldn't find items matching your active combination of filters. Try clearing some filters or searching with another keyword.
              </p>
              <button type="button" className="nc-btn nc-btn-primary mt-3" onClick={clearAllFilters}>
                Reset All Filters
              </button>
            </div>
          )}

          {!loading && products.length > 0 && (
            <>
              <div className="row g-4">
                {products.map((product) => (
                  <div className="col-xl-4 col-md-6" key={product.id}>
                    <ProductCard
                      product={product}
                      categoryName={categoryNames.get(product.categoryId)}
                    />
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-between align-items-center mt-5 pt-4 border-top">
                  <div className="small text-muted">
                    Page <strong>{page}</strong> of <strong>{totalPages}</strong> ({totalProducts} total items)
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <button
                      type="button"
                      className="nc-btn nc-btn-outline nc-btn-sm"
                      disabled={page <= 1}
                      onClick={() => updateParam('page', page - 1)}
                    >
                      <ChevronLeft size={16} /> Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                      <button
                        key={pNum}
                        type="button"
                        className={`nc-btn nc-btn-sm ${page === pNum ? 'nc-btn-primary' : 'nc-btn-light'}`}
                        style={{ minWidth: 36, padding: '0.35rem 0.65rem' }}
                        onClick={() => updateParam('page', pNum)}
                      >
                        {pNum}
                      </button>
                    ))}

                    <button
                      type="button"
                      className="nc-btn nc-btn-outline nc-btn-sm"
                      disabled={page >= totalPages}
                      onClick={() => updateParam('page', page + 1)}
                    >
                      Next <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
