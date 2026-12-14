import SectionHeader from './SectionHeader.jsx';
import Breadcrumbs from './Breadcrumbs.jsx';
import PageHeader from '../../pages/PageHeader.jsx';
import ProductCard from '../ProductCard.jsx';
import { products } from '../../data/products.js';

export default {
  title: 'Layout/Sections & Grids',
  component: SectionHeader,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'מבני פריסה משותפים: `.container` (1140 + gutter), `.section` (48 מעל כל בלוק), `SectionHeader` (כותרת + קישור "לכל…"), ' +
          '`PageHeader` (כותרת עמוד), ורשתות מוצרים: `.product-grid` (4 → 2 בטאבלט/מובייל), `--3`, `--levels` (2+1 במובייל), `--related` (2 במובייל).',
      },
    },
  },
  argTypes: {
    title: { control: 'text', table: { type: { summary: 'ReactNode' } } },
    as: { control: 'inline-radio', options: ['h2', 'h3'], table: { type: { summary: "'h2' | 'h3'" }, defaultValue: { summary: 'h2' } } },
    action: { control: 'object', description: '`{ to, label }` — קישור tertiary בצד השני', table: { type: { summary: '{ to: string, label: string }' } } },
    id: { control: 'text', description: 'לשימוש ב-aria-labelledby של הסקשן', table: { type: { summary: 'string' } } },
  },
};

export const Section = {
  name: 'Section + SectionHeader',
  args: { title: 'מודלים נבחרים', action: { to: '/products', label: 'לכל המוצרים' } },
  render: (args) => (
    <section className="section container">
      <SectionHeader {...args} />
      <p className="text-secondary">תוכן הסקשן…</p>
    </section>
  ),
};

export const SectionHeaderNoAction = { name: 'SectionHeader · without action', args: { title: 'דגמים לפי רמת קושי' }, render: Section.render };

export const PageHeaderStory = {
  name: 'PageHeader',
  render: () => <PageHeader title="כל המודלים" subtitle="קובץ PDF אחד, נייר, מספריים ודבק — וזה כל מה שצריך." />,
};

export const BreadcrumbsStory = {
  name: 'Breadcrumbs',
  parameters: { docs: { description: { story: '`items: [{ label, to? }]` — הפריט האחרון הוא העמוד הנוכחי (aria-current). החץ מצביע לכיוון הקריאה — החליפו ל-LTR בסרגל כדי לראות היפוך.' } } },
  render: () => <Breadcrumbs items={[{ label: 'בית', to: '/' }, { label: 'מוצרים', to: '/products' }, { label: 'שור' }]} />,
};

export const ProductGrid4 = {
  name: 'Grid · 4-up (product-grid)',
  parameters: { docs: { description: { story: '4 בשורה · 2 בטאבלט (≤1024) · 2 במובייל עם רווח 16. שנו viewport בסרגל.' } } },
  render: () => (
    <div className="container">
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  ),
};

export const ProductGridRelated = {
  name: 'Grid · 3-up related (product-grid--3 --related)',
  parameters: { docs: { description: { story: '3 בשורה; במובייל מוצגים 2 בלבד כדי לא להשאיר כרטיס יתום.' } } },
  render: () => (
    <div className="container">
      <div className="product-grid product-grid--3 product-grid--related">
        {products.slice(1).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  ),
};
