import { useState } from 'react';
import Panel from './Panel.jsx';
import { useCart } from '../context/CartContext.jsx';
import { ProductImage } from './ProductCard.jsx';
import { DownloadIcon, TrashIcon } from './Icons.jsx';
import { href } from '../router.js';
import Button, { IconButton } from './ui/Button.jsx';
import Price from './ui/Price.jsx';
import QuantitySelector from './ui/QuantitySelector.jsx';
import EmptyState from './ui/EmptyState.jsx';

export default function CartDrawer() {
  const { open, setOpen, lines, total, count, setQty, remove, clear } = useCart();
  const [done, setDone] = useState(false);
  const close = () => {
    setOpen(false);
    setDone(false);
  };

  const checkout = () => {
    clear();
    setDone(true);
  };

  return (
    <Panel
      open={open}
      onClose={close}
      title={`עגלת קניות${count ? ` (${count})` : ''}`}
      footer={
        lines.length > 0 &&
        !done && (
          <>
            <div className="cart-total">
              <span>סה״כ</span>
              <Price value={total} size="lg" />
            </div>
            <Button block onClick={checkout}>
              מעבר לתשלום
            </Button>
            <p className="caption with-icon">
              <DownloadIcon size={16} /> קבצי PDF להורדה מיידית לאחר התשלום
            </p>
          </>
        )
      }
    >
      {done ? (
        <EmptyState title="תודה! ההזמנה התקבלה" action={{ label: 'להמשך קנייה', to: '/products', onClick: close }}>
          קישורי ההורדה יישלחו לכתובת המייל שלכם.
        </EmptyState>
      ) : lines.length === 0 ? (
        <EmptyState title="העגלה ריקה" action={{ label: 'לכל המוצרים', to: '/products', onClick: close }}>
          עוד לא בחרתם מודל? יש לנו כמה שמחכים לכם.
        </EmptyState>
      ) : (
        <ul className="cart-lines">
          {lines.map(({ product, qty }) => (
            <li key={product.id} className="cart-line">
              <a href={href(`/product/${product.id}`)} onClick={close} className="thumb">
                <ProductImage product={product} sizes="80px" />
              </a>
              <div className="cart-info">
                <a href={href(`/product/${product.id}`)} onClick={close} className="cart-name">
                  {product.name}
                </a>
                <Price value={product.price * qty} size="sm" />
                <QuantitySelector
                  value={qty}
                  label={`כמות ${product.name}`}
                  onChange={(n) => setQty(product.id, n)}
                />
              </div>
              <IconButton label={`הסרת ${product.name}`} onClick={() => remove(product.id)}>
                <TrashIcon size={20} />
              </IconButton>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
