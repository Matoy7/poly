import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChooseIcon, CutIcon, FoldIcon, GlueIcon, PrintIcon } from './Icons.jsx';

// `order` is the step's number — it drives both the visible numbering and the entrance sequence.
export const STEPS = [
  { id: 'choose', order: 1, Icon: ChooseIcon, label: 'בוחרים', text: 'בוחרים מודל מהקטלוג ומורידים את קובץ ה-PDF מיד אחרי הרכישה.' },
  { id: 'print', order: 2, Icon: PrintIcon, label: 'מדפיסים', text: 'מדפיסים על נייר 160–220 גרם במדפסת ביתית רגילה, בגודל A4.' },
  { id: 'cut', order: 3, Icon: CutIcon, label: 'גוזרים', text: 'גוזרים לאורך הקווים הרציפים. סכין יפנית וסרגל יעזרו בדיוק.' },
  { id: 'fold', order: 4, Icon: FoldIcon, label: 'מקפלים', text: 'מקפלים לאורך הקווים המקווקווים — פנימה או החוצה, לפי הסימון.' },
  { id: 'glue', order: 5, Icon: GlueIcon, label: 'מדביקים', text: 'מדביקים לשונית אחר לשונית לפי המספרים, עד שהפסל מתגלה.' },
];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Entrance: 'idle' (static) → 'armed' (hidden, waiting) → 'in' (staggered reveal, then stays).
 * Armed before first paint so nothing flashes; skipped entirely for reduced motion / no IO support.
 */
function useEntranceOnce(enabled) {
  const ref = useRef(null);
  const [phase, setPhase] = useState('idle');

  useLayoutEffect(() => {
    if (enabled && 'IntersectionObserver' in window && !prefersReducedMotion()) setPhase('armed');
  }, [enabled]);

  useEffect(() => {
    if (phase !== 'armed' || !ref.current) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase('in');
          io.disconnect(); // once per page load
        }
      },
      { threshold: 0.35 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [phase]);

  return [ref, phase];
}

/**
 * Steps block.
 * Default (home): staggered entrance in numbered order (1 → 5, right to left in RTL).
 * On mobile it becomes a 2×2 tile grid of the four making steps titled `mobileTitle`;
 * "בוחרים" is hidden there, numbering (CSS counter) and the sequence follow.
 * detailed: full five-step list with descriptions (איך זה עובד) at every size, no entrance.
 */
export default function Steps({ title = 'רק 5 שלבים', mobileTitle = '4 שלבים', detailed = false, headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  const compact = !detailed;
  const [ref, phase] = useEntranceOnce(compact);
  return (
    <section
      ref={ref}
      className={`section steps container ${detailed ? 'steps--detailed' : 'steps--compact'} ${
        phase !== 'idle' ? `steps--${phase}` : ''
      }`}
      aria-labelledby="steps-title"
    >
      <div className="steps-panel">
        <H id="steps-title" className="steps-tab">
          {compact ? (
            <>
              <span className="hide-sm">{title}</span>
              <span className="show-sm">{mobileTitle}</span>
            </>
          ) : (
            title
          )}
        </H>
        <ol className="steps-list">
          {STEPS.map((s) => (
            <li key={s.id} className={`step step--${s.id}`} style={{ '--order': s.order }}>
              <span className="feature-icon step-icon">
                <s.Icon size="xl" />
              </span>
              <span className="step-label">
                <span className="step-num" aria-hidden="true" /> {s.label}
              </span>
              {detailed && <p className="step-text">{s.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
