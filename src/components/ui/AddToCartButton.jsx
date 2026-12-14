import { useEffect, useRef, useState } from 'react';
import Button from './Button.jsx';
import { CartIcon, CheckIcon, PlusIcon } from '../Icons.jsx';
import { useCart } from '../../context/CartContext.jsx';

const LOCK_MS = 450; // loading lock — absorbs double clicks/taps
const ADDED_MS = 1600; // confirmation state before returning to idle

/**
 * AddToCartButton — the single purchase action (solid brand orange, cart icon, "הוספה לסל").
 * States: idle → loading (aria-busy, further clicks ignored) → added ("נוסף לסל", deep teal) → idle.
 * Adds through CartContext, so the header count and the toast update as everywhere else.
 * On mobile product cards it becomes a compact orange square with + (label hidden; the aria-label keeps the name).
 * size: 'sm' (product cards) | 'lg' (product page). `block` = full width.
 */
export default function AddToCartButton({ product, size = 'sm', block = false, className = '' }) {
  const { add } = useCart();
  const [state, setState] = useState('idle');
  const timers = useRef([]);
  const locked = useRef(false); // synchronous guard: React state updates are async, rapid clicks would slip through

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const onClick = () => {
    if (locked.current) return; // prevent duplicate submissions
    locked.current = true;
    setState('loading');
    add(product.id);
    timers.current.push(
      setTimeout(() => setState('added'), LOCK_MS),
      setTimeout(() => {
        setState('idle');
        locked.current = false;
      }, LOCK_MS + ADDED_MS),
    );
  };

  const busy = state !== 'idle';
  return (
    <Button
      size={size}
      block={block}
      className={`btn--cart ${state !== 'idle' ? `is-${state}` : ''} ${className}`.trim()}
      onClick={onClick}
      aria-busy={state === 'loading'}
      aria-disabled={busy}
      aria-label={state === 'added' ? `${product.name} נוסף לסל` : `הוספה לסל: ${product.name}`}
    >
      {state === 'loading' ? (
        <>
          <span className="spinner" aria-hidden="true" /> <span className="btn-cart-label">מוסיף…</span>
        </>
      ) : state === 'added' ? (
        <>
          <CheckIcon size={18} /> <span className="btn-cart-label">נוסף לסל</span>
        </>
      ) : (
        <>
          <CartIcon size={18} className="btn-cart-icon" />
          <PlusIcon size={22} className="btn-cart-plus" />
          <span className="btn-cart-label">הוספה לסל</span>
        </>
      )}
    </Button>
  );
}
