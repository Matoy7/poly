import { useEffect, useState } from 'react';
import { fn, userEvent, within, expect, waitFor } from 'storybook/test';
import Panel from './Panel.jsx';
import CartDrawer from './CartDrawer.jsx';
import SearchDialog from './SearchDialog.jsx';
import AccountDialog from './AccountDialog.jsx';
import EmptyState from './ui/EmptyState.jsx';
import Button from './ui/Button.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

const CART_KEY = 'poly-cart-v1';
// Overlays are position:fixed — give each its own iframe on the docs page.
const ownFrame = (height = '640px') => ({ docs: { story: { inline: false, height } } });

export default {
  title: 'Feedback & Overlays/Panel',
  component: Panel,
  parameters: {
    layout: 'fullscreen',
    ...ownFrame(),
    docs: {
      ...ownFrame().docs,
      description: {
        component:
          'משטח מודאלי יחיד לכל השכבות: `drawer` (עגלה — נפתחת מהשמאל ב-RTL) ו-`dialog` (חיפוש, חשבון). ' +
          'role="dialog" + aria-modal, לכידת Tab, Escape וקליק על הרקע סוגרים, הפוקוס חוזר לאלמנט שפתח. `[data-autofocus]` מקבל פוקוס ראשון.',
      },
    },
  },
  argTypes: {
    open: { control: 'boolean', table: { type: { summary: 'boolean' } } },
    variant: { control: 'inline-radio', options: ['drawer', 'dialog'], table: { type: { summary: "'drawer' | 'dialog'" }, defaultValue: { summary: 'drawer' } } },
    title: { control: 'text', description: 'כותרת + aria-label', table: { type: { summary: 'string' } } },
    onClose: { description: 'נקרא ב-Escape, בקליק על הרקע ובכפתור הסגירה', table: { type: { summary: '() => void' } } },
    footer: { control: false, table: { type: { summary: 'ReactNode' } } },
    children: { control: false, table: { type: { summary: 'ReactNode' } } },
  },
  args: { open: true, variant: 'dialog', title: 'כותרת הדיאלוג', onClose: fn() },
};

export const Dialog = {
  render: (args) => (
    <Panel {...args}>
      <p className="text-secondary">תוכן הדיאלוג. Escape או קליק על הרקע סוגרים.</p>
    </Panel>
  ),
};

export const Drawer = {
  args: { variant: 'drawer', title: 'מגירה' },
  render: (args) => (
    <Panel {...args} footer={<Button block>פעולה ראשית</Button>}>
      <p className="text-secondary">מגירה צמודה לקצה השמאלי (inline-start במסמך RTL).</p>
    </Panel>
  ),
};

export const EscapeCloses = {
  name: 'Interaction · Escape closes',
  args: { variant: 'dialog', title: 'בדיקת מקלדת' },
  render: Dialog.render,
  play: async ({ args }) => {
    // wait until the dialog has taken focus (its key listener is attached by then)
    await waitFor(() => expect(document.activeElement.closest('[role="dialog"]')).not.toBeNull());
    await userEvent.keyboard('{Escape}');
    await expect(args.onClose).toHaveBeenCalled();
  },
};

/* ───────── Real overlays from the app ───────── */
function OpenCart() {
  const { setOpen } = useCart();
  useEffect(() => setOpen(true), [setOpen]);
  return <CartDrawer />;
}

export const CartWithItems = {
  name: 'CartDrawer · with items',
  loaders: [async () => localStorage.setItem(CART_KEY, JSON.stringify({ bull: 1, flamingo: 2 }))],
  parameters: { docs: { description: { story: 'עגלה אמיתית (CartContext). סטפר כמות, הסרה, סה״כ ומעבר לתשלום (מסך תודה).' } } },
  render: () => <OpenCart />,
};

export const CartEmpty = {
  name: 'CartDrawer · empty',
  loaders: [async () => localStorage.removeItem(CART_KEY)],
  render: () => <OpenCart />,
};

