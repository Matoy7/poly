import ProductCard from './ProductCard.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import { findProduct } from '../data/products.js';

// Models that aren't in view in the featured row above, each tagged with the orange sale badge.
const SALE_IDS = ['parrot', 'toucan', 'bird', 'dog'];
const SALE_BADGE = { label: 'במבצע', tone: 'sale' };

/** SaleProducts — "מוצרים במבצע": one row of four product cards (2×2 on mobile). */
export default function SaleProducts() {
  const items = SALE_IDS.map(findProduct).filter(Boolean);
  return (
    <section className="section container sale" aria-labelledby="sale-title">
      <SectionHeader id="sale-title" title="מוצרים במבצע" action={{ to: '/products', label: 'לכל המוצרים' }} />
      <div className="product-grid">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} badge={SALE_BADGE} />
        ))}
      </div>
    </section>
  );
}
