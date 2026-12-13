import { useState } from 'react';
import PageHeader from './PageHeader.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products, difficultyLabel } from '../data/products.js';

const FILTERS = [0, 1, 2, 3];

export default function Products({ query = '' }) {
  // ?level=1|2|3 preselects a difficulty (used by the home page category cards)
  const initial = Number(new URLSearchParams(query).get('level'));
  const [level, setLevel] = useState(FILTERS.includes(initial) ? initial : 0);
  const list = level ? products.filter((p) => p.difficulty === level) : products;
  return (
    <>
      <PageHeader title="כל המודלים" subtitle="קובץ PDF אחד, נייר, מספריים ודבק — וזה כל מה שצריך." />
      <section className="container">
        <div className="filters" role="group" aria-label="סינון לפי רמת קושי">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`chip ${level === f ? 'is-active' : ''}`}
              aria-pressed={level === f}
              onClick={() => setLevel(f)}
            >
              {f ? difficultyLabel[f] : 'הכול'}
            </button>
          ))}
        </div>
        {list.length ? (
          <div className="product-grid">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} showPrice />
            ))}
          </div>
        ) : (
          <p className="empty-inline">אין כרגע מודלים ברמה הזו — בקרוב יתווספו.</p>
        )}
      </section>
    </>
  );
}
