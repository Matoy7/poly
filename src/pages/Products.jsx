import { useState } from 'react';
import PageHeader from './PageHeader.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Chip from '../components/ui/Chip.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { products, difficultyLabel } from '../data/products.js';

const FILTERS = [0, 1, 2, 3];
const countFor = (f) => (f ? products.filter((p) => p.difficulty === f).length : products.length);

export default function Products({ query = '' }) {
  // ?level=1|2|3 preselects a difficulty (used by the home page category cards)
  const initial = Number(new URLSearchParams(query).get('level'));
  const [level, setLevel] = useState(FILTERS.includes(initial) ? initial : 0);
  const list = level ? products.filter((p) => p.difficulty === level) : products;
  return (
    <>
      <PageHeader title="כל המודלים" subtitle="קובץ PDF אחד, נייר, מספריים ודבק — וזה כל מה שצריך." />
      <section className="container" aria-labelledby="catalog-title">
        <h2 id="catalog-title" className="sr-only">
          רשימת המודלים
        </h2>
        <div className="filters" role="group" aria-label="סינון לפי רמת קושי">
          {FILTERS.map((f) => (
            <Chip key={f} active={level === f} count={countFor(f)} onClick={() => setLevel(f)}>
              {f ? difficultyLabel[f] : 'הכול'}
            </Chip>
          ))}
        </div>
        {list.length ? (
          <div className="product-grid">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <EmptyState title="עוד אין מודלים ברמה הזו" action={{ label: 'לכל המודלים', onClick: () => setLevel(0) }}>
            מודלים חדשים מתווספים כל הזמן — בינתיים אפשר להתחיל מאחד הקיימים.
          </EmptyState>
        )}
      </section>
    </>
  );
}
