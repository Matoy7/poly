// Product catalogue. Prices are placeholders until real pricing is set.
export const products = [
  {
    id: 'bull',
    name: 'שור',
    nameEn: 'Bull',
    image: 'bull',
    difficulty: 3,
    badge: { label: 'מומלץ', tone: 'accent' },
    price: 10,
    pieces: 64,
    size: '42 ס״מ',
    description:
      'ראש שור מרשים בגוון חום עמוק, עם קרניים חדות ופאות מדויקות. מודל מאתגר שהופך לפריט מרכזי על כל קיר.',
  },
  {
    id: 'flamingo',
    name: 'פלמינגו',
    nameEn: 'Flamingo',
    image: 'flamingo',
    difficulty: 2,
    badge: null,
    price: 7,
    pieces: 38,
    size: '35 ס״מ',
    description:
      'פלמינגו ורוד העומד על רגל אחת — אלגנטי, קליל ומושלם לפינת מדף או שולחן עבודה.',
  },
  {
    id: 'chameleon',
    name: 'לטאה',
    nameEn: 'Chameleon',
    image: 'chameleon',
    difficulty: 2,
    badge: { label: 'חדש', tone: 'secondary' },
    price: 8,
    pieces: 46,
    size: '28 ס״מ',
    description:
      'זיקית ירוקה על ענף כתום גיאומטרי, עם זנב מסולסל. שילוב צבעים שמוסיף חיים לכל חדר.',
  },
  {
    id: 'fox',
    name: 'שועל',
    nameEn: 'Fox',
    image: 'fox',
    difficulty: 2,
    badge: null,
    price: 7,
    pieces: 40,
    size: '30 ס״מ',
    description:
      'שועל כתום יושב, עם חזה וזנב בגוון קרם. מודל חם ונעים שמתאים גם לבנייה ראשונה עם ילדים.',
  },
  {
    id: 'lion',
    name: 'אריה',
    nameEn: 'Lion',
    image: 'lion',
    difficulty: 3,
    badge: { label: 'חדש', tone: 'secondary' },
    price: 10,
    pieces: 72,
    size: '40 ס״מ',
    description:
      'אריה יושב בגאון, עם רעמה רחבה בגווני כתום ושרף ופרווה בצהוב חמים. המודל הגדול בקולקציה — לבונים שאוהבים אתגר.',
  },
  {
    id: 'parrot',
    name: 'תוכי',
    nameEn: 'Macaw',
    image: 'parrot',
    difficulty: 3,
    badge: null,
    price: 9,
    pieces: 58,
    size: '38 ס״מ',
    description:
      'תוכי מקאו אדום על ענף גיאומטרי, עם כנפיים בצהוב וכחול וזנב ארוך. פיצוץ של צבע לחדר ילדים או לסלון.',
  },
  {
    id: 'toucan',
    name: 'טוקן',
    nameEn: 'Toucan',
    image: 'toucan',
    difficulty: 2,
    badge: null,
    price: 8,
    pieces: 44,
    size: '30 ס״מ',
    description:
      'טוקן שחור על בסיס כתום, עם מקור ענק בצהוב-כתום ועין כחולה. מודל שובב שמושך את העין מכל זווית.',
  },
  {
    id: 'deer',
    name: 'ראש צבי',
    nameEn: 'Deer Head',
    image: 'deer',
    difficulty: 3,
    badge: { label: 'מומלץ', tone: 'accent' },
    price: 10,
    pieces: 66,
    size: '48 ס״מ',
    description:
      'ראש צבי לתלייה על הקיר, בגוון קרם עם קרניים מסועפות בחום-ענבר. פריט מרכזי שמחליף ציור — בלי לפגוע באף צבי.',
  },
  {
    id: 'bird',
    name: 'ציפור',
    nameEn: 'Songbird',
    image: 'bird',
    difficulty: 2,
    badge: null,
    price: 7,
    pieces: 36,
    size: '26 ס״מ',
    description:
      'ציפור צבעונית בפריסת כנפיים, בשילוב של כתום, טורקיז וסגול, על אבן קטנה. קלילה ומלאת תנועה — מושלמת למדף.',
  },
  {
    id: 'dog',
    name: 'כלב',
    nameEn: 'Puppy',
    image: 'dog',
    difficulty: 1,
    badge: null,
    price: 5,
    pieces: 28,
    size: '22 ס״מ',
    description:
      'גור שיצו מתוק בלבן וכתום-חול, עם קוקו קטן על הראש. המודל הקל בקולקציה — נקודת פתיחה מצוינת לבנייה ראשונה.',
  },
];

export const difficultyLabel = ['', 'קל', 'בינוני', 'מאתגר'];

export const findProduct = (id) => products.find((p) => p.id === id);

export const formatPrice = (n) => `₪${n}`;
