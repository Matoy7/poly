import { useState } from 'react';
import Panel from './Panel.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../data/products.js';
import { ProductImage } from './ProductCard.jsx';
import { MinusIcon, PlusIcon, TrashIcon } from './Icons.jsx';
import { href } from '../router.js';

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
        lines.length > 0 && (
          <>
            <div className="cart-total">
              <span>סה״כ</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <button className="btn btn--primary btn--block" onClick={checkout}>
              מעבר לתשלום
            </button>
            <p className="fine">קבצי PDF להורדה מיידית לאחר התשלום.</p>
          </>
        )
      }
    >
      {done ? (
        <div className="empty-state">
          <p className="empty-title">תודה! ההזמנה התקבלה</p>
          <p>קישורי ההורדה יישלחו לכתובת המייל שלכם.</p>
          <a href={href('/products')} className="btn btn--outline" onClick={close}>
            להמשך קנייה
          </a>
        </div>
      ) : lines.length === 0 ? (
        <div className="empty-state">
          <p className="empty-title">העגלה ריקה</p>
          <p>עוד לא בחרתם מודל? יש לנו כמה שמחכים לכם.</p>
          <a href={href('/products')} className="btn btn--outline" onClick={close}>
            לכל המוצרים
          </a>
        </div>
      ) : (
        <ul className="cart-lines">
          {lines.map(({ product, qty }) => (
            <li key={product.id} className="cart-line">
              <a href={href(`/product/${product.id}`)} onClick={close} className="cart-thumb">
                <ProductImage product={product} />
              </a>
              <div className="cart-info">
                <a href={href(`/product/${product.id}`)} onClick={close} className="cart-name">
                  {product.name}
                </a>
                <span className="cart-price">{formatPrice(product.price * qty)}</span>
                <div className="qty" role="group" aria-label={`כמות ${product.name}`}>
                  <button aria-label="הוספת יחידה" onClick={() => setQty(product.id, qty + 1)}>
                    <PlusIcon size={16} />
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button aria-label="הפחתת יחידה" onClick={() => setQty(product.id, qty - 1)}>
                    <MinusIcon size={16} />
                  </button>
                </div>
              </div>
              <button className="icon-btn" aria-label={`הסרת ${product.name}`} onClick={() => remove(product.id)}>
                <TrashIcon size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
