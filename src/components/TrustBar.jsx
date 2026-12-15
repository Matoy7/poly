import { asset } from '../router.js';

const ITEMS = [
  { id: 'original', icon: 'icon-original.svg', title: 'מקוריות', text: 'כל הדגמים יוצרו על ידינו.' },
  { id: 'quality', icon: 'icon-quality.svg', title: 'בקרת איכות', text: 'כל דגם נבנה ונבדק.' },
  { id: 'support', icon: 'icon-support.svg', title: 'אנחנו כאן', text: 'תמיכה מסביב לשעון בוואטסאפ ובמייל.' },
];

/**
 * TrustBar — three equal reassurance points (icon above a bold title + one line),
 * separated by hairline dividers on a cream band. No cards, no frames.
 */
export default function TrustBar() {
  return (
    <section className="section trust container" aria-label="למה POLY">
      <ul className="trust-list">
        {ITEMS.map((it) => (
          <li key={it.id} className="trust-item">
            <img src={asset(it.icon)} alt="" className="trust-icon" width="64" height="64" />
            <h3 className="trust-title">{it.title}</h3>
            <p className="trust-text">{it.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
