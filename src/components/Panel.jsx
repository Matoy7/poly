import { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons.jsx';
import { IconButton } from './ui/Button.jsx';

// Accessible modal surface: drawer (side) or dialog (centered/top).
export default function Panel({ open, onClose, title, variant = 'drawer', children, footer }) {
  const ref = useRef(null);
  const lastFocus = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    lastFocus.current = document.activeElement;
    document.body.classList.add('no-scroll');
    const t = setTimeout(() => {
      const first =
        ref.current?.querySelector('[data-autofocus]') ?? ref.current?.querySelector('input, button, a');
      first?.focus();
    }, 20);
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll('a[href], button:not([disabled]), input, select, textarea');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
      lastFocus.current?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className={`panel-layer panel-layer--${variant}`}>
      <div className="panel-scrim" onClick={onClose} aria-hidden="true" />
      <div className={`panel panel--${variant}`} role="dialog" aria-modal="true" aria-label={title} ref={ref}>
        <div className="panel-head">
          <h2>{title}</h2>
          <IconButton label="סגירה" onClick={onClose}>
            <CloseIcon size="lg" />
          </IconButton>
        </div>
        <div className="panel-body">{children}</div>
        {footer && <div className="panel-foot">{footer}</div>}
      </div>
    </div>
  );
}
