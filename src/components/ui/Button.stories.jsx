import { fn, userEvent, within, expect } from 'storybook/test';
import Button, { IconButton } from './Button.jsx';
import { ArrowIcon, CartIcon, CloseIcon, PlusIcon, SearchIcon, TrashIcon } from '../Icons.jsx';

const row = { display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' };

export default {
  title: 'Buttons & Actions/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          'הכפתור היחיד באתר. `primary` — CTA כתום · `secondary` — מתאר · `tertiary` — קישור טקסט ("לכל המוצרים"). ' +
          'עם `to` מרונדר כקישור פנימי (hash route), עם `href` כקישור חיצוני, אחרת `<button type="button">`. ' +
          'גבהים: sm 40 · md 48 · lg 56. כל שאר ה-props עוברים לאלמנט (onClick, disabled, type, aria-*).',
      },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary'], table: { type: { summary: "'primary' | 'secondary' | 'tertiary'" }, defaultValue: { summary: 'primary' } } },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'], table: { type: { summary: "'sm' | 'md' | 'lg'" }, defaultValue: { summary: 'md' } } },
    block: { control: 'boolean', description: 'רוחב מלא', table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } } },
    disabled: { control: 'boolean', table: { type: { summary: 'boolean' } } },
    to: { control: 'text', description: 'נתיב פנימי, למשל `/products` — מרנדר `<a href="#/products">`', table: { type: { summary: 'string' } } },
    href: { control: 'text', description: 'כתובת חיצונית — מרנדר `<a>`', table: { type: { summary: 'string' } } },
    children: { control: 'text', description: 'תוכן הכפתור', table: { type: { summary: 'ReactNode' } } },
    onClick: { table: { type: { summary: '(event) => void' } } },
    className: { control: false, table: { type: { summary: 'string' } } },
  },
  args: { children: 'הוספה לעגלה', variant: 'primary', size: 'md', onClick: fn() },
};

export const Primary = {};
export const Secondary = { args: { variant: 'secondary', children: 'לכל המוצרים' } };
export const Tertiary = {
  name: 'Tertiary (text link)',
  args: { variant: 'tertiary', to: '/products' },
  render: (args) => (
    <Button {...args}>
      לכל המוצרים <ArrowIcon size={18} />
    </Button>
  ),
};

export const Sizes = {
  render: (args) => (
    <div style={row}>
      <Button {...args} size="sm">קטן · 40</Button>
      <Button {...args} size="md">בינוני · 48</Button>
      <Button {...args} size="lg">גדול · 56</Button>
    </div>
  ),
};

export const AllVariants = {
  name: 'Variants × states',
  parameters: { docs: { description: { story: 'ריחוף ולחיצה — העבירו את העכבר. focus — Tab מהמקלדת (טבעת כתומה). disabled — רקע אפור וסמן not-allowed.' } } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {['primary', 'secondary'].map((v) => (
        <div key={v} style={row}>
          <Button variant={v}>רגיל</Button>
          <Button variant={v} disabled>
            מושבת
          </Button>
          <Button variant={v} size="lg" block style={{ maxWidth: 320 }}>
            ברוחב מלא
          </Button>
        </div>
      ))}
    </div>
  ),
};

export const LinkButton = {
  name: 'As link (to)',
  args: { to: '/products', children: 'לבחירת מודל' },
};

export const KeyboardFocus = {
  name: 'Focus (keyboard)',
  parameters: { docs: { description: { story: 'play: Tab לכפתור — מציג את טבעת ה-focus-visible ובודק ש-Enter מפעיל onClick.' } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalled();
  },
};

/* ───────── IconButton ───────── */
export const IconButtons = {
  name: 'IconButton',
  parameters: {
    docs: {
      description: {
        story:
          '`IconButton` — `ghost` (header, דיאלוגים) · `outline` (הוספה לעגלה בכרטיס). `sm` = 40 נראה עם אזור לחיצה 44; `md` = 44. ' +
          '`label` חובה: הופך ל-aria-label ול-title.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={row}>
        <IconButton label="חיפוש" onClick={fn()}>
          <SearchIcon />
        </IconButton>
        <IconButton label="עגלת קניות">
          <CartIcon />
        </IconButton>
        <IconButton label="סגירה">
          <CloseIcon />
        </IconButton>
        <IconButton label="הסרה">
          <TrashIcon size={20} />
        </IconButton>
        <span style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>ghost · md</span>
      </div>
      <div style={row}>
        <IconButton variant="outline" size="sm" label="הוספת שור לעגלה">
          <PlusIcon size={18} />
        </IconButton>
        <IconButton variant="outline" size="md" label="לדגמים ברמת מתקדמים">
          <PlusIcon size={18} />
        </IconButton>
        <span style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>outline · sm / md</span>
      </div>
    </div>
  ),
};

export const IconButtonPlayground = {
  name: 'IconButton playground',
  render: (args) => (
    <IconButton {...args}>
      <PlusIcon size={18} />
    </IconButton>
  ),
  args: { variant: 'outline', size: 'sm', label: 'הוספה לעגלה', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['ghost', 'outline'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    label: { control: 'text', description: 'שם נגיש (חובה)' },
    children: { control: false },
    block: { table: { disable: true } },
    to: { table: { disable: true } },
    href: { table: { disable: true } },
  },
};
