import Hero from './Hero.jsx';
import Steps from './Steps.jsx';
import FeaturedProducts from './FeaturedProducts.jsx';
import TrustBar from './TrustBar.jsx';
import SaleProducts from './SaleProducts.jsx';
import DifficultyCategories from './DifficultyCategories.jsx';

export default {
  title: 'Specialized/Home sections',
  component: Steps,
  argTypes: {
    title: { control: 'text', table: { type: { summary: 'string' }, defaultValue: { summary: "'רק 5 שלבים'" } } },
    mobileTitle: { control: 'text', description: 'כותרת במובייל (שלב "בוחרים" מוסתר שם)', table: { type: { summary: 'string' }, defaultValue: { summary: "'4 שלבים'" } } },
    detailed: { control: 'boolean', description: 'רשימה מלאה עם תיאורים (עמוד "איך זה עובד"), בלי אנימציה', table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } } },
    headingLevel: { control: 'inline-radio', options: [2, 3], table: { type: { summary: '2 | 3' }, defaultValue: { summary: '2' } } },
  },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'סקשנים מורכבים של דף הבית — אותם רכיבים בדיוק כמו באתר. שנו viewport כדי לראות את התנהגות המובייל.' } },
  },
};

export const HeroStory = {
  name: 'Hero',
  parameters: { docs: { description: { story: 'רקע ההירו (חיות משמאל) + לוגו POLY נפרד במרחב הפתוח מימין, עם CTA ‏EXPLORE. דסקטופ 1104×371. במובייל (≤600): תמונת ההירו הקודמת בלבד (הלוגו חלק מהתמונה), בלי CTA; כותרת הפתיחה מוסתרת ויזואלית.' } } },
  render: () => <Hero />,
};
export const HeroMobile = { name: 'Hero · mobile', globals: { viewport: { value: 'mobile' } }, render: () => <Hero /> };

export const StepsHome = {
  name: 'Steps · home',
  args: { title: 'רק 5 שלבים', mobileTitle: '4 שלבים', detailed: false, headingLevel: 2 },
  parameters: {
    docs: {
      description: {
        story:
          'פאנל עם לשונית. אנימציית כניסה פעם אחת (IntersectionObserver): fade + 12px, ‏350ms, השהיה 120ms לפי מספר השלב (1 מימין → 5 משמאל). ' +
          'מכבד prefers-reduced-motion. במובייל: רשת 2×2 של 4 שלבים.',
      },
    },
  },
  render: (args) => <Steps {...args} />,
};
export const StepsMobile = { name: 'Steps · home mobile (2×2)', globals: { viewport: { value: 'mobile' } }, render: () => <Steps /> };
export const StepsDetailed = { name: 'Steps · detailed', render: () => <Steps title="חמשת השלבים" detailed /> };

export const Featured = { name: 'FeaturedProducts', render: () => <FeaturedProducts /> };

export const Categories = {
  name: 'DifficultyCategories',
  parameters: { docs: { description: { story: 'כרטיסי קטגוריה (ProductCard variant="category"). דסקטופ 3 בשורה; מובייל 2 + 1 ממורכז; לחיצה פותחת את רשימת המוצרים המסוננת.' } } },
  render: () => <DifficultyCategories />,
};
export const CategoriesMobile = { name: 'DifficultyCategories · mobile', globals: { viewport: { value: 'mobile' } }, render: () => <DifficultyCategories /> };

export const Trust = {
  name: 'TrustBar',
  render: () => <TrustBar />,
  parameters: {
    docs: {
      description: {
        story:
          'שורת אמינות אחרי "מודלים נבחרים": שלושה פריטים שווים — אייקון (טורקיז + כתום) מעל כותרת מודגשת ומשפט קצר, מפרידים אנכיים עדינים על רקע קרם. במובייל: אותם שלושה טורים, קומפקטיים, בלי גלילה.',
      },
    },
  },
};

export const Sale = {
  name: 'SaleProducts',
  render: () => <SaleProducts />,
  parameters: {
    docs: { description: { story: 'שורת "מוצרים במבצע" אחרי שורת האמינות: ארבעה מודלים שלא מופיעים בשורת הנבחרים, עם תגית כתומה "במבצע" (Badge tone="sale"). 2×2 במובייל.' } },
  },
};
