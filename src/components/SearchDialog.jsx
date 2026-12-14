import { useState } from 'react';
import Panel from './Panel.jsx';
import { products } from '../data/products.js';
import { ProductImage } from './ProductCard.jsx';
import { SearchIcon } from './Icons.jsx';
import { href } from '../router.js';
import TextField from './ui/TextField.jsx';
import Price from './ui/Price.jsx';
import EmptyState from './ui/EmptyState.jsx';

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
      <TextField
        type="search"
        label="חיפוש מודלים"
        hideLabel
        icon={<SearchIcon size={20} />}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="חפשו מודל — שור, פלמינגו, שועל…"
        data-autofocus
      />
      {results.length ? (
        <ul className="search-results">
          {results.map((p) => (
            <li key={p.id}>
              <a href={href(`/product/${p.id}`)} onClick={close}>
                <span className="thumb">
                  <ProductImage product={p} sizes="56px" />
                </span>
                <span className="search-name">{p.name}</span>
                <Price value={p.price} size="sm" />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState compact title={`לא נמצאו מודלים עבור “${q}”`}>
          נסו שם של חיה או מילה באנגלית.
        </EmptyState>
      )}
    </Panel>
  );
}
