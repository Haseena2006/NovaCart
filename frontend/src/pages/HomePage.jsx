import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Sparkles, ShieldCheck, Truck,
  RotateCcw, Headphones, Star, CheckCircle2, MoveUpRight
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { uniqueProducts } from '../services/productCatalog';

const categoryImageFallbacks = [
  [/mobile|accessor/i, '/images/cat-mobiles.jpg'],
  [/laptop|computer/i, '/images/cat-laptops.jpg'],
  [/electronic|audio/i, '/images/cat-electronics.jpg'],
  [/men/i, '/images/cat-fashion-men.jpg'],
  [/women/i, '/images/cat-fashion-women.jpg'],
  [/fashion|apparel|cloth/i, '/images/cat-fashion.jpg'],
  [/shoe|footwear/i, '/images/cat-shoes.jpg'],
  [/watch|time/i, '/images/cat-watches.jpg'],
  [/bag/i, '/images/cat-bags.jpg'],
  [/beauty|personal care/i, '/images/cat-beauty.jpg'],
  [/home|kitchen/i, '/images/cat-home.jpg'],
  [/book/i, '/images/cat-books.jpg'],
];

function categoryImage(category) {
  const value = `${category?.name || ''} ${category?.description || ''}`;
  return categoryImageFallbacks.find(([pattern]) => pattern.test(value))?.[1]
    || '/images/cat-accessories.jpg';
}

