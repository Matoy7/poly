import ProductCard from './ProductCard.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import { navigate } from '../router.js';

// Order in the DOM follows reading order (RTL): beginners on the right, advanced on the left.
const CATEGORIES = [
  {
    level: 1,
    name: 'מתחילים',
    description: 'הרכבה פשוטה ומהירה',
    image: 'hedgehog',
    alt: 'קיפוד פוליגונלי מנייר',
    imageWidth: 732,
  },
  {
    level: 2,
    name: 'בינוני',
    description: 'קצת עבודה והצלחתם',
    image: 'penguin',
    alt: 'פינגווין פוליגונלי מנייר',
    imageWidth: 732,
  },
  {
    level: 3,
    name: 'מתקדמים',
    description: 'למי שאוהב אתגר',
    image: 'ballerina',
    alt: 'בלרינה פוליגונלית מנייר',
    imageWidth: 732,
  },
];

export default function DifficultyCategories() {
  return (
    <section className="section levels container" aria-labelledby="levels-title">
      <SectionHeader id="levels-title" title="דגמים לפי רמת קושי" />
      <div className="product-grid product-grid--3 product-grid--levels">
        {CATEGORIES.map((c) => {
          const to = `/products?level=${c.level}`;
          return (
            <ProductCard
              key={c.level}
              variant="category"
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
