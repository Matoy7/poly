import * as Icons from '../../components/Icons.jsx';
import { asset } from '../../router.js';
import { Heading } from './TokenDocs.jsx';

export default { title: 'Foundations/Icons', tags: ['!autodocs'] };

const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 16 };
const tile = { display: 'grid', justifyItems: 'center', gap: 8, padding: 16, background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', fontSize: 12 };
const code = { fontFamily: 'ui-monospace, monospace', direction: 'ltr' };

export const UIIcons = {
  name: 'UI icons',
  args: { size: 24, color: '#073b3e' },
  argTypes: {
    size: { control: { type: 'range', min: 16, max: 48, step: 4 } },
    color: { control: 'color', description: 'Icons use currentColor — they inherit text color.' },
  },
  render: ({ size, color }) => (
    <div>
      <Heading sub="src/components/Icons.jsx · רשת 24, קו 1.75, currentColor. ArrowIcon/ChevronIcon מצביעים לכיוון הקריאה ב-RTL.">אייקוני ממשק</Heading>
      <div style={grid}>
        {Object.entries(Icons).map(([name, Icon]) => (
          <div key={name} style={{ ...tile, color }}>
            <Icon size={size} />
            <span style={code}>{name}</span>
          </div>
        ))}
      </div>
    </div>
  ),
};

const STEP_ICONS = ['icon-choose.svg', 'icon-print.svg', 'icon-cut.svg', 'icon-fold.svg', 'icon-glue.svg'];

export const ProcessIcons = {
  name: 'Process icons',
  render: () => (
    <div>
      <Heading sub="public/images · טורקיז עם פרטים בכתום, 64×64. משמשים ב-Steps.">אייקוני תהליך</Heading>
      <div style={grid}>
        {STEP_ICONS.map((f) => (
          <div key={f} style={tile}>
            <img src={asset(f)} alt="" width="64" height="64" />
            <span style={code}>{f}</span>
          </div>
        ))}
      </div>
    </div>
  ),
};
