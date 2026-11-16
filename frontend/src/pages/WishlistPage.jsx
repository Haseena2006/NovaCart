import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight, Check, AlertCircle } from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/ProductImage';
import { uniqueProducts } from '../services/productCatalog';

export default function WishlistPage() {
  const { addItem } = useCart();
  const [entries, setEntries] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busyItem, setBusyItem] = useState(null);

  const loadWishlist = async () => {
    const [wishlistResponse, productResponse] = await Promise.all([
      api.get('/wishlist'),
      api.get('/products', { params: { size: 500 } }),
    ]);
    setEntries(wishlistResponse.data || []);
    setProducts(uniqueProducts(productResponse.data?.products || []));
  };

  useEffect(() => {
    loadWishlist()
      .catch((requestError) => {
        setError(requestError.response?.data?.message || 'Unable to load your saved wishlist.');
      })
      .finally(() => setLoading(false));
  }, []);

  const remove = async (id) => {
    setError('');
    try {
      await api.delete(`/wishlist/${id}`);
      setEntries((current) => current.filter((entry) => entry.id !== id));
      setMessage('Item removed from your wishlist.');
      setTimeout(() => setMessage(''), 3000);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to remove this item.');
    }
  };

  const addToCart = async (productId) => {
    setMessage('');
    setBusyItem(productId);
    try {
      await addItem(productId);
      setMessage('Product added to your shopping bag.');
      setTimeout(() => setMessage(''), 3500);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to add this item to cart.');
    } finally {
      setBusyItem(null);
    }
  };

  const productById = new Map(products.map((product) => [product.id, product]));

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <span className="nc-section-tag">Saved Collection</span>
          <h1 className="nc-section-title mb-1">My Wishlist ({entries.length})</h1>
          <p className="text-muted small mb-0">Saved pieces curated for your personal consideration.</p>
        </div>

        <Link to="/shop" className="nc-btn nc-btn-outline nc-btn-sm d-inline-flex align-items-center gap-2">
          Continue Browsing <ArrowRight size={14} />
        </Link>
      </div>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading wishlist...</span>
          </div>
          <p className="text-muted mt-2">Loading saved items...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger rounded-3 py-2 px-3 small d-flex align-items-center gap-2 mb-4" role="alert">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      {message && (
        <div className="alert alert-info rounded-3 py-2 px-3 small d-flex align-items-center gap-2 mb-4" role="status">
          <Check size={16} /> {message}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && entries.length === 0 && (
        <div className="nc-card-elevated text-center py-5 my-4">
          <div className="nc-empty-icon-wrap mx-auto">
            <Heart size={36} />
          </div>
          <h3 className="fw-bold text-dark mb-2">Your Wishlist is Empty</h3>
          <p className="text-muted mx-auto" style={{ maxWidth: '440px' }}>
            Tap the heart icon on any product in our collections to save items you admire for easy access later.
          </p>
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Link to="/shop" className="nc-btn nc-btn-primary">
              Discover Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}

      {/* Wishlist Grid */}
      {!loading && entries.length > 0 && (
        <div className="row g-4">
          {entries.map((entry) => {
            const product = productById.get(entry.productId);
            if (!product) {
              return (
                <div key={entry.id} className="col-12">
                  <div className="alert alert-warning py-2 px-3 small d-flex justify-content-between align-items-center rounded-3">
                    <span>Product #{entry.productId} is no longer available in catalog.</span>
                    <button type="button" className="btn btn-link text-danger p-0 small" onClick={() => remove(entry.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div className="col-xl-3 col-lg-4 col-md-6" key={entry.id}>
                <article className="nc-product-card h-100">
                  <Link to={`/product/${product.id}`} className="nc-product-img-wrap">
                    <ProductImage
                      product={product}
                      src={product.imageUrl}
                      alt={product.name}
                      keyword={product.name}
                      className="w-100 h-100"
                    />
                  </Link>

                  <div className="nc-product-body">
                    <Link to={`/product/${product.id}`} className="text-decoration-none">
                      <h3 className="nc-product-title" title={product.name}>
                        {product.name}
                      </h3>
                    </Link>

                    <div className="nc-product-pricing mt-auto mb-3">
                      <span className="nc-current-price">
                        ${Number(product.discountPrice || product.price).toFixed(2)}
                      </span>
                      {product.discountPrice && (
                        <span className="nc-original-price">
                          ${Number(product.price).toFixed(2)}
                        </span>
                      )}
                    </div>

                    <div className="d-flex flex-column gap-2">
                      <button
                        type="button"
                        className="nc-btn nc-btn-primary nc-btn-sm w-100"
                        onClick={() => addToCart(product.id)}
                        disabled={product.stockQuantity <= 0 || busyItem === product.id}
                      >
                        <ShoppingBag size={14} />
                        {busyItem === product.id
                          ? 'Adding...'
                          : product.stockQuantity <= 0
                          ? 'Out of Stock'
                          : 'Move to Bag'}
                      </button>

                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm rounded-pill w-100 d-flex align-items-center justify-content-center gap-1"
                        onClick={() => remove(entry.id)}
                      >
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
