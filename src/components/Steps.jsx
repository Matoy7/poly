import { asset } from '../router.js';

export const STEPS = [
  { id: 'choose', icon: 'icon-choose.svg', label: 'בוחרים', text: 'בוחרים מודל מהקטלוג ומורידים את קובץ ה-PDF מיד אחרי הרכישה.' },
  { id: 'print', icon: 'icon-print.svg', label: 'מדפיסים', text: 'מדפיסים על נייר 160–220 גרם במדפסת ביתית רגילה, בגודל A4.' },
  { id: 'cut', icon: 'icon-cut.svg', label: 'גוזרים', text: 'גוזרים לאורך הקווים הרציפים. סכין יפנית וסרגל יעזרו בדיוק.' },
  { id: 'fold', icon: 'icon-fold.svg', label: 'מקפלים', text: 'מקפלים לאורך הקווים המקווקווים — פנימה או החוצה, לפי הסימון.' },
  { id: 'glue', icon: 'icon-glue.svg', label: 'מדביקים', text: 'מדביקים לשונית אחר לשונית לפי המספרים, עד שהפסל מתגלה.' },
];

/**
 * Steps block.
 * Default (home): on mobile it becomes a 2×2 tile grid of the four making steps,
 * titled `mobileTitle`; "בוחרים" is hidden there and the numbering (CSS counter) follows.
 * detailed: full five-step list with descriptions (איך זה עובד) at every size.
 */
export default function Steps({ title = 'רק 5 שלבים', mobileTitle = '4 שלבים', detailed = false, headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  const compact = !detailed;
  return (
    <section
      className={`section steps container ${detailed ? 'steps--detailed' : 'steps--compact'}`}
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
            <li key={s.id} className={`step step--${s.id}`}>
              <img src={asset(s.icon)} alt="" width="64" height="64" className="step-icon" />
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
