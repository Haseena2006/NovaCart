import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Star, Check, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ProductImage from './ProductImage';
import api from '../services/api';

export const parseProductMeta = (description = '', name = '', productSku = '') => {
  let brand = '';
  let sku = productSku;
  if (description) {
    const brandMatch = description.match(/Brand:\s*([^|.]+)/i);
    if (brandMatch) brand = brandMatch[1].trim();
    const skuMatch = description.match(/SKU:\s*([^.]+)/i);
    if (!sku && skuMatch) sku = skuMatch[1].trim();
  }
  if (!brand && name) {
    const firstWord = name.split(' ')[0];
    if (['Sony', 'Apple', 'Bose', 'Dell', 'Samsung', 'Nike', 'Omega', 'Breville', 'Dyson', 'Rimowa', 'Barbour', 'Seiko', 'Filson', 'Common', 'Red', 'Lenovo', 'ASUS', 'Anker', 'Nomad', 'Belkin', 'Totême', 'Reformation', 'Sézane', 'TAG', 'Tissot', 'Bellroy', 'Cuyana', 'Le', 'Miyabi', 'Vitruvi', 'SkinCeuticals', 'Augustinus', 'Aesop', 'Maison'].includes(firstWord)) {
      brand = firstWord;
    }
  }
  return { brand, sku };
};

export default function ProductCard({ product, categoryName }) {
  const { user } = useAuth();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const { brand } = parseProductMeta(product.description, product.name, product.sku);

  const discountPercent = product.discountPrice && product.price
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : null;
  const rating = Number(product.rating);
  const hasRating = Number.isFinite(rating) && rating > 0;

  const addToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    setBusy(true);
    setMessage('');
    try {
      await addItem(product.id);
      setMessage('Added to bag');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to add');
      setTimeout(() => setMessage(''), 4000);
    } finally {
      setBusy(false);
    }
  };

  const toggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    setBusy(true);
    try {
      await api.post('/wishlist', null, { params: { productId: product.id } });
      setIsWishlisted(true);
      setMessage('Saved');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not save');
      setTimeout(() => setMessage(''), 4000);
    } finally {
      setBusy(false);
    }
  };

  return (
    <article className="nc-product-card">
      {/* Product Image & Badges */}
      <Link to={`/product/${product.id}`} className="nc-product-img-wrap" aria-label={`View ${product.name}`}>
        <ProductImage
          product={product}
          src={product.imageUrl}
          alt={product.name}
          keyword={product.name}
          className="w-100 h-100"
        />

        <div className="nc-product-badge-wrap">
          {discountPercent && discountPercent > 0 && (
            <span className="nc-discount-badge">-{discountPercent}% OFF</span>
          )}
          {product.stockQuantity <= 5 && product.stockQuantity > 0 && (
            <span className="badge rounded-pill bg-warning text-dark fw-bold px-2 py-1 small">
              Only {product.stockQuantity} left
            </span>
          )}
          {product.stockQuantity === 0 && (
            <span className="badge rounded-pill bg-danger text-white fw-bold px-2 py-1 small">
              Sold Out
            </span>
          )}
        </div>

        {/* Quick Wishlist Icon */}
        <button
          type="button"
          className="nc-product-quick-wish"
          onClick={toggleWishlist}
          title={isWishlisted ? 'Saved in wishlist' : 'Add to wishlist'}
          aria-label="Add to wishlist"
          disabled={busy}
        >
          <Heart size={16} fill={isWishlisted ? 'var(--nc-rose)' : 'none'} color={isWishlisted ? 'var(--nc-rose)' : 'currentColor'} />
        </button>
      </Link>

      {/* Product Info */}
      <div className="nc-product-body">
        <div className="nc-product-meta">
          <div className="d-flex align-items-center gap-2">
            {brand && (
              <span className="small fw-bold text-dark text-uppercase letter-spacing-1" style={{ fontSize: '0.72rem' }}>
                {brand}
              </span>
            )}
            <span className="nc-product-category">
              {categoryName || 'Curated'}
            </span>
          </div>

          <span className="nc-product-rating">
            {hasRating ? (
              <>
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
                <span>{rating.toFixed(1)}</span>
              </>
            ) : (
              <span className="text-muted">Not rated</span>
            )}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="text-decoration-none">
          <h3 className="nc-product-title" title={product.name}>
            {product.name}
          </h3>
        </Link>

        {product.description && (
          <p className="nc-product-description">{product.description}</p>
        )}

        {product.color && (
          <div className="small text-muted mb-2">
            Finish: <span className="fw-semibold text-dark">{product.color}</span>
          </div>
        )}

        <div className="nc-product-stock">
          {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : 'Out of stock'}
        </div>

        <div className="nc-product-pricing">
          <span className="nc-current-price">
            ${Number(product.discountPrice || product.price).toFixed(2)}
          </span>
          {product.discountPrice && (
            <span className="nc-original-price">
              ${Number(product.price).toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart CTA */}
        <div className="mt-auto">
          <button
            type="button"
            className="nc-btn nc-btn-primary nc-btn-sm w-100"
            disabled={busy || product.stockQuantity === 0}
            onClick={addToCart}
          >
            {busy ? (
              <>
                <Loader2 size={15} className="spinner-border spinner-border-sm" /> Adding...
              </>
            ) : product.stockQuantity === 0 ? (
              'Out of Stock'
            ) : message ? (
              <>
                <Check size={15} /> {message}
              </>
            ) : (
              <>
                <ShoppingBag size={15} /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
