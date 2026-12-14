import Badge from './Badge.jsx';
import Price from './Price.jsx';
import Difficulty from './Difficulty.jsx';

const row = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' };
// Badge is absolutely positioned over product media; this frame mirrors that context.
const media = { position: 'relative', width: 200, aspectRatio: '231 / 206', background: 'var(--color-media)', borderRadius: 'var(--radius-md)' };

export default {
  title: 'Specialized/Badges, Price & Difficulty',
  component: Price,
  parameters: { docs: { description: { component: 'אינדיקטורים קטנים שמופיעים על כרטיסים, בעגלה ובעמוד המוצר.' } } },
};

export const Badges = {
  parameters: { docs: { description: { story: '`Badge` — tone: `accent` (מומלץ) · `secondary` (חדש) · `sale` (הנחה). ממוקם בפינת ה-inline-start של התמונה.' } } },
  render: (args) => (
    <div style={row}>
      <div style={media}>
        <Badge tone="accent">מומלץ</Badge>
      </div>
      <div style={media}>
        <Badge tone="secondary">חדש</Badge>
      </div>
      <div style={media}>
        <Badge tone="sale">‎-20%</Badge>
      </div>
      <div style={media}>
        <Badge tone={args.tone}>{args.label}</Badge>
      </div>
    </div>
  ),
  args: { tone: 'accent', label: 'מבצע' },
  argTypes: { tone: { control: 'inline-radio', options: ['accent', 'secondary', 'sale'] }, label: { control: 'text' } },
};

export const Prices = {
  name: 'Price',
  args: { value: 10, size: 'md' },
  argTypes: {
    value: { control: { type: 'number', min: 0 }, description: 'מחיר ב-₪', table: { type: { summary: 'number' } } },
    compareAt: { control: { type: 'number', min: 0 }, description: 'מחיר מקורי — מוצג מחוק כשהוא גבוה מ-value', table: { type: { summary: 'number' } } },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'sm — רשימות · md — כרטיסים · lg — עמוד מוצר', table: { type: { summary: "'sm' | 'md' | 'lg'" }, defaultValue: { summary: 'md' } } },
  },
  render: (args) => <Price {...args} />,
};

export const PriceSizes = {
  name: 'Price · sizes & discount',
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={row}>
        <Price value={7} size="sm" />
        <Price value={7} size="md" />
        <Price value={10} size="lg" />
      </div>
      <div style={row}>
        <Price value={8} compareAt={10} size="md" />
        <Price value={8} compareAt={10} size="lg" />
        <span style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>הנחה: מחיר מקורי מחוק + טקסט "במקום" לקוראי מסך</span>
      </div>
    </div>
  ),
};

export const DifficultyLevels = {
  name: 'Difficulty',
  args: { level: 2, size: 'sm', showLabel: true },
  argTypes: {
    level: { control: { type: 'inline-radio' }, options: [1, 2, 3], description: '1 קל · 2 בינוני · 3 מאתגר' },
    size: { control: 'inline-radio', options: ['sm', 'md'], description: 'sm — כרטיסי מוצר (8px) · md — קטגוריות/עמוד מוצר (12px)' },
    showLabel: { control: 'boolean', description: 'קידומת "רמת קושי" (מוסתרת במובייל)' },
  },
  render: (args) => <Difficulty {...args} />,
};

export const DifficultyAll = {
  name: 'Difficulty · all levels',
  parameters: { docs: { description: { story: 'role="img" עם aria-label "רמת קושי: …" — הנקודות עצמן מוסתרות מקוראי מסך. סדר הנקודות RTL.' } } },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {[1, 2, 3].map((l) => (
        <div key={l} style={row}>
          <Difficulty level={l} />
          <Difficulty level={l} size="md" showLabel={false} />
        </div>
      ))}
    </div>
  ),
};
