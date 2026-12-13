import PageHeader from './PageHeader.jsx';
import Steps from '../components/Steps.jsx';
import { products } from '../data/products.js';
import { ProductImage } from '../components/ProductCard.jsx';
import { asset, href } from '../router.js';

export function HowItWorks() {
  return (
    <>
      <PageHeader
        title="איך זה עובד"
        subtitle="מקובץ דיגיטלי לפסל נייר על המדף — בחמישה שלבים פשוטים."
      />
      <Steps title="חמשת השלבים" detailed headingLevel={2} />
      <section className="container prose-block with-deco" aria-labelledby="tools-title">
        <img src={asset('poly-geometric-decoration.png')} alt="" aria-hidden="true" className="deco-side" />
        <h2 id="tools-title" className="section-title">מה צריך?</h2>
        <ul className="tick-list">
          <li>נייר 160–220 גרם (בריסטול דק או נייר צבעוני)</li>
          <li>מדפסת ביתית רגילה</li>
          <li>מספריים חדים או סכין יפנית ומשטח חיתוך</li>
          <li>סרגל מתכת וכלי לסימון קיפולים (עט ריק עובד מצוין)</li>
          <li>דבק נוזלי שקוף או דבק פלסטי</li>
        </ul>
        <a href={href('/products')} className="btn btn--primary">לבחירת מודל</a>
      </section>
    </>
  );
}

export function Inspiration() {
  return (
    <>
      <PageHeader title="השראה" subtitle="כמה רעיונות לשלב פסלי נייר בבית, במשרד ובחדרי ילדים." />
      <section className="container gallery">
        {products.map((p, i) => (
          <figure key={p.id} className={`gallery-item ${i === 0 ? 'gallery-item--wide' : ''}`}>
            <ProductImage product={p} />
            <figcaption>
              <a href={href(`/product/${p.id}`)}>{p.name}</a>
            </figcaption>
          </figure>
        ))}
      </section>
    </>
  );
}

const POSTS = [
  {
    title: 'איזה נייר הכי מתאים לפסלי Low-Poly?',
    excerpt: 'משקל, גימור וצבע — כל מה שצריך לדעת לפני שמדפיסים את המודל הראשון.',
    date: 'דצמבר 2026',
  },
  {
    title: '5 טיפים לקיפולים חדים ומדויקים',
    excerpt: 'סימון מוקדם של קווי הקיפול הוא ההבדל בין מודל טוב למודל מושלם.',
    date: 'נובמבר 2026',
  },
  {
    title: 'בונים עם ילדים: המודלים שהכי מתאימים להתחלה',
    excerpt: 'איך להפוך את ההרכבה לפעילות משפחתית מהנה, בלי תסכולים.',
    date: 'אוקטובר 2026',
  },
];

export function Blog() {
  return (
    <>
      <PageHeader title="בלוג" subtitle="מדריכים, טיפים וסיפורים מאחורי הקלעים." />
      <section className="container posts">
        {POSTS.map((p) => (
          <article key={p.title} className="post-card">
            <p className="eyebrow">{p.date}</p>
            <h2>{p.title}</h2>
            <p>{p.excerpt}</p>
            <span className="soon">בקרוב</span>
          </article>
        ))}
      </section>
    </>
  );
}

export function Support() {
  return (
    <>
      <PageHeader title="שירות לקוחות" subtitle="יש שאלה? כנראה שכבר יש לה תשובה כאן." />
      <section className="container prose-block">
        <h2 className="section-title">שאלות נפוצות</h2>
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

        <h2 id="downloads" className="section-title">הורדות וקבצים</h2>
        <p>
          מיד לאחר התשלום יישלח אליכם מייל עם קישור להורדה. הקבצים זמינים גם בחשבון שלכם בכל עת.
          לא קיבלתם? בדקו בתיקיית הספאם או פנו אלינו.
        </p>

        <h2 id="contact" className="section-title">צור קשר</h2>
        <p>
          כתבו לנו ונחזור אליכם תוך יום עסקים:{' '}
          <a href="mailto:hello@poly.co.il" dir="ltr">hello@poly.co.il</a>
        </p>
      </section>
    </>
  );
}

export function Terms() {
  return (
    <>
      <PageHeader title="תנאי שימוש" />
      <section className="container prose-block legal">
        <p>הקבצים הנמכרים באתר מיועדים לשימוש אישי ולא מסחרי בלבד.</p>
        <p>אין להפיץ, למכור או לשתף את הקבצים, בשלמותם או בחלקם, ללא אישור בכתב.</p>
        <p>מוצרים דיגיטליים אינם ניתנים להחזרה לאחר ההורדה, למעט במקרה של תקלה בקובץ.</p>
        <p className="muted">טקסט זמני — יוחלף בתנאי השימוש הסופיים.</p>
      </section>
    </>
  );
}

export function Privacy() {
  return (
    <>
      <PageHeader title="מדיניות פרטיות" />
      <section className="container prose-block legal">
        <p>אנו שומרים רק את המידע הדרוש לביצוע הזמנה ולשליחת קבצים: שם וכתובת מייל.</p>
        <p>איננו מוכרים או מעבירים מידע אישי לצדדים שלישיים.</p>
        <p>תוכן עגלת הקניות נשמר מקומית בדפדפן שלכם בלבד.</p>
        <p className="muted">טקסט זמני — יוחלף במדיניות הפרטיות הסופית.</p>
      </section>
    </>
  );
}

