import { TokenTable, Swatch, Heading, byPrefix, tokens } from './TokenDocs.jsx';

export default { title: 'Foundations/Colors', tags: ['!autodocs'] };

export const Colors = {
  render: () => (
    <div>
      <Heading sub="קומפוננטות משתמשות רק בטוקנים הסמנטיים. כתום — לפעולות ולהדגשות; טקסט כתום משתמש ב-accent-text (עומד ב-AA).">
        צבעים סמנטיים
      </Heading>
      <TokenTable items={byPrefix('--color-')} preview={(t) => <Swatch name={t.name} />} />
      <Heading sub="ערכי הבסיס של המותג — לשימוש רק בהגדרת הטוקנים הסמנטיים.">פלטת מותג (primitives)</Heading>
      <TokenTable
        items={tokens.filter((t) => /^--(teal|mint|orange|cream|sand|grey|red|white)/.test(t.name))}
        preview={(t) => <Swatch name={t.name} />}
      />
    </div>
  ),
};
