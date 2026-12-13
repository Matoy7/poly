import ProductCard from './ProductCard.jsx';
import { navigate } from '../router.js';

// Order in the DOM follows reading order (RTL): beginners on the right, advanced on the left.
const CATEGORIES = [
  {
    level: 1,
    name: 'מתחילים',
    description: 'הרכבה פשוטה ומהירה',
    image: 'hedgehog',
    alt: 'קיפוד פוליגונלי מנייר',
  },
  {
    level: 2,
    name: 'בינוני',
    description: 'קצת עבודה והצלחתם',
    image: 'penguin',
    alt: 'פינגווין פוליגונלי מנייר',
  },
  {
    level: 3,
    name: 'מתקדמים',
    description: 'למי שאוהב אתגר',
    image: 'ballerina',
    alt: 'בלרינה פוליגונלית מנייר',
  },
];

export default function DifficultyCategories() {
  return (
    <section className="featured levels container" aria-labelledby="levels-title">
      <div className="section-head">
        <h2 id="levels-title" className="section-title">
          דגמים לפי רמת קושי
        </h2>
      </div>
      <div className="product-grid product-grid--3">
        {CATEGORIES.map((c) => {
          const to = `/products?level=${c.level}`;
          return (
            <ProductCard
              key={c.level}
              product={{ ...c, id: `level-${c.level}`, difficulty: c.level }}
              to={to}
              description={c.description}
              onAction={() => navigate(to)}
              actionLabel={`לדגמים ברמת ${c.name}`}
            />
          );
        })}
      </div>
    </section>
  );
}
