import { fn, userEvent, within, expect } from 'storybook/test';
import Header, { NAV } from './Header.jsx';
import Footer from './Footer.jsx';
import Logo from './Logo.jsx';

export default {
  title: 'Navigation/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'כותרת דביקה: לוגו (ימין), ניווט ראשי (מרכז, קו תחתון כתום לעמוד הפעיל), חשבון / חיפוש / עגלה עם מונה (שמאל). ' +
          'מתחת ל-860px — תפריט המבורגר נפתח מתחת לכותרת עם רקע מעומעם. `route` קובע את הפריט הפעיל.',
      },
    },
  },
  argTypes: {
    route: { control: 'select', options: ['/', ...NAV.slice(1).map((n) => n.path), '/product/bull'], description: 'נתיב נוכחי (hash route)', table: { type: { summary: 'string' } } },
    onSearch: { description: 'פתיחת דיאלוג החיפוש', table: { type: { summary: '() => void' } } },
    onAccount: { description: 'פתיחת דיאלוג החשבון', table: { type: { summary: '() => void' } } },
  },
  args: { route: '/', onSearch: fn(), onAccount: fn() },
};

export const Desktop = { globals: { viewport: { value: 'desktop' } } };
export const ActiveProducts = { name: 'Active item · מוצרים', args: { route: '/products' } };
export const Tablet = { globals: { viewport: { value: 'tablet' } } };
export const Mobile = { globals: { viewport: { value: 'mobile' } } };

export const MobileMenuOpen = {
  name: 'Mobile · menu open',
  globals: { viewport: { value: 'mobile' } },
  parameters: { docs: { story: { inline: false, height: '520px' } } },
  play: async ({ canvasElement }) => {
    // The toggle only exists at ≤860px; at desktop width there is nothing to open.
    if (getComputedStyle(canvasElement.querySelector('.menu-toggle')).display === 'none') return;
    const toggle = within(canvasElement).getByRole('button', { name: 'פתיחת תפריט' });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(canvasElement.querySelector('.main-nav')).toHaveClass('is-open');
  },
};

export const LogoStory = {
  name: 'Logo',
  parameters: { layout: 'padded', docs: { description: { story: 'הלוגו הקומפקטי — שועל גיאומטרי + POLY (קובץ מקור, 1010:294). נקבע לפי גובה, object-fit: contain — לעולם לא מעוות. `linked` עוטף בקישור לבית. גובה: 40 בכותרת (32 מתחת ל-860), 56 ב-footer.' } } },
  render: () => (
    <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
      <Logo className="header-logo" />
      <Logo className="footer-logo" linked={false} />
    </div>
  ),
};

export const FooterStory = {
  name: 'Footer',
  parameters: { docs: { description: { story: 'רקע טורקיז עמוק, לוגו, סלוגן, עמודות ניווט / שירות לקוחות / רשתות. במובייל — שתי עמודות.' } } },
  render: () => <Footer />,
};

export const FooterMobile = { name: 'Footer · mobile', globals: { viewport: { value: 'mobile' } }, render: () => <Footer /> };
