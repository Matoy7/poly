import { userEvent, within, expect } from 'storybook/test';
import AddToCartButton from './AddToCartButton.jsx';
import { products } from '../../data/products.js';

const byId = Object.fromEntries(products.map((p) => [p.id, p]));

export default {
  title: 'Buttons & Actions/AddToCartButton',
  component: AddToCartButton,
  decorators: [(Story) => <div style={{ width: 260 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'פעולת הרכישה היחידה: כתום מותג מלא, אייקון עגלה, "הוספה לסל". שמור לפעולות רכישה בלבד — פעולות משניות נשארות שקטות. ' +
          'מצבים: idle → loading (aria-busy, לחיצות נוספות נחסמות — מונע כפילויות) → added ("נוסף לסל", טורקיז) → idle. ' +
          'מוסיף דרך CartContext, ולכן מונה הכותרת והטוסט מתעדכנים כמו בכל האתר.',
      },
    },
  },
  argTypes: {
    product: { control: 'select', options: Object.keys(byId), mapping: byId, table: { type: { summary: '{ id, name }' } } },
    size: { control: 'inline-radio', options: ['sm', 'lg'], description: 'sm — כרטיסים · lg — עמוד מוצר', table: { type: { summary: "'sm' | 'lg'" }, defaultValue: { summary: 'sm' } } },
    block: { control: 'boolean', description: 'רוחב מלא (בכרטיסים)', table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } } },
    className: { control: false, table: { type: { summary: 'string' } } },
  },
  args: { product: 'bull', size: 'sm', block: true },
};

export const Default = {};
export const Large = { name: 'Large (product page)', args: { size: 'lg', block: false } };

export const States = {
  name: 'Interaction · loading → added',
  parameters: { docs: { description: { story: 'play: לחיצה אחת → aria-busy, לחיצה שנייה בזמן הטעינה לא מוסיפה פריט נוסף → "נוסף לסל".' } } },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const btn = c.getByRole('button', { name: 'הוספה לסל: שור' });
    await userEvent.click(btn);
    await expect(btn).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(btn); // ignored while busy
    await expect(await c.findByText('נוסף לסל')).toBeInTheDocument();
    await expect(JSON.parse(localStorage.getItem('poly-cart-v1') || '{}').bull).toBe(1);
  },
  loaders: [async () => localStorage.removeItem('poly-cart-v1')],
};
