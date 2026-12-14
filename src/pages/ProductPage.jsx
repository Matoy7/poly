import { findProduct, products, difficultyLabel } from '../data/products.js';
import ProductCard, { ProductImage } from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import { href } from '../router.js';
import { ChevronIcon, DownloadIcon } from '../components/Icons.jsx';
import Button from '../components/ui/Button.jsx';
import Badge from '../components/ui/Badge.jsx';
import Price from '../components/ui/Price.jsx';
import Difficulty from '../components/ui/Difficulty.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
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
          <ProductImage product={product} eager sizes="(max-width: 860px) 100vw, 560px" />
          {product.badge && <Badge tone={product.badge.tone}>{product.badge.label}</Badge>}
        </div>
        <div className="detail-info">
          <p className="eyebrow" lang="en" dir="ltr">
            {product.nameEn}
          </p>
          <h1>{product.name}</h1>
          <Price value={product.price} compareAt={product.compareAt} size="lg" />
          <p className="availability">
            <span className="status-dot" aria-hidden="true" /> זמין להורדה מיידית
          </p>
          <p className="detail-desc">{product.description}</p>
          <dl className="specs">
            <div>
              <dt>רמת קושי</dt>
              <dd>
                <Difficulty level={product.difficulty} size="md" showLabel={false} /> {difficultyLabel[product.difficulty]}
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
          <Button size="lg" onClick={() => add(product.id)}>
            הוספה לעגלה
          </Button>
          <p className="caption with-icon">
            <DownloadIcon size={16} /> קובץ PDF נשלח מיד לאחר התשלום
          </p>
        </div>
      </section>
      <section className="section container" aria-labelledby="more-title">
        <SectionHeader id="more-title" title="עוד מודלים" action={{ to: '/products', label: 'לכל המוצרים' }} />
        <div className="product-grid product-grid--3 product-grid--related">
          {others.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
