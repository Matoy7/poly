import PageHeader from './PageHeader.jsx';
import Steps from '../components/Steps.jsx';
import Button from '../components/ui/Button.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { href } from '../router.js';

const EMAIL = 'hello@poly.co.il';

export function HowItWorks() {
  return (
    <>
      <PageHeader title="איך זה עובד" subtitle="מקובץ דיגיטלי לפסל נייר על המדף — בחמישה שלבים פשוטים." />
      <Steps title="חמשת השלבים" detailed headingLevel={2} />
      <section className="section container prose-block" aria-labelledby="tools-title">
        <SectionHeader id="tools-title" title="מה צריך?" />
        <ul className="tick-list">
          <li>נייר 160–220 גרם (בריסטול דק או נייר צבעוני)</li>
          <li>מדפסת ביתית רגילה</li>
          <li>מספריים חדים או סכין יפנית ומשטח חיתוך</li>
          <li>סרגל מתכת וכלי לסימון קיפולים (עט ריק עובד מצוין)</li>
          <li>דבק נוזלי שקוף או דבק פלסטי</li>
        </ul>
        <Button to="/products">לבחירת מודל</Button>
      </section>
    </>
  );
}

export function Contact() {
  return (
    <>
      <PageHeader title="צרו קשר" subtitle="שאלה, בקשה או מודל שהייתם רוצים לראות? נשמח לשמוע." />
      <section className="container prose-block">
        <p>
          כתבו לנו ונחזור אליכם תוך יום עסקים:{' '}
          <a href={`mailto:${EMAIL}`} dir="ltr">
            {EMAIL}
          </a>
        </p>
        <p>
          לשאלות נפוצות על הורדות, הדפסה והרכבה — <a href={href('/support')}>שירות לקוחות</a>.
        </p>
      </section>
    </>
  );
}

export function Support() {
  return (
    <>
      <PageHeader title="שירות לקוחות" subtitle="יש שאלה? כנראה שכבר יש לה תשובה כאן." />
      <section className="container prose-block" aria-labelledby="faq-title">
        <SectionHeader id="faq-title" title="שאלות נפוצות" />
        <details>
          <summary>האם מקבלים מוצר פיזי?</summary>
          <p>לא. אתם מקבלים קובץ PDF להדפסה ביתית, עם כל חלקי המודל, מספור והוראות.</p>
        </details>
        <details>
          <summary>כמה זמן לוקח להרכיב מודל?</summary>
          <p>בין שעתיים לשמונה שעות, בהתאם לרמת הקושי ולמספר החלקים.</p>
        </details>
        <details>
          <summary>אפשר להדפיס את הקובץ יותר מפעם אחת?</summary>
          <p>כן, לשימוש אישי — כמה פעמים שתרצו.</p>
        </details>
      </section>
      <section className="section container prose-block" id="downloads" aria-labelledby="downloads-title">
        <SectionHeader id="downloads-title" title="הורדות וקבצים" />
        <p>
          מיד לאחר התשלום יישלח אליכם מייל עם קישור להורדה. הקבצים זמינים גם בחשבון שלכם בכל עת. לא קיבלתם?
          בדקו בתיקיית הספאם או <a href={href('/contact')}>צרו קשר</a>.
        </p>
      </section>
    </>
  );
}

export function Terms() {
  return (
    <>
      <PageHeader title="תנאי שימוש" />
      <section className="container prose-block">
        <p>הקבצים הנמכרים באתר מיועדים לשימוש אישי ולא מסחרי בלבד.</p>
        <p>אין להפיץ, למכור או לשתף את הקבצים, בשלמותם או בחלקם, ללא אישור בכתב.</p>
        <p>מוצרים דיגיטליים אינם ניתנים להחזרה לאחר ההורדה, למעט במקרה של תקלה בקובץ.</p>
        <p className="caption">טקסט זמני — יוחלף בתנאי השימוש הסופיים.</p>
      </section>
    </>
  );
}

export function Privacy() {
  return (
    <>
      <PageHeader title="מדיניות פרטיות" />
      <section className="container prose-block">
        <p>אנו שומרים רק את המידע הדרוש לביצוע הזמנה ולשליחת קבצים: שם וכתובת מייל.</p>
        <p>איננו מוכרים או מעבירים מידע אישי לצדדים שלישיים.</p>
        <p>תוכן עגלת הקניות נשמר מקומית בדפדפן שלכם בלבד.</p>
        <p className="caption">טקסט זמני — יוחלף במדיניות הפרטיות הסופית.</p>
      </section>
    </>
  );
}