function ProductSection({ eyebrow, title, description, products, categories, link, loading }) {
  return (
    <section className="nc-home-section">
      <div className="nc-home-section-head">
        <div>
          <span className="nc-editorial-eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Link className="nc-text-link" to={link}>
          Explore all <ArrowUpRight size={17} />
        </Link>
      </div>

      {loading ? (
        <div className="nc-product-grid">
          {Array.from({ length: 4 }).map((_, index) => (
            <div className="nc-product-skeleton" key={index}>
              <div className="nc-skeleton-image" />
              <div className="nc-skeleton-line" />
              <div className="nc-skeleton-line short" />
            </div>
          ))}
        </div>
      ) : products.length ? (
        <div className="nc-product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={categories.find((item) => item.id === product.categoryId)?.name}
            />
          ))}
        </div>
      ) : (
        <div className="nc-home-empty">New pieces are being added to this collection. Explore the full store in the meantime.</div>
      )}
    </section>
  );
}

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      api.get('/products', { params: { size: 500, sortBy: 'newest' } }),
      api.get('/categories'),
    ])
      .then(([productResponse, categoryResponse]) => {
        if (!active) return;
        setProducts(uniqueProducts(productResponse.data?.products || []));
        setCategories(categoryResponse.data || []);
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || 'The store is temporarily unavailable. Please try again.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const trending = useMemo(
    () => [...products].sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0)).slice(0, 4),
    [products]
  );
  const trendingKeys = new Set(trending.flatMap((product) => [String(product.id), product.sku?.toUpperCase()]));
  const newArrivals = products.filter(
    (product) => !trendingKeys.has(String(product.id)) && !trendingKeys.has(product.sku?.toUpperCase())
  ).slice(0, 4);
  const homeProductKeys = new Set(
    [...trending, ...newArrivals].flatMap((product) => [String(product.id), product.sku?.toUpperCase()])
  );
  const offers = products.filter(
    (product) => product.discountPrice != null
      && !homeProductKeys.has(String(product.id))
      && !homeProductKeys.has(product.sku?.toUpperCase())
  ).slice(0, 4);

  return (
    <div className="nc-home">
      <section className="nc-editorial-hero">
        <div className="nc-hero-copy">
          <span className="nc-editorial-eyebrow"><Sparkles size={14} /> THE NOVACART EDIT</span>
          <h1>Find your next<br /><em>everyday favourite.</em></h1>
          <p>Thoughtfully selected pieces for the way you live, work and move. Discover considered design across technology, style and home.</p>
          <div className="nc-hero-actions">
            <Link to="/shop" className="nc-hero-primary">Explore the collection <ArrowRight size={17} /></Link>
            <Link to="/shop?sortBy=newest" className="nc-hero-secondary">What's new <MoveUpRight size={16} /></Link>
          </div>
          <div className="nc-hero-proof">
            <div><strong>{products.length || '—'}</strong><span>Products to explore</span></div>
            <i />
            <div><strong>{categories.length || '—'}</strong><span>Curated categories</span></div>
            <i />
            <div className="nc-proof-rating"><strong><Star size={15} fill="currentColor" /> 4.8+</strong><span>Rated finds</span></div>
          </div>
        </div>
        <div className="nc-hero-art">
          <img src="/images/hero-editorial.jpg" alt="Curated NovaCart lifestyle collection" fetchPriority="high"
            onError={(event) => { event.currentTarget.src = '/images/promo-banner.jpg'; }} />
          <div className="nc-hero-art-label">
            <span>01 / CURATED LIVING</span>
            <strong>Good things.<br />Chosen well.</strong>
            <Link to="/shop">Discover the edit <ArrowUpRight size={15} /></Link>
          </div>
          <div className="nc-hero-stamp"><span>NC</span><small>NEW<br />COLLECTION</small></div>
        </div>
      </section>

      <div className="nc-home-marquee" aria-label="NovaCart shopping benefits">
        <span><ShieldCheck size={16} /> Carefully selected finds</span>
        <b>✳</b>
        <span><Truck size={16} /> Convenient delivery</span>
        <b>✳</b>
        <span><RotateCcw size={16} /> Simple shopping experience</span>
        <b>✳</b>
        <span><Headphones size={16} /> Customer support</span>
      </div>

      <section className="nc-home-section nc-category-section">
        <div className="nc-home-section-head">
          <div>
            <span className="nc-editorial-eyebrow">BROWSE YOUR WAY</span>
            <h2>Explore the departments</h2>
            <p>A little inspiration for every part of your day.</p>
          </div>
          <Link className="nc-text-link" to="/shop">All categories <ArrowUpRight size={17} /></Link>
        </div>
        {categories.length > 0 ? (
          <div className="nc-category-grid">
            {categories.map((category, index) => (
              <Link to={`/shop?categoryId=${category.id}`} className="nc-category-tile" key={category.id}>
                <img
                  src={category.imageUrl || categoryImage(category)}
                  alt={category.name}
                  loading="lazy"
                  onError={(event) => {
                    const fallback = categoryImage(category);
                    if (event.currentTarget.src !== new URL(fallback, window.location.origin).href) {
                      event.currentTarget.src = fallback;
                    }
                  }}
                />
                <span className="nc-category-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="nc-category-caption"><strong>{category.name}</strong><small>Shop collection <ArrowUpRight size={13} /></small></span>
              </Link>
            ))}
          </div>
        ) : loading ? (
          <div className="nc-category-loading">Loading collections…</div>
        ) : (
          <div className="nc-home-empty">Categories will appear here when the store connection is available.</div>
        )}
      </section>

      <section className="nc-home-feature">
        <div className="nc-feature-image">
          <img src="/images/promo-banner.jpg" alt="NovaCart curated home and lifestyle selection" loading="lazy"
            onError={(event) => { event.currentTarget.src = '/images/hero-editorial.jpg'; }} />
        </div>
        <div className="nc-feature-copy">
          <span className="nc-editorial-eyebrow">A MORE CONSIDERED CART</span>
          <h2>Less scrolling.<br /><em>Better discoveries.</em></h2>
          <p>From everyday essentials to pieces worth keeping, browse a growing collection selected to make good choices feel simple.</p>
          <Link to="/shop" className="nc-feature-link">Shop the collection <ArrowRight size={17} /></Link>
        </div>
      </section>

      {error && <div className="nc-home-error" role="alert">{error} Make sure the Spring Boot backend is running, then refresh this page.</div>}

      <div className="nc-home-products">
        <ProductSection
          eyebrow="THE COMMUNITY FAVOURITES"
          title="Well-loved finds"
          description="Explore highly rated pieces from across the store."
          products={trending}
          categories={categories}
          link="/shop?sortBy=rating"
          loading={loading}
        />
        <ProductSection
          eyebrow="FRESH TO THE STORE"
          title="Just arrived"
          description="Take a first look at the latest additions to NovaCart."
          products={newArrivals}
          categories={categories}
          link="/shop?sortBy=newest"
          loading={loading}
        />
        <ProductSection
          eyebrow="A LITTLE SOMETHING EXTRA"
          title="Offers worth a look"
          description="Selected products currently available at a reduced price."
          products={offers}
          categories={categories}
          link="/shop"
          loading={loading}
        />
      </div>

      <section className="nc-home-bottom">
        <div className="nc-bottom-mark">N.</div>
        <div>
          <span className="nc-editorial-eyebrow">YOUR NEXT GREAT FIND STARTS HERE</span>
          <h2>Make room for<br /><em>something good.</em></h2>
        </div>
        <Link to="/shop" className="nc-bottom-cta">Browse NovaCart <ArrowUpRight size={18} /></Link>
      </section>
    </div>
  );
}
