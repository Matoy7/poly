// Documentation helpers for Storybook only (not app UI). They read src/styles/tokens.css
// directly, so the docs always reflect the real token file — nothing is duplicated here.
import tokensCss from '../../styles/tokens.css?raw';

/** Parses `--name: value; /* note *\/` lines of the :root block into { name, value, note }. */
export const tokens = (() => {
  const root = tokensCss.slice(tokensCss.indexOf(':root'), tokensCss.indexOf('@media'));
  const out = [];
  for (const m of root.matchAll(/--([\w-]+):\s*([^;]+);(?:\s*\/\*\s*(.*?)\s*\*\/)?/g)) {
    out.push({ name: `--${m[1]}`, value: m[2].trim(), note: m[3] ?? '' });
  }
  return out;
})();

export const byPrefix = (...prefixes) => tokens.filter((t) => prefixes.some((p) => t.name.startsWith(p)));

const resolved = (name) =>
  typeof window === 'undefined' ? '' : getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const cell = { padding: '8px 12px', borderBottom: '1px solid var(--color-border)', verticalAlign: 'middle', textAlign: 'start' };
const mono = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12, direction: 'ltr', unicodeBidi: 'isolate' };

export function TokenTable({ items, preview, previewWidth = 120 }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
      <thead>
        <tr>
          <th style={{ ...cell, width: previewWidth }}>תצוגה</th>
          <th style={cell}>Token</th>
          <th style={cell}>ערך</th>
          <th style={cell}>שימוש</th>
        </tr>
      </thead>
      <tbody>
        {items.map((t) => (
          <tr key={t.name}>
            <td style={cell}>{preview(t)}</td>
            <td style={cell}>
              <code style={mono}>{t.name}</code>
            </td>
            <td style={cell}>
              <code style={mono}>{t.value}</code>
              {t.value.startsWith('var(') && (
                <div style={{ ...mono, color: 'var(--color-text-muted)' }}>→ {resolved(t.name)}</div>
              )}
            </td>
            <td style={{ ...cell, color: 'var(--color-text-secondary)' }}>{t.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export const Swatch = ({ name }) => (
  <span
    style={{
      display: 'block',
      width: 96,
      height: 40,
      borderRadius: 'var(--radius-sm)',
      background: `var(${name})`,
      boxShadow: 'inset 0 0 0 1px var(--color-border)',
    }}
  />
);

export const Heading = ({ children, sub }) => (
  <div style={{ margin: '32px 0 16px' }}>
    <h2 style={{ fontSize: 'var(--text-h3)' }}>{children}</h2>
    {sub && <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>{sub}</p>}
  </div>
);
