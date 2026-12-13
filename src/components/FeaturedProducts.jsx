import ProductCard from './ProductCard.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import { products } from '../data/products.js';

export default function FeaturedProducts() {
  return (
    <section className="section container" aria-labelledby="featured-title">
      <SectionHeader id="featured-title" title="מודלים נבחרים" action={{ to: '/products', label: 'לכל המוצרים' }} />
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
