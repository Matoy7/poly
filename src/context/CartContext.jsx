import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { findProduct } from '../data/products.js';
import { useToast } from './ToastContext.jsx';

const CartContext = createContext(null);
const KEY = 'poly-cart-v1';

const load = () => {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '{}');
    return data && typeof data === 'object' ? data : {};
  } catch {
    return {};
  }
};

function reducer(state, action) {
  const next = { ...state };
  switch (action.type) {
    case 'add':
      next[action.id] = (next[action.id] || 0) + (action.qty || 1);
      return next;
    case 'set':
      if (action.qty <= 0) delete next[action.id];
      else next[action.id] = action.qty;
      return next;
    case 'remove':
      delete next[action.id];
      return next;
    case 'clear':
      return {};
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, load);
  const [open, setOpen] = useState(false);
  const toast = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable */
    }
  }, [items]);

  const value = useMemo(() => {
    const lines = Object.entries(items)
      .map(([id, qty]) => ({ product: findProduct(id), qty }))
      .filter((l) => l.product);
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const total = lines.reduce((s, l) => s + l.qty * l.product.price, 0);
    return {
      lines,
      count,
      total,
      open,
      setOpen,
      // Feedback via toast + header count; the drawer opens only when asked for.
      add: (id, qty = 1) => {
        dispatch({ type: 'add', id, qty });
        const p = findProduct(id);
        toast({
          message: `${p ? p.name : 'המוצר'} נוסף לסל`,
          action: { label: 'לצפייה בסל', onClick: () => setOpen(true) },
        });
      },
      setQty: (id, qty) => dispatch({ type: 'set', id, qty }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
    };
  }, [items, open, toast]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