export const Search = {
  name: 'SearchDialog',
  parameters: { docs: { description: { story: 'סינון חי על הקטלוג (עברית ואנגלית). play: הקלדה "פל" → פלמינגו.' } } },
  render: () => <SearchDialog open onClose={fn()} />,
  play: async () => {
    const body = within(document.body);
    const input = await body.findByRole('searchbox');
    await userEvent.type(input, 'פל');
    await expect(body.getByText('פלמינגו')).toBeInTheDocument();
  },
};

export const SearchNoResults = {
  name: 'SearchDialog · no results',
  render: () => <SearchDialog open onClose={fn()} />,
  play: async () => {
    const input = await within(document.body).findByRole('searchbox');
    await userEvent.type(input, 'דרקון');
  },
};

export const Account = {
  name: 'AccountDialog',
  parameters: { docs: { description: { story: 'כניסה עם קישור למייל. שליחה מציגה מצב הצלחה (EmptyState).' } } },
  render: () => <AccountDialog open onClose={fn()} />,
};

/* ───────── Toast ───────── */
function ToastTrigger({ message, withAction }) {
  const toast = useToast();
  return (
    <div style={{ padding: 24 }}>
      <Button onClick={() => toast({ message, action: withAction ? { label: 'לעגלה', onClick: fn() } : undefined })}>הצגת טוסט</Button>
    </div>
  );
}

export const Toast = {
  name: 'Toast',
  parameters: {
    ...ownFrame('320px'),
    docs: {
      ...ownFrame('320px').docs,
      description: { story: 'משוב קצר אחרי פעולה. `useToast()({ message, action? })` — אחד בכל פעם, נסגר אחרי 4 שניות, role="status" (aria-live).' },
    },
  },
  args: { message: 'שור נוסף לעגלה', withAction: true },
  argTypes: { message: { control: 'text' }, withAction: { control: 'boolean' }, open: { table: { disable: true } }, variant: { table: { disable: true } }, title: { table: { disable: true } } },
  render: (args) => <ToastTrigger {...args} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'הצגת טוסט' }));
    await expect(within(document.body).getByText('שור נוסף לעגלה')).toBeInTheDocument();
  },
};

/* ───────── EmptyState ───────── */
export const Empty = {
  name: 'EmptyState',
  parameters: { layout: 'padded', docs: { story: { inline: true }, description: { story: 'כל הודעת "אין כאן כלום" / "בוצע". `action` = { label, to?, onClick? } · `compact` לשימוש בתוך רשימות. role="status".' } } },
  argTypes: { open: { table: { disable: true } }, variant: { table: { disable: true } } },
  args: { title: 'העגלה ריקה' },
  render: (args) => (
    <div style={{ display: 'grid', gap: 32 }}>
      <EmptyState title={args.title} action={{ label: 'לכל המוצרים', to: '/products' }}>
        עוד לא בחרתם מודל? יש לנו כמה שמחכים לכם.
      </EmptyState>
      <EmptyState compact title="לא נמצאו מודלים עבור “דרקון”">
        נסו שם של חיה או מילה באנגלית.
      </EmptyState>
    </div>
  ),
};

function ErrorDemo() {
  const [retry, setRetry] = useState(0);
  return (
    <EmptyState title="משהו השתבש" action={{ label: 'לנסות שוב', onClick: () => setRetry((n) => n + 1) }}>
      לא הצלחנו לטעון את המודלים. {retry > 0 && `(ניסיון ${retry})`}
    </EmptyState>
  );
}

export const ErrorState = {
  name: 'Error state (EmptyState)',
  parameters: { layout: 'padded', docs: { story: { inline: true }, description: { story: 'אין רכיב שגיאה נפרד: מצבי שגיאה משתמשים ב-EmptyState עם פעולת ניסיון חוזר; שגיאות שדה — TextField `error`; עמוד 404 — Pages/NotFound.' } } },
  argTypes: { open: { table: { disable: true } }, variant: { table: { disable: true } } },
  render: () => <ErrorDemo />,
};
