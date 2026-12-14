import { fn, userEvent, within, expect } from 'storybook/test';
import ProductCard from './ProductCard.jsx';
import { products } from '../data/products.js';

const byId = Object.fromEntries(products.map((p) => [p.id, p]));
const hedgehog = { id: 'level-1', name: 'מתחילים', image: 'hedgehog', imageWidth: 732, alt: 'קיפוד פוליגונלי מנייר', difficulty: 1 };

export default {
  title: 'Cards/ProductCard',
  component: ProductCard,
  decorators: [(Story) => <div style={{ width: 280 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'הכרטיס היחיד לכל מוצר ולכל קטגוריה. `product` — שם ↔ מחיר, רמת קושי, וכפתור "הוספה לסל" (AddToCartButton) מוצמד לתחתית — כל הכפתורים בשורה מיושרים. ' +
          '`category` — שורת תיאור, וכפתור + עגול פותח את הרשימה המסוננת. כל הכרטיס לחיץ (קישור השם נמתח על הכרטיס); כפתורי הפעולה מעליו. ' +
          'יחס תמונה `--ratio-card` (231:206); רקע הטורקיז הוא גם מצב הטעינה.',
      },
    },
  },
  argTypes: {
    product: { control: 'select', options: Object.keys(byId), mapping: byId, description: 'אובייקט מוצר מ-src/data/products.js', table: { type: { summary: '{ id, name, image, difficulty: 1|2|3, price?, compareAt?, badge?: { label, tone }, alt?, imageWidth? }' } } },
    variant: { control: 'inline-radio', options: ['product', 'category'], table: { type: { summary: "'product' | 'category'" }, defaultValue: { summary: 'product' } } },
    to: { control: 'text', description: 'יעד הקישור (ברירת מחדל `/product/:id`)', table: { type: { summary: 'string' } } },
    description: { control: 'text', description: 'שורת תיאור (קטגוריה)', table: { type: { summary: 'string' } } },
    actionLabel: { control: 'text', description: 'קטגוריה: שם נגיש לכפתור +', table: { type: { summary: 'string' } } },
    onAction: { description: 'קטגוריה: פעולת כפתור +', table: { type: { summary: '() => void' } } },
  },
  args: { product: 'bull', variant: 'product' },
};

export const Product = {};
export const WithNewBadge = { name: 'Product · badge "חדש"', args: { product: 'chameleon' } };
export const NoBadge = { name: 'Product · no badge', args: { product: 'fox' } };
export const Discount = {
  name: 'Product · discount (edge case)',
  args: { product: { ...byId.flamingo, price: 6, compareAt: 7, badge: { label: 'מבצע', tone: 'sale' } } },
  argTypes: { product: { control: false } },
};
export const LongName = {
  name: 'Edge · long title',
  args: { product: { ...byId.fox, name: 'שועל ארקטי יושב על סלע גדול' } },
  argTypes: { product: { control: false } },
};

export const AddToCart = {
  name: 'Interaction · add to cart',
  parameters: { docs: { description: { story: 'play: לחיצה על "הוספה לסל" → מצב טעינה → "נוסף לסל" + טוסט (קונטקסט העגלה והטוסט האמיתיים).' } } },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'הוספה לסל: שור' }));
    await expect(within(document.body).getByText('שור נוסף לסל')).toBeInTheDocument();
    await expect(await c.findByText('נוסף לסל')).toBeInTheDocument();
  },
};

export const Category = {
  name: 'Category',
  args: {
    product: hedgehog,
    variant: 'category',
    description: 'הרכבה פשוטה ומהירה',
    to: '/products?level=1',
    actionLabel: 'לדגמים ברמת מתחילים',
    onAction: fn(),
  },
  argTypes: { product: { control: false } },
  parameters: { docs: { description: { story: 'במובייל: מידע ממורכז, + קומפקטי (32 עם אזור לחיצה 44) בפינה השמאלית-תחתונה. בדקו ב-viewport מובייל.' } } },
};
