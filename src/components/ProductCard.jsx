import { asset, href } from '../router.js';
import { PlusIcon } from './Icons.jsx';
import { IconButton } from './ui/Button.jsx';
import Badge from './ui/Badge.jsx';
import Price from './ui/Price.jsx';
import Difficulty from './ui/Difficulty.jsx';
import AddToCartButton from './ui/AddToCartButton.jsx';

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
 * variant 'product'  (default): title + price, difficulty, AddToCartButton pinned to the bottom.
 * variant 'category': description line; the round + action (`onAction`) opens the linked listing.
 * `badge` overrides the product's own badge (e.g. the sale row).
 * The whole card is a link target (stretched name link); action buttons sit above it.
 */
export default function ProductCard({ product, variant = 'product', to, description, onAction, actionLabel, badge }) {
  const isProduct = variant === 'product';
  const shownBadge = badge ?? product.badge; // a section can override the product's own badge
  const link = to ?? `/product/${product.id}`;
  const label = actionLabel ?? product.name;

  return (
    <article className={`product-card product-card--${variant}`}>
      <div className="product-media">
        <ProductImage product={product} />
        {shownBadge && <Badge tone={shownBadge.tone}>{shownBadge.label}</Badge>}
      </div>
      {isProduct ? (
        // product: title ↔ price, difficulty, then the purchase action pinned to the card bottom
        <div className="product-body">
          <div className="product-head">
            <h3 className="product-name">
              <a href={href(link)} className="card-link">
                {product.name}
              </a>
            </h3>
            <Price value={product.price} compareAt={product.compareAt} />
          </div>
          <Difficulty level={product.difficulty} size="sm" />
          <AddToCartButton product={product} block className="product-cta" />
        </div>
      ) : (
        <div className="product-body">
          <div className="product-text">
            <h3 className="product-name">
              <a href={href(link)} className="card-link">
                {product.name}
              </a>
            </h3>
            {description && <p className="product-desc">{description}</p>}
            <Difficulty level={product.difficulty} size="md" showLabel={false} />
          </div>
          <div className="product-side">
            <IconButton variant="outline" size="md" label={label} onClick={onAction}>
              <PlusIcon size={18} />
            </IconButton>
          </div>
        </div>
      )}
    </article>
  );
}
