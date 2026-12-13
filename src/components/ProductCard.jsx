import { asset, href } from '../router.js';
import { difficultyLabel, formatPrice } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import { PlusIcon } from './Icons.jsx';

export function Difficulty({ level, showLabel = true }) {
  return (
    <span className="difficulty" aria-label={`רמת קושי: ${difficultyLabel[level]}`}>
      {showLabel && (
        <span className="difficulty-label" aria-hidden="true">
          רמת קושי
        </span>
      )}
      <span className="dots" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`dot ${n <= level ? 'on' : ''}`} />
        ))}
      </span>
    </span>
  );
}

export function ProductImage({ product, className = '', eager = false }) {
  return (
    <picture>
      <source type="image/webp" srcSet={asset(`${product.image}.webp`)} />
      <img
        src={asset(`${product.image}.png`)}
        alt={product.alt ?? `פסל נייר Low-Poly — ${product.name}`}
        width="602"
        height="608"
        loading={eager ? 'eager' : 'lazy'}
        className={className}
      />
    </picture>
  );
}

// `to` / `description` / `onAction` let the same card serve non-product tiles
// (e.g. difficulty categories) without a second card component.
export default function ProductCard({ product, showPrice = false, to, description, onAction, actionLabel }) {
  const { add } = useCart();
  const link = href(to ?? `/product/${product.id}`);
  const action = onAction ?? (() => add(product.id));
  const label = actionLabel ?? `הוספת ${product.name} לעגלה`;
  return (
    <article className="product-card">
      <a href={link} className="product-media" tabIndex={-1} aria-hidden="true">
        <ProductImage product={product} />
        {product.badge && <span className={`badge badge--${product.badge.tone}`}>{product.badge.label}</span>}
      </a>
      <div className="product-body">
        <div className="product-text">
          <h3 className="product-name">
            <a href={link}>{product.name}</a>
          </h3>
          {description && <p className="product-desc">{description}</p>}
          <Difficulty level={product.difficulty} showLabel={!description} />
        </div>
        <div className="product-side">
          {showPrice && <span className="price">{formatPrice(product.price)}</span>}
          <button
            className="add-btn"
            onClick={action}
            aria-label={label}
            title={label}
          >
            <PlusIcon size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
