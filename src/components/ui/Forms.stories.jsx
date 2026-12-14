import { useState } from 'react';
import { fn, userEvent, within, expect } from 'storybook/test';
import TextField from './TextField.jsx';
import QuantitySelector from './QuantitySelector.jsx';
import Chip from './Chip.jsx';
import Button from './Button.jsx';
import { SearchIcon } from '../Icons.jsx';
import { products, difficultyLabel } from '../../data/products.js';

export default {
  title: 'Forms & Inputs/Inputs',
  component: TextField,
  parameters: {
    docs: {
      description: {
        component:
          'שדה הטקסט היחיד באתר (חיפוש, מייל). תווית גלויה כברירת מחדל; `hideLabel` משאיר אותה לקוראי מסך. ' +
          '`hint`/`error` מקושרים ב-aria-describedby, `error` מסמן aria-invalid וגבול אדום. כל שאר ה-props עוברים ל-<input>.',
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'תווית (חובה — גם כשמוסתרת)', table: { type: { summary: 'string' } } },
    hideLabel: { control: 'boolean', table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } } },
    hint: { control: 'text', table: { type: { summary: 'string' } } },
    error: { control: 'text', description: 'מסמן aria-invalid ומציג הודעה', table: { type: { summary: 'string' } } },
    placeholder: { control: 'text', table: { type: { summary: 'string' } } },
    disabled: { control: 'boolean', table: { type: { summary: 'boolean' } } },
    type: { control: 'select', options: ['text', 'email', 'search'] },
    icon: { control: false, description: 'אייקון מוביל בתוך השדה (חיפוש)', table: { type: { summary: 'ReactNode' } } },
    className: { control: false, table: { type: { summary: 'string' } } },
  },
  args: { label: 'כתובת מייל', type: 'email', placeholder: 'name@example.com', dir: 'ltr', onChange: fn() },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
};

export const Default = {};
export const WithHint = { args: { hint: 'נשלח אליכם קישור כניסה — בלי סיסמאות.' } };
export const WithError = { name: 'Error state', args: { error: 'כתובת המייל אינה תקינה', defaultValue: 'name@' } };
export const Disabled = { args: { disabled: true, defaultValue: 'yotam@example.com' } };

export const Search = {
  name: 'Search input',
  args: { type: 'search', label: 'חיפוש מודלים', hideLabel: true, placeholder: 'חפשו מודל — שור, פלמינגו, שועל…', dir: undefined },
  render: (args) => <TextField {...args} icon={<SearchIcon size={20} />} />,
};

function ValidatedEmail() {
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <form
      className="form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const v = new FormData(e.currentTarget).get('email');
        const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
        setError(ok ? '' : 'כתובת המייל אינה תקינה');
        setSent(ok);
      }}
    >
      <TextField label="כתובת מייל" name="email" type="email" dir="ltr" placeholder="name@example.com" error={error} />
      <Button type="submit" block>
        שליחת קישור כניסה
      </Button>
      {sent && <p role="status" className="text-secondary">נשלח ✓</p>}
    </form>
  );
}

export const Validation = {
  name: 'Validation (interactive)',
  parameters: { docs: { description: { story: 'play: שליחה עם מייל שגוי → הודעת שגיאה; תיקון → אישור.' } } },
  render: () => <ValidatedEmail />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const input = c.getByLabelText('כתובת מייל');
    await userEvent.type(input, 'name@');
    await userEvent.click(c.getByRole('button'));
    await expect(c.getByText('כתובת המייל אינה תקינה')).toBeInTheDocument();
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await userEvent.type(input, 'poly.co.il');
    await userEvent.click(c.getByRole('button'));
    await expect(c.getByText('נשלח ✓')).toBeInTheDocument();
  },
};

/* ───────── QuantitySelector ───────── */
function QtyDemo({ min, max, start }) {
  const [v, setV] = useState(start);
  return <QuantitySelector value={v} onChange={setV} label="כמות שור" min={min} max={max} />;
}

export const Quantity = {
  name: 'QuantitySelector',
  parameters: {
    docs: {
      description: {
        story: 'סטפר בעגלה. `min` (ברירת מחדל 0 — הורדה ל-0 מסירה שורה בעגלה) ו-`max` מכבים את הכפתור המתאים. הערך מוכרז ב-aria-live.',
      },
    },
  },
  args: { min: 0, max: 5, start: 1 },
  argTypes: { min: { control: 'number' }, max: { control: 'number' }, start: { control: 'number', name: 'initial value' } },
  render: (args) => <QtyDemo key={`${args.min}-${args.max}-${args.start}`} {...args} />,
};

export const QuantityAtLimits = {
  name: 'QuantitySelector · limits',
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <QtyDemo min={0} max={5} start={0} />
      <QtyDemo min={0} max={5} start={5} />
    </div>
  ),
};

/* ───────── Chip (filters) ───────── */
function FilterChips() {
  const [level, setLevel] = useState(0);
  const count = (f) => (f ? products.filter((p) => p.difficulty === f).length : products.length);
  return (
    <div className="filters" role="group" aria-label="סינון לפי רמת קושי" style={{ justifyContent: 'flex-start' }}>
      {[0, 1, 2, 3].map((f) => (
        <Chip key={f} active={level === f} count={count(f)} onClick={() => setLevel(f)}>
          {f ? difficultyLabel[f] : 'הכול'}
        </Chip>
      ))}
    </div>
  );
}

export const Chips = {
  name: 'Chip · filter group',
  parameters: { docs: { description: { story: 'צ׳יפ toggle (aria-pressed) עם מונה תוצאות — נתוני הקטלוג האמיתיים. לחצו לבחירה.' } } },
  render: () => <FilterChips />,
};

export const ChipStates = {
  name: 'Chip · states',
  render: () => (
    <div className="filters" style={{ justifyContent: 'flex-start' }}>
      <Chip>רגיל</Chip>
      <Chip active>פעיל</Chip>
      <Chip count={4}>עם מונה</Chip>
      <Chip active count={3}>
        פעיל עם מונה
      </Chip>
    </div>
  ),
};
