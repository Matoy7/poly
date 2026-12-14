import { TokenTable, Heading, byPrefix } from './TokenDocs.jsx';

export default { title: 'Foundations/Typography', tags: ['!autodocs'] };

const sample = 'פסלי נייר בתלת-ממד';

export const Typography = {
  render: () => (
    <div>
      <Heading sub="Heebo (עברית) + Inter (לטינית ומספרים). טוקנים לפי תפקיד; ערכי המובייל (≤600px) מוגדרים ב-tokens.css — שנו viewport למובייל כדי לראות אותם.">סולם טיפוגרפי</Heading>
      <TokenTable
        items={byPrefix('--text-')}
        previewWidth={360}
        preview={(t) => (
          <span style={{ fontSize: `var(${t.name})`, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap' }}>{sample}</span>
        )}
      />
      <Heading>משקלים</Heading>
      <TokenTable
        items={byPrefix('--weight-')}
        previewWidth={240}
        preview={(t) => <span style={{ fontWeight: `var(${t.name})`, fontSize: 20 }}>גוזרים, מקפלים, מדביקים</span>}
      />
      <Heading>גובה שורה ומרווח אותיות</Heading>
      <TokenTable
        items={byPrefix('--leading-', '--tracking-', '--font-')}
        previewWidth={240}
        preview={(t) =>
          t.name.startsWith('--leading') ? (
            <p style={{ lineHeight: `var(${t.name})`, maxWidth: 220, background: 'var(--color-surface-alt)' }}>
              טקסט לדוגמה בשתי שורות כדי להמחיש את הגובה.
            </p>
          ) : t.name === '--tracking-caps' ? (
            <span lang="en" dir="ltr" style={{ letterSpacing: `var(${t.name})`, fontWeight: 600 }}>EXPLORE</span>
          ) : (
            <span style={{ fontFamily: t.name === '--font-sans' ? 'var(--font-sans)' : undefined, letterSpacing: `var(${t.name})` }}>אבג Aa</span>
          )
        }
      />
    </div>
  ),
};
