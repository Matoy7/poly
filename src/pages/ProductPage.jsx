import { findProduct, formatPrice, products, difficultyLabel } from '../data/products.js';
import { Difficulty, ProductImage } from '../components/ProductCard.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import { href } from '../router.js';
import { ChevronIcon, DownloadIcon } from '../components/Icons.jsx';
import NotFound from './NotFound.jsx';

export default function ProductPage({ id }) {
  const product = findProduct(id);
  const { add } = useCart();
  if (!product) return <NotFound />;
  const others = products.filter((p) => p.id !== id).slice(0, 3);

  return (
    <>
      <nav className="container crumbs" aria-label="פירורי לחם">
        <a href={href('/')}>בית</a>
        <ChevronIcon size={16} />
        <a href={href('/products')}>מוצרים</a>
        <ChevronIcon size={16} />
        <span aria-current="page">{product.name}</span>
      </nav>
      <section className="container product-detail">
        <div className="detail-media">
          <ProductImage product={product} eager />
          {product.badge && <span className={`badge badge--${product.badge.tone}`}>{product.badge.label}</span>}
        </div>
        <div className="detail-info">
          <p className="eyebrow" lang="en" dir="ltr">
            {product.nameEn}
          </p>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-desc">{product.description}</p>
          <dl className="specs">
            <div>
              <dt>רמת קושי</dt>
              <dd>
                <Difficulty level={product.difficulty} /> {difficultyLabel[product.difficulty]}
              </dd>
            </div>
            <div>
              <dt>מספר חלקים</dt>
              <dd>{product.pieces}</dd>
            </div>
            <div>
              <dt>גובה מוגמר</dt>
              <dd>{product.size}</dd>
            </div>
            <div>
              <dt>פורמט</dt>
              <dd>PDF להדפסה ב-A4</dd>
            </div>
          </dl>
          <button className="btn btn--primary btn--lg" onClick={() => add(product.id)}>
            הוספה לעגלה
          </button>
          <p className="fine with-icon">
            <DownloadIcon size={18} /> הורדה מיידית לאחר התשלום
          </p>
        </div>
      </section>
      <section className="container featured" aria-labelledby="more-title">
        <div className="section-head">
          <h2 id="more-title" className="section-title">
            עוד מודלים
          </h2>
        </div>
        <div className="product-grid product-grid--3">
          {others.map((p) => (
            <ProductCard key={p.id} product={p} showPrice />
          ))}
        </div>
      </section>
    </>
  );
}
