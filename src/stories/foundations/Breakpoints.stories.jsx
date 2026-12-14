import { TokenTable, Heading, byPrefix } from './TokenDocs.jsx';

export default { title: 'Foundations/Breakpoints & Motion', tags: ['!autodocs'] };

const rows = [
  ['≤1024px', 'Tablet', 'רשת מוצרים 2 בשורה · footer בשלוש עמודות'],
  ['≤860px', 'Compact nav', 'תפריט המבורגר · header 64px · עמוד מוצר בעמודה אחת · שלבים 56px'],
  ['≤600px', 'Mobile', 'רשת 2 בשורה · שלבים ב-2×2 (4 שלבים) · קטגוריות 2+1 ממורכז · CTA מתחת להירו'],
];
const cell = { padding: '8px 12px', borderBottom: '1px solid var(--color-border)', textAlign: 'start' };

export const BreakpointsAndMotion = {
  name: 'Breakpoints & Motion',
  render: () => (
    <div>
      <Heading sub="media queries לא קוראות custom properties — הערכים מתועדים ב-tokens.css ונשמרים בסנכרון. השתמשו בכפתור ה-viewport בסרגל לתצוגה.">נקודות שבירה</Heading>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (
                <td key={i} style={{ ...cell, fontWeight: i === 0 ? 700 : 400, direction: i === 0 ? 'ltr' : undefined }}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Heading sub="כל האנימציות מכבדות prefers-reduced-motion.">תנועה ושכבות</Heading>
      <TokenTable items={byPrefix('--ease', '--duration-', '--stagger', '--enter-', '--z-')} preview={() => null} previewWidth={1} />
    </div>
  ),
};
