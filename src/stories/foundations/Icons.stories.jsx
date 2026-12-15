import { ICONS, ICON_SIZE, ICON_STROKE, ArrowForwardIcon, ChevronBackIcon, ChevronForwardIcon, CartIcon, PrintIcon } from '../../components/Icons.jsx';
import { FacebookIcon, InstagramIcon, PinterestIcon, YoutubeIcon } from '../../components/BrandIcons.jsx';
import { IconButton } from '../../components/ui/Button.jsx';
import { Heading } from './TokenDocs.jsx';

export default {
  title: 'Foundations/Icons',
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'מערכת האייקונים: Lucide (lucide-react) בלבד, דרך src/components/Icons.jsx — אותם רכיבים שהאתר מרנדר. ' +
          `גדלים: sm ${ICON_SIZE.sm} · md ${ICON_SIZE.md} (ברירת מחדל) · lg ${ICON_SIZE.lg} · xl ${ICON_SIZE.xl}. קו ${ICON_STROKE} אבסולוטי. צבע: currentColor + טוקני --color-icon-*.`,
      },
    },
  },
};

const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 };
const tile = { display: 'grid', justifyItems: 'center', gap: 6, padding: 16, background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', fontSize: 12, textAlign: 'center', color: 'var(--color-text)' };
const code = { fontFamily: 'ui-monospace, monospace', direction: 'ltr', fontSize: 11 };
const muted = { color: 'var(--color-text-secondary)' };
const row = { display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' };

export const Catalogue = {
  name: 'Catalogue',
  args: { size: 'lg' },
  argTypes: { size: { control: 'inline-radio', options: Object.keys(ICON_SIZE) } },
  render: ({ size }) => (
    <div>
      {['ממשק', 'כיוון', 'מאפיינים'].map((group) => (
        <section key={group} style={{ marginBottom: 32 }}>
          <Heading sub="שם ברכיב · שם רשמי ב-Lucide · שימוש">{group}</Heading>
          <div style={grid}>
            {ICONS.filter((i) => i.group === group).map(({ name, Icon, usage }) => (
              <div key={name} style={tile}>
                <Icon size={size} />
                <strong style={code}>{name}</strong>
                <span style={{ ...code, ...muted }}>lucide: {Icon.lucide}{Icon.directional ? ' · ↔ RTL' : ''}</span>
                <span style={muted}>{usage}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div>
      <Heading sub={`קו ${ICON_STROKE}px אבסולוטי — אותו משקל קו בכל גודל`}>גדלים</Heading>
      <div style={row}>
        {Object.entries(ICON_SIZE).map(([k, px]) => (
          <div key={k} style={{ ...tile, minWidth: 120 }}>
            <CartIcon size={k} />
            <span style={code}>{k} · {px}px</span>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const Colors = {
  render: () => (
    <div>
      <Heading sub="טורקיז הוא צבע ברירת המחדל; כתום רק כהדגשה סלקטיבית; סמנטי למצבים בלבד">צבעי מותג</Heading>
      <div style={row}>
        {[
          ['--color-text', 'ברירת מחדל (ממשק)'],
          ['--color-icon-brand', 'מאפיינים'],
          ['--color-icon-muted', 'משני'],
          ['--color-icon-accent', 'הדגשה'],
          ['--color-error', 'שגיאה'],
        ].map(([token, label]) => (
          <div key={token} style={{ ...tile, color: `var(${token})`, minWidth: 150 }}>
            <CartIcon size="lg" />
            <span style={{ ...code, color: 'var(--color-text)' }}>{token}</span>
            <span style={muted}>{label}</span>
          </div>
        ))}
        <div style={{ ...tile, minWidth: 150 }}>
          <span className="feature-icon" style={{ width: 64, height: 64 }}>
            <PrintIcon size="xl" />
          </span>
          <span style={code}>.feature-icon</span>
          <span style={muted}>טורקיז על דיסק כתום רך</span>
        </div>
      </div>
    </div>
  ),
};

export const RTL = {
  name: 'RTL & direction',
  render: () => (
    <div>
      <Heading sub="אייקוני כיוון מצוירים ל-LTR ומשתקפים אוטומטית תחת dir=rtl; אייקונים לא-כיווניים לא משתקפים">כיוון</Heading>
      {['rtl', 'ltr'].map((dir) => (
        <div key={dir} dir={dir} style={{ ...row, marginBottom: 16, padding: 16, background: 'var(--color-surface)', borderRadius: 12 }}>
          <span style={code}>dir="{dir}"</span>
          <span style={row}>
            הקודם <ChevronBackIcon /> · <ChevronForwardIcon /> הבא · לכל המוצרים <ArrowForwardIcon /> · <CartIcon /> (לא משתקף)
          </span>
        </div>
      ))}
    </div>
  ),
};

export const States = {
  name: 'Interactive states',
  render: () => (
    <div>
      <Heading sub="אייקון בלבד = IconButton עם label נגיש; אזור לחיצה ≥44px; hover / focus / disabled מגיעים מהכפתור">מצבים</Heading>
      <div style={row}>
        <IconButton label="עגלה">
          <CartIcon size="lg" />
        </IconButton>
        <IconButton variant="outline" size="sm" label="הבא">
          <ChevronForwardIcon />
        </IconButton>
        <IconButton variant="outline" size="sm" label="הקודם" disabled>
          <ChevronBackIcon />
        </IconButton>
      </div>
    </div>
  ),
};

export const BrandException = {
  name: 'Exception · social marks',
  render: () => (
    <div>
      <Heading sub="Lucide הסירה לוגואים של מותגים (מדיניות סימני מסחר), ולכן ארבעת סימני הרשתות ב-footer נשארו כ-SVG מקומי על אותה רשת 24 וקו 1.8 — src/components/BrandIcons.jsx, לשימוש ב-footer בלבד.">חריגה מתועדת</Heading>
      <div style={{ ...row, background: 'var(--color-surface-inverse)', color: 'var(--color-text-inverse)', padding: 16, borderRadius: 12 }}>
        <InstagramIcon /> <PinterestIcon /> <FacebookIcon /> <YoutubeIcon />
      </div>
    </div>
  ),
};
