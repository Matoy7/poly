import { useState } from 'react';
import Panel from './Panel.jsx';
import { products, formatPrice } from '../data/products.js';
import { ProductImage } from './ProductCard.jsx';
import { SearchIcon } from './Icons.jsx';
import { href } from '../router.js';

export default function SearchDialog({ open, onClose }) {
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const results = term
    ? products.filter(
        (p) => p.name.includes(term) || p.nameEn.toLowerCase().includes(term) || p.description.includes(term),
      )
    : products;

  const close = () => {
    setQ('');
    onClose();
  };

  return (
    <Panel open={open} onClose={close} title="חיפוש" variant="dialog">
      <label className="search-field">
        <SearchIcon />
        <span className="sr-only">חיפוש מודלים</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="חפשו מודל — שור, פלמינגו, שועל…"
          data-autofocus
        />
      </label>
      {results.length ? (
        <ul className="search-results">
          {results.map((p) => (
            <li key={p.id}>
              <a href={href(`/product/${p.id}`)} onClick={close}>
                <span className="search-thumb">
                  <ProductImage product={p} />
                </span>
                <span className="search-name">{p.name}</span>
                <span className="search-price">{formatPrice(p.price)}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-inline">לא נמצאו מודלים עבור “{q}”.</p>
      )}
    </Panel>
  );
}
