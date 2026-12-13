import { difficultyLabel } from '../../data/products.js';

/**
 * Difficulty — three-dot level indicator.
 * size: 'sm' (product cards) | 'md' (category cards, product page)
 * showLabel: prefix "רמת קושי" (hidden on narrow screens by CSS).
 */
export default function Difficulty({ level, size = 'sm', showLabel = true }) {
  return (
    <span className={`difficulty difficulty--${size}`} role="img" aria-label={`רמת קושי: ${difficultyLabel[level]}`}>
      {showLabel && (
        <span className="difficulty-label" aria-hidden="true">
          רמת קושי
        </span>
      )}
      <span className="dots" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`dot ${n <= level ? 'is-on' : ''}`} />
        ))}
      </span>
    </span>
  );
}
