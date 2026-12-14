import { TokenTable, Heading, byPrefix } from './TokenDocs.jsx';

export default { title: 'Foundations/Spacing', tags: ['!autodocs'] };

export const Spacing = {
  render: () => (
    <div>
      <Heading sub="רשת 8 נקודות. 4px (--space-0-5) מיועד לכוונון אופטי בלבד. סקשנים: 48 בין בלוקים, 32 לקבוצת כותרת.">מרווחים</Heading>
      <TokenTable
        items={byPrefix('--space-', '--section-space', '--gutter')}
        previewWidth={220}
        preview={(t) => <span style={{ display: 'block', height: 16, width: `var(${t.name})`, background: 'var(--color-accent)', borderRadius: 2 }} />}
      />
      <Heading>גדלי רכיבים ופריסה</Heading>
      <TokenTable
        items={byPrefix('--control-', '--touch-min', '--icon-', '--container', '--header-h', '--ratio-')}
        previewWidth={220}
        preview={(t) =>
          t.name.startsWith('--ratio') ? (
            <span style={{ display: 'block', width: 120, aspectRatio: `var(${t.name})`, background: 'var(--color-media)', borderRadius: 'var(--radius-sm)' }} />
          ) : t.name === '--container' ? (
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>רוחב תוכן מקסימלי</span>
          ) : (
            <span style={{ display: 'block', height: `var(${t.name})`, width: `var(${t.name})`, maxWidth: 200, maxHeight: 80, border: '1.5px dashed var(--color-brand)', borderRadius: 4 }} />
          )
        }
      />
    </div>
  ),
};
