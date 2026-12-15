import { OriginalityIcon, QualityIcon, SupportIcon } from './Icons.jsx';

const ITEMS = [
  { id: 'original', Icon: OriginalityIcon, title: 'מקוריות', text: 'כל הדגמים יוצרו על ידינו.' },
  { id: 'quality', Icon: QualityIcon, title: 'בקרת איכות', text: 'כל דגם נבנה ונבדק.' },
  { id: 'support', Icon: SupportIcon, title: 'אנחנו כאן', text: 'תמיכה מסביב לשעון בוואטסאפ ובמייל.' },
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
            <span className="feature-icon trust-icon">
              <it.Icon size="xl" />
            </span>
            <h3 className="trust-title">{it.title}</h3>
            <p className="trust-text">{it.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
