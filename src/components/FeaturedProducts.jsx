import ProductCard from './ProductCard.jsx';
import { ArrowIcon } from './Icons.jsx';
import { products } from '../data/products.js';
import { href } from '../router.js';

export default function FeaturedProducts() {
  return (
    <section className="featured container" aria-labelledby="featured-title">
      <div className="section-head">
        <h2 id="featured-title" className="section-title">
          מודלים נבחרים
        </h2>
        <a href={href('/products')} className="text-link">
          לכל המוצרים <ArrowIcon size={18} />
        </a>
      </div>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
