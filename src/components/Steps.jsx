import { asset } from '../router.js';

export const STEPS = [
  { icon: 'icon-choose.svg', label: 'בוחרים', text: 'בוחרים מודל מהקטלוג ומורידים את קובץ ה-PDF מיד אחרי הרכישה.' },
  { icon: 'icon-print.svg', label: 'מדפיסים', text: 'מדפיסים על נייר 160–220 גרם במדפסת ביתית רגילה, בגודל A4.' },
  { icon: 'icon-cut.svg', label: 'גוזרים', text: 'גוזרים לאורך הקווים הרציפים. סכין יפנית וסרגל יעזרו בדיוק.' },
  { icon: 'icon-fold.svg', label: 'מקפלים', text: 'מקפלים לאורך הקווים המקווקווים — פנימה או החוצה, לפי הסימון.' },
  { icon: 'icon-glue.svg', label: 'מדביקים', text: 'מדביקים לשונית אחר לשונית לפי המספרים, עד שהפסל מתגלה.' },
];

export default function Steps({ title = 'רק 5 שלבים', detailed = false, headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  return (
    <section className={`section steps container ${detailed ? 'steps--detailed' : ''}`} aria-labelledby="steps-title">
      <div className="steps-panel">
        <H id="steps-title" className="steps-tab">
          {title}
        </H>
        <ol className="steps-list">
        {STEPS.map((s, i) => (
          <li key={s.label} className="step">
            <img src={asset(s.icon)} alt="" width="64" height="64" className="step-icon" />
            <span className="step-label">
              <span className="step-num">{i + 1}.</span> {s.label}
            </span>
            {detailed && <p className="step-text">{s.text}</p>}
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
