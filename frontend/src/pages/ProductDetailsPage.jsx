import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ShoppingBag,
  Zap,
  Heart,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  Plus,
  Minus,
  MessageSquare,
  ArrowRight
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/ProductImage';
import ProductCard, { parseProductMeta } from '../components/ProductCard';
import { getProductSku, uniqueProducts } from '../services/productCatalog';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [category, setCategory] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setMessage('');

    Promise.all([
      api.get(`/products/${id}`),
      api.get('/categories'),
      api.get(`/products/${id}/reviews`),
      api.get('/products', { params: { size: 500 } }),
    ])
      .then(([productResponse, categoryResponse, reviewResponse, catalogResponse]) => {
        if (!active) return;
        const found = productResponse.data;
        const catalogCategories = categoryResponse.data || [];
        setProduct(found);
        setCategories(catalogCategories);
        setCategory(catalogCategories.find((item) => item.id === found.categoryId)?.name || 'Curated Collection');
        setReviews(reviewResponse.data || []);

        const foundSku = getProductSku(found);
        const all = uniqueProducts(catalogResponse.data?.products || []).filter(
          (item) => String(item.id) !== String(found.id) && getProductSku(item) !== foundSku
        );
        const related = all.filter((item) => item.categoryId === found.categoryId).slice(0, 4);
        setRelatedProducts(related.length > 0 ? related : all.slice(0, 4));
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.status === 404 ? 'This product could not be located in our catalog.' : 'Unable to load product details.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleQuantityChange = (delta) => {
    if (!product) return;
    const next = quantity + delta;
    if (next >= 1 && next <= product.stockQuantity) {
      setQuantity(next);
    }
  };

  const addToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setAddingToCart(true);
    setMessage('');
    try {
      await addItem(product.id, quantity);
      setMessage(`Added ${quantity} item(s) to your bag.`);
      setTimeout(() => setMessage(''), 4000);
    } catch (requestError) {
      setMessage(requestError.response?.data?.message || 'Unable to add this item to bag.');
    } finally {
      setAddingToCart(false);
    }
  };

  const buyNow = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setBuyingNow(true);
    try {
      await addItem(product.id, quantity);
      navigate('/checkout');
    } catch (requestError) {
      setMessage(requestError.response?.data?.message || 'Unable to proceed to checkout.');
      setBuyingNow(false);
    }
  };

  const addToWishlist = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setMessage('');
    try {
      await api.post('/wishlist', null, { params: { productId: product.id } });
      setMessage('Saved to your private wishlist.');
      setTimeout(() => setMessage(''), 4000);
    } catch (requestError) {
      setMessage(requestError.response?.data?.message || 'Unable to save to wishlist.');
    }
  };

  const submitReview = async (event) => {
    event.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setReviewError('');
    try {
      await api.post(`/products/${id}/reviews`, reviewForm);
      const { data } = await api.get(`/products/${id}/reviews`);
      setReviews(data);
      setReviewForm({ rating: 5, comment: '' });
      setMessage('Thank you for submitting your verified customer review.');
      setTimeout(() => setMessage(''), 4000);
    } catch (requestError) {
      setReviewError(requestError.response?.data?.message || 'Unable to submit review.');
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary my-5" role="status">
          <span className="visually-hidden">Loading product...</span>
        </div>
        <p className="text-muted">Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container py-5">
        <div className="nc-card-elevated text-center py-5 my-5">
          <h3 className="fw-bold text-dark mb-3">Product Notice</h3>
          <p className="text-muted mb-4">{error || 'Product not found.'}</p>
          <Link to="/shop" className="nc-btn nc-btn-primary">
            Return to Boutique Catalog
          </Link>
        </div>
      </div>
    );
  }

  const { brand, sku } = parseProductMeta(product.description, product.name, product.sku);

  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : null;

  return (
    <div className="container py-5">
      {/* Breadcrumb Navigation */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb small text-muted">
          <li className="breadcrumb-item"><Link to="/" className="text-muted">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/shop" className="text-muted">Catalog</Link></li>
          {category && (
            <li className="breadcrumb-item">
              <Link to={`/shop?categoryId=${product.categoryId}`} className="text-muted">
                {category}
              </Link>
            </li>
          )}
          <li className="breadcrumb-item active text-dark fw-semibold" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      {/* Main Product Showcase Grid */}
      <div className="row g-5 align-items-start mb-5">
        {/* Left Column: Product Showcase Imagery */}
        <div className="col-lg-6">
          <div className="position-sticky" style={{ top: '100px' }}>
            <div className="nc-card-elevated p-2 overflow-hidden position-relative">
              <ProductImage
                product={product}
                src={product.imageUrl}
                alt={product.name}
                keyword={product.name}
                style={{ height: '520px', borderRadius: '16px' }}
                className="w-100"
              />

              {discountPercent && (
                <div className="position-absolute top-0 start-0 m-3">
                  <span className="badge rounded-pill bg-danger text-white fw-bold px-3 py-2">
                    -{discountPercent}% OFF
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Specifications & Purchasing Controls */}
        <div className="col-lg-6">
          <div className="d-flex flex-column gap-3">
            {/* Category & Brand Header */}
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-2">
                {brand && (
                  <span className="badge bg-primary-subtle text-primary fw-bold text-uppercase px-2 py-1 small">
                    {brand}
                  </span>
                )}
                <span className="nc-product-category text-muted" style={{ fontSize: '0.85rem' }}>
                  {category}
                </span>
              </div>

              <div className="d-flex align-items-center gap-1 text-warning fw-bold small">
                <Star size={16} fill="#F59E0B" color="#F59E0B" />
                <span>{product.rating ? Number(product.rating).toFixed(1) : '4.9'}</span>
                <span className="text-muted fw-normal">({reviews.length} reviews)</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="nc-section-title mb-1" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)' }}>
              {product.name}
            </h1>

            {/* SKU */}
            {sku && (
              <div className="small text-muted font-monospace">
                SKU: <span className="text-dark fw-bold">{sku}</span>
              </div>
            )}

            {/* Pricing Section */}
            <div className="d-flex align-items-baseline gap-3 my-2">
              <span className="display-6 fw-extrabold text-dark" style={{ letterSpacing: '-0.03em' }}>
                ${Number(product.discountPrice || product.price).toFixed(2)}
              </span>
              {product.discountPrice && (
                <span className="fs-5 text-muted text-decoration-line-through">
                  ${Number(product.price).toFixed(2)}
                </span>
              )}
            </div>

            {/* Description Preview */}
            <p className="text-muted" style={{ lineHeight: '1.7', fontSize: '1.02rem' }}>
              {product.description || 'Designed with premium materials, this authentic piece embodies modern function and understated elegance.'}
            </p>

            {/* Product Attributes (Color, Stock) */}
            <div className="d-flex flex-column gap-3 py-3 border-top border-bottom my-2">
              {product.color && (
                <div className="d-flex align-items-center justify-content-between">
                  <span className="small text-muted fw-semibold">Signature Finish:</span>
                  <span className="badge bg-light text-dark border px-3 py-2 rounded-pill fw-semibold">
                    {product.color}
                  </span>
                </div>
              )}

              <div className="d-flex align-items-center justify-content-between">
                <span className="small text-muted fw-semibold">Availability Status:</span>
                {product.stockQuantity > 0 ? (
                  <span className="nc-badge nc-badge-success">
                    <Check size={14} /> In Stock ({product.stockQuantity} units available)
                  </span>
                ) : (
                  <span className="nc-badge nc-badge-danger">
                    Currently Sold Out
                  </span>
                )}
              </div>
            </div>

            {/* Quantity Stepper & Actions */}
            {product.stockQuantity > 0 && (
              <div className="d-flex flex-column gap-3 mt-2">
                <div className="d-flex align-items-center gap-3">
                  <div className="d-flex align-items-center border rounded-pill bg-white p-1">
                    <button
                      type="button"
                      className="btn btn-sm btn-link text-dark p-2"
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="px-3 fw-bold">{quantity}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-link text-dark p-2"
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stockQuantity}
                      aria-label="Increase quantity"
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="nc-btn nc-btn-outline flex-grow-1"
                    disabled={addingToCart}
                    onClick={addToCart}
                  >
                    <ShoppingBag size={18} /> {addingToCart ? 'Adding...' : 'Add to Bag'}
                  </button>

                  <button
                    type="button"
                    className="nc-icon-btn"
                    onClick={addToWishlist}
                    aria-label="Add to Wishlist"
                    title="Add to Wishlist"
                  >
                    <Heart size={19} />
                  </button>
                </div>

                {/* Instant Buy Now Button */}
                <button
                  type="button"
                  className="nc-btn nc-btn-primary w-100 py-3"
                  disabled={buyingNow}
                  onClick={buyNow}
                >
                  <Zap size={18} /> {buyingNow ? 'Redirecting to Checkout...' : 'Buy Now'}
                </button>
              </div>
            )}

            {message && (
              <div className="alert alert-info py-2 px-3 small rounded-3 mt-2" role="status">
                {message}
              </div>
            )}

            {/* Trust Features Bar */}
            <div className="nc-card-elevated p-3 mt-4 bg-light border-0">
              <div className="d-flex flex-column gap-2 small">
                <div className="d-flex align-items-center gap-2 text-dark">
                  <Truck size={16} className="text-primary flex-shrink-0" />
                  <span>Complimentary express delivery on qualifying orders</span>
                </div>
                <div className="d-flex align-items-center gap-2 text-dark">
                  <ShieldCheck size={16} className="text-primary flex-shrink-0" />
                  <span>100% verified authentic with manufacturer warranty</span>
                </div>
                <div className="d-flex align-items-center gap-2 text-dark">
                  <RotateCcw size={16} className="text-primary flex-shrink-0" />
                  <span>30-day effortless return policy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs / Customer Reviews */}
      <div className="mt-5 pt-3">
        <div className="d-flex gap-2 border-bottom pb-2 mb-4">
          <button
            type="button"
            className={`nc-btn nc-btn-sm ${activeTab === 'description' ? 'nc-btn-primary' : 'nc-btn-ghost text-muted'}`}
            onClick={() => setActiveTab('description')}
          >
            Product Overview
          </button>
          <button
            type="button"
            className={`nc-btn nc-btn-sm ${activeTab === 'reviews' ? 'nc-btn-primary' : 'nc-btn-ghost text-muted'}`}
            onClick={() => setActiveTab('reviews')}
          >
            Verified Reviews ({reviews.length})
          </button>
        </div>

        {activeTab === 'description' && (
          <div className="nc-card-elevated p-4">
            <h4 className="fw-bold text-dark mb-3">Craftsmanship & Specifications</h4>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              {product.description || 'Engineered with meticulous attention to detail, every NovaCart product undergoes rigorous quality assurance to meet the highest contemporary standards of durability, aesthetics, and user satisfaction.'}
            </p>
            <div className="row g-3 mt-3">
              <div className="col-md-3 col-6">
                <div className="p-3 bg-light rounded-3">
                  <div className="small text-muted">Brand</div>
                  <div className="fw-bold text-dark">{brand || 'NovaCart Original'}</div>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="p-3 bg-light rounded-3">
                  <div className="small text-muted">Category</div>
                  <div className="fw-bold text-dark">{category}</div>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="p-3 bg-light rounded-3">
                  <div className="small text-muted">SKU / Code</div>
                  <div className="fw-bold text-dark">{sku || `NC-PR-${product.id}`}</div>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="p-3 bg-light rounded-3">
                  <div className="small text-muted">Authenticity</div>
                  <div className="fw-bold text-success">Verified Original</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="row g-4">
            {/* Reviews List */}
            <div className="col-lg-7">
              <div className="nc-card-elevated p-4">
                <h4 className="fw-bold text-dark mb-3">Customer Experiences</h4>
                {reviews.length === 0 ? (
                  <p className="text-muted my-4">No reviews submitted yet. Be the first to share your experience!</p>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {reviews.map((rev) => (
                      <div className="p-3 rounded-3 bg-light border" key={rev.id}>
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <div className="text-warning small fw-bold">
                            {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)} ({rev.rating}/5)
                          </div>
                          <span className="small text-muted">
                            {rev.createdAt ? new Date(rev.createdAt).toLocaleDateString() : 'Verified Buyer'}
                          </span>
                        </div>
                        <p className="mb-0 text-dark small">{rev.comment || 'Verified purchase rating.'}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Write a Review */}
            <div className="col-lg-5">
              <div className="nc-card-elevated p-4">
                <h4 className="fw-bold text-dark mb-2">Write a Review</h4>
                <p className="small text-muted mb-3">Share your feedback on quality and performance.</p>

                {reviewError && (
                  <div className="alert alert-danger py-2 small" role="alert">
                    {reviewError}
                  </div>
                )}

                <form onSubmit={submitReview}>
                  <div className="nc-form-group">
                    <label className="nc-form-label" htmlFor="review-rating">Rating Score</label>
                    <select
                      id="review-rating"
                      className="form-select nc-form-control"
                      value={reviewForm.rating}
                      onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                    >
                      <option value="5">★★★★★ 5 Stars - Exceptional</option>
                      <option value="4">★★★★☆ 4 Stars - Very Good</option>
                      <option value="3">★★★☆☆ 3 Stars - Average</option>
                      <option value="2">★★☆☆☆ 2 Stars - Fair</option>
                      <option value="1">★☆☆☆☆ 1 Star - Poor</option>
                    </select>
                  </div>

                  <div className="nc-form-group">
                    <label className="nc-form-label" htmlFor="review-comment">Detailed Thoughts</label>
                    <textarea
                      id="review-comment"
                      rows="4"
                      className="form-control nc-form-control"
                      placeholder="What did you like or dislike about this product?"
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      required
                    />
                  </div>

                  <button type="submit" className="nc-btn nc-btn-primary w-100">
                    {user ? 'Publish Review' : 'Sign In to Review'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-5 pt-5 border-top">
          <div className="nc-section-header">
            <span className="nc-section-tag">Complementary Selections</span>
            <h2 className="nc-section-title">You May Also Appreciate</h2>
          </div>
          <div className="row g-4">
            {relatedProducts.map((rel) => (
              <div className="col-lg-3 col-md-6" key={rel.id}>
                <ProductCard
                  product={rel}
                  categoryName={categories.find((item) => item.id === rel.categoryId)?.name || 'Curated'}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
