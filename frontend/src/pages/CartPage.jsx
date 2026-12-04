
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/ProductImage';

export default function CartPage() {
  const {
    items,
    cartCount,
    loading,
    error,
    updateItem,
    removeItem,
    clearCart,
  } = useCart();

  const [actionError, setActionError] = useState('');
  const [busyItem, setBusyItem] = useState(null);

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.unitPrice) * item.quantity,
    0
  );

  const delivery = subtotal > 5000 || subtotal === 0 ? 0 : 250;
  const freeShippingThreshold = 5000;

  const progressPercent = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  const safely = async (action, itemId = null) => {
    setActionError('');

    if (itemId) setBusyItem(itemId);

    try {
      await action();
    } catch (requestError) {
      setActionError(
        requestError.response?.data?.message || 'Unable to update cart.'
      );
    } finally {
      if (itemId) setBusyItem(null);
    }
  };

  const handleStep = (item, delta) => {
    const next = item.quantity + delta;

    if (next < 1) {
      safely(() => removeItem(item.id), item.id);
    } else if (next <= item.stockQuantity) {
      safely(() => updateItem(item.id, next), item.id);
    } else {
      setActionError(
        `Only ${item.stockQuantity} unit(s) available for ${item.productName}.`
      );
    }
  };

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <span className="nc-section-tag">Shopping Bag</span>

          <h1 className="nc-section-title mb-1">
            Your Selected Items ({cartCount})
          </h1>

          <p className="text-muted small mb-0">
            Review your selected pieces before proceeding to secure checkout.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="d-flex align-items-center gap-2 small fw-semibold">
          <span className="badge rounded-pill bg-primary text-white px-3 py-2">
            1. Bag
          </span>

          <span className="text-muted">→</span>

          <span className="badge rounded-pill bg-light text-muted border px-3 py-2">
            2. Checkout
          </span>

          <span className="text-muted">→</span>

          <span className="badge rounded-pill bg-light text-muted border px-3 py-2">
            3. Confirmation
          </span>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading bag...</span>
          </div>

          <p className="text-muted mt-2">Loading cart contents...</p>
        </div>
      )}

      {/* Errors */}
      {error && (
        <div className="alert alert-danger rounded-3" role="alert">
          {error}
        </div>
      )}

      {actionError && (
        <div className="alert alert-warning rounded-3" role="alert">
          {actionError}
        </div>
      )}

      {/* Empty Cart */}
      {!loading && !error && items.length === 0 && (
        <div className="nc-card-elevated text-center py-5 my-4">
          <div className="nc-empty-icon-wrap mx-auto">
            <ShoppingBag size={36} />
          </div>

          <h3 className="fw-bold text-dark mb-2">
            Your Shopping Bag is Empty
          </h3>

          <p className="text-muted mx-auto" style={{ maxWidth: '440px' }}>
            Explore our curated collections of electronics, apparel, and
            lifestyle essentials to add pieces to your cart.
          </p>

          <div className="d-flex justify-content-center gap-3 mt-4">
            <Link to="/shop" className="nc-btn nc-btn-primary">
              Explore Collections <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}

      {/* Cart Content */}
      {!loading && items.length > 0 && (
        <div className="row g-5">
          {/* Cart Items */}
          <div className="col-lg-8">
            {/* Free Shipping Progress */}
            <div className="nc-card-elevated p-3 mb-4 bg-light border-0">
              <div className="d-flex justify-content-between align-items-center mb-2 small">
                <span className="fw-semibold text-dark d-flex align-items-center gap-2">
                  <Truck size={16} className="text-primary" />

                  {subtotal >= freeShippingThreshold ? (
                    <strong className="text-success">
                      You've unlocked Complimentary Express Delivery!
                    </strong>
                  ) : (
                    <>
                      Add ${(freeShippingThreshold - subtotal).toFixed(2)} more
                      for <strong>Free Delivery</strong>
                    </>
                  )}
                </span>

                <span className="fw-bold text-primary">
                  {progressPercent}%
                </span>
              </div>

              <div className="progress" style={{ height: '6px' }}>
                <div
                  className="progress-bar bg-primary"
                  role="progressbar"
                  style={{ width: `${progressPercent}%` }}
                  aria-valuenow={progressPercent}
                  aria-valuemin="0"
                  aria-valuemax="100"
                />
              </div>
            </div>

            {/* Cart Product Cards */}
            <div className="d-flex flex-column gap-3">
              {items.map((item) => (
                <article
                  className="nc-card-elevated p-3 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3"
                  key={item.id}
                >
                  {/* Product Information */}
                  <div className="d-flex align-items-center gap-3">
                    <div className="cart-product-image">
                      <ProductImage
                        src={item.imageUrl}
                        alt={item.productName}
                        keyword={item.productName}
                        className="w-100 h-100"
                      />
                    </div>

                    <div>
                      <h5 className="fw-bold text-dark mb-1 fs-6">
                        {item.productName}
                      </h5>

                      <div className="text-muted small">
                        Unit Price:{' '}
                        <span className="fw-semibold text-dark">
                          ${Number(item.unitPrice).toFixed(2)}
                        </span>
                      </div>

                      <div className="small text-muted mt-1">
                        Stock remaining: {item.stockQuantity}
                      </div>
                    </div>
                  </div>

                  {/* Quantity and Price */}
                  <div className="d-flex align-items-center justify-content-between justify-content-sm-end gap-4">
                    {/* Quantity Stepper */}
                    <div className="d-flex align-items-center border rounded-pill bg-light p-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-link text-dark p-1"
                        onClick={() => handleStep(item, -1)}
                        disabled={busyItem === item.id}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="px-3 fw-bold small">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        className="btn btn-sm btn-link text-dark p-1"
                        onClick={() => handleStep(item, 1)}
                        disabled={
                          busyItem === item.id ||
                          item.quantity >= item.stockQuantity
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Total and Remove */}
                    <div className="text-end" style={{ minWidth: '90px' }}>
                      <div className="fw-bold text-dark fs-6">
                        $
                        {(
                          Number(item.unitPrice) * item.quantity
                        ).toFixed(2)}
                      </div>

                      <button
                        type="button"
                        className="btn btn-link text-danger p-0 small text-decoration-none d-inline-flex align-items-center gap-1 mt-1"
                        onClick={() =>
                          safely(() => removeItem(item.id), item.id)
                        }
                        disabled={busyItem === item.id}
                      >
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Cart Actions */}
            <div className="d-flex justify-content-between align-items-center mt-4">
              <Link to="/shop" className="nc-btn nc-btn-outline nc-btn-sm">
                ← Continue Shopping
              </Link>

              <button
                type="button"
                className="btn btn-outline-danger btn-sm rounded-pill"
                onClick={() => safely(clearCart)}
              >
                Clear Entire Bag
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="col-lg-4">
            <div
              className="nc-card-elevated p-4 position-sticky"
              style={{ top: '100px' }}
            >
              <h4 className="fw-bold text-dark mb-3">Order Summary</h4>

              <div className="d-flex justify-content-between mb-2 text-muted">
                <span>Subtotal</span>

                <span className="text-dark fw-semibold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="d-flex justify-content-between mb-2 text-muted">
                <span>Estimated Delivery</span>

                <span>
                  {delivery === 0 ? (
                    <span className="text-success fw-bold">FREE</span>
                  ) : (
                    <span className="text-dark fw-semibold">
                      ${delivery.toFixed(2)}
                    </span>
                  )}
                </span>
              </div>

              <hr className="my-3" />

              <div className="d-flex justify-content-between align-items-baseline mb-3">
                <span className="fw-bold text-dark fs-5">
                  Estimated Total
                </span>

                <span className="display-6 fw-extrabold text-primary fs-3">
                  ${(subtotal + delivery).toFixed(2)}
                </span>
              </div>

              <p
                className="small text-muted mb-4"
                style={{ fontSize: '0.8rem', lineHeight: '1.5' }}
              >
                Prices, inventory reservation, and taxes will be verified
                during final checkout.
              </p>

              <Link to="/checkout" className="nc-btn nc-btn-primary w-100 py-3">
                Proceed to Checkout <ArrowRight size={16} />
              </Link>

              <div className="d-flex align-items-center justify-content-center gap-2 mt-3 small text-muted">
                <ShieldCheck size={16} className="text-success" />
                Encrypted 256-Bit SSL Checkout
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

