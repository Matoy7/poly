import { TokenTable, Heading, byPrefix } from './TokenDocs.jsx';

export default { title: 'Foundations/Radius & Borders', tags: ['!autodocs'] };

export const RadiusAndBorders = {
  name: 'Radius & Borders',
  render: () => (
    <div>
      <Heading sub="sm — שדות ותמונות ממוזערות · md — כרטיסים · lg — הירו, פאנלים, דיאלוגים · pill — כפתורים, צ׳יפים, תגיות.">רדיוסים</Heading>
      <TokenTable
        items={byPrefix('--radius-')}
        preview={(t) => <span style={{ display: 'block', width: 96, height: 56, background: 'var(--color-surface)', border: '1.5px solid var(--color-brand)', borderRadius: `var(${t.name})` }} />}
      />
      <Heading>עוביי קו</Heading>
      <TokenTable
        items={byPrefix('--border-')}
        preview={(t) => <span style={{ display: 'block', width: 96, borderTop: `var(${t.name}) solid var(--color-text)` }} />}
      />
    </div>
  ),
};
