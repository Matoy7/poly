import { asset, href } from '../router.js';
import { difficultyLabel, formatPrice } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import { PlusIcon } from './Icons.jsx';

export function Difficulty({ level }) {
  return (
    <span className="difficulty" aria-label={`רמת קושי: ${difficultyLabel[level]}`}>
      <span className="difficulty-label" aria-hidden="true">
        רמת קושי
      </span>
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
        alt={`פסל נייר Low-Poly — ${product.name}`}
        width="602"
        height="608"
        loading={eager ? 'eager' : 'lazy'}
        className={className}
      />
    </picture>
  );
}

export default function ProductCard({ product, showPrice = false }) {
  const { add } = useCart();
  return (
    <article className="product-card">
      <a href={href(`/product/${product.id}`)} className="product-media" tabIndex={-1} aria-hidden="true">
        <ProductImage product={product} />
        {product.badge && <span className={`badge badge--${product.badge.tone}`}>{product.badge.label}</span>}
      </a>
      <div className="product-body">
        <div className="product-text">
          <h3 className="product-name">
            <a href={href(`/product/${product.id}`)}>{product.name}</a>
          </h3>
          <Difficulty level={product.difficulty} />
        </div>
        <div className="product-side">
          {showPrice && <span className="price">{formatPrice(product.price)}</span>}
          <button
            className="add-btn"
            onClick={() => add(product.id)}
            aria-label={`הוספת ${product.name} לעגלה`}
            title="הוספה לעגלה"
          >
            <PlusIcon size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
