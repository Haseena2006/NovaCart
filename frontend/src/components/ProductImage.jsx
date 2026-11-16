import { useEffect, useState } from 'react';
import './ProductImage.css';

function normalizeImagePath(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  const path = value.trim();

  if (/^https?:\/\//i.test(path)) {
    try {
      const parsed = new URL(path);
      if (parsed.pathname.startsWith('/images/')) return parsed.pathname;
      return path;
    } catch {
      return '';
    }
  }

  if (path.startsWith('/public/')) return path.replace(/^\/public/, '');
  if (path.startsWith('public/')) return `/${path.replace(/^public\//, '')}`;
  if (path.startsWith('/')) return path;
  if (path.startsWith('images/')) return `/${path}`;
  if (!path.includes('/')) return `/images/${path}`;
  return `/${path.replace(/^\.?\//, '')}`;
}

export default function ProductImage({
  product,
  image,
  imageUrl,
  src,
  name,
  keyword,
  category,
  alt,
  className = '',
  style,
}) {
  const productName = name || keyword || product?.name || product?.productName || '';
  const suppliedImage = normalizeImagePath(
    imageUrl || image || src || product?.imageUrl || product?.image || product?.imagePath
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [suppliedImage]);

  return (
    <div className={`product-media ${className}`.trim()} style={style}>
      {suppliedImage && !failed ? (
        <img
          src={suppliedImage}
          alt={alt || productName || 'NovaCart product'}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="product-media-fallback" role="img" aria-label="Product image unavailable">
          <span>Image unavailable</span>
        </div>
      )}
    </div>
  );
}
