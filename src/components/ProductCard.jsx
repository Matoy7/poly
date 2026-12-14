import { asset, href } from '../router.js';
import { useCart } from '../context/CartContext.jsx';
import { PlusIcon } from './Icons.jsx';
import { IconButton } from './ui/Button.jsx';
import Badge from './ui/Badge.jsx';
import Price from './ui/Price.jsx';
import Difficulty from './ui/Difficulty.jsx';

// Responsive widths: a light 602px file for cards/thumbnails, full resolution for large views.
const CARD_SIZES = '(max-width: 600px) 50vw, (max-width: 1024px) 45vw, 300px';

/**
 * ProductImage — product photography; the teal media backdrop doubles as the loading state.
 * `sizes` describes the rendered width so the browser picks the 602px or full-resolution file.
 */
export function ProductImage({ product, className = '', eager = false, sizes = CARD_SIZES }) {
  const full = product.imageWidth ?? 1204;
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${asset(`${product.image}-602.webp`)} 602w, ${asset(`${product.image}.webp`)} ${full}w`}
        sizes={sizes}
      />
      <img
        src={asset(`${product.image}.png`)}
        alt={product.alt ?? `פסל נייר Low-Poly — ${product.name}`}
        width="1204"
        height="1216"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
      />
    </picture>
  );
}

/**
 * ProductCard — the one card for every product and category tile.
 * variant 'product'  (default): price + add-to-cart.
 * variant 'category': description line; the action opens the linked listing.
 * The whole card is a link target (stretched name link); the action button sits above it.
 */
export default function ProductCard({ product, variant = 'product', to, description, onAction, actionLabel }) {
  const { add } = useCart();
  const isProduct = variant === 'product';
  const link = to ?? `/product/${product.id}`;
  const label = actionLabel ?? `הוספת ${product.name} לעגלה`;
  const action = onAction ?? (() => add(product.id));

  return (
    <article className={`product-card product-card--${variant}`}>
      <div className="product-media">
        <ProductImage product={product} />
        {product.badge && <Badge tone={product.badge.tone}>{product.badge.label}</Badge>}
      </div>
      <div className="product-body">
        <div className="product-text">
          <h3 className="product-name">
            <a href={href(link)} className="card-link">
              {product.name}
            </a>
          </h3>
          {description && <p className="product-desc">{description}</p>}
          <Difficulty level={product.difficulty} size={isProduct ? 'sm' : 'md'} showLabel={isProduct} />
        </div>
        <div className="product-side">
          {isProduct && <Price value={product.price} compareAt={product.compareAt} />}
          <IconButton variant="outline" size={isProduct ? 'sm' : 'md'} label={label} onClick={action}>
            <PlusIcon size={18} />
          </IconButton>
        </div>
      </div>
    </article>
  );
}
