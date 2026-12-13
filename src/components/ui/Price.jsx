import { formatPrice } from '../../data/products.js';

/**
 * Price — every price on the site.
 * size: 'sm' (cart, search) | 'md' (cards) | 'lg' (product page)
 * `compareAt` renders a struck-through original price for discounts.
 */
export default function Price({ value, compareAt, size = 'md' }) {
  const discounted = compareAt && compareAt > value;
  return (
    <span className={`price price--${size}`}>
      <span className="price-value">{formatPrice(value)}</span>
      {discounted && (
        <>
          <span className="sr-only">במקום</span>
          <s className="price-compare">{formatPrice(compareAt)}</s>
        </>
      )}
    </span>
  );
}
