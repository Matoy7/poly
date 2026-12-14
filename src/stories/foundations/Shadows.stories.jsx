import { TokenTable, Heading, byPrefix } from './TokenDocs.jsx';

export default { title: 'Foundations/Shadows', tags: ['!autodocs'] };

export const Shadows = {
  render: () => (
    <div>
      <Heading sub="sm — כרטיס במנוחה · md — ריחוף ותפריטים · lg — דיאלוגים, מגירה, טוסט · cta — כפתור על גבי תמונה.">צללים</Heading>
      <TokenTable
        items={byPrefix('--shadow-')}
        previewWidth={140}
        preview={(t) => <span style={{ display: 'block', width: 112, height: 64, margin: 12, background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', boxShadow: `var(${t.name})` }} />}
      />
    </div>
  ),
};
