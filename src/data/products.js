// Product catalogue. Prices are placeholders until real pricing is set.
export const products = [
  {
    id: 'bull',
    name: 'שור',
    nameEn: 'Bull',
    image: 'bull',
    difficulty: 3,
    badge: { label: 'מומלץ', tone: 'accent' },
    price: 39,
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
    price: 29,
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
    price: 32,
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
    price: 29,
    pieces: 40,
    size: '30 ס״מ',
    description:
      'שועל כתום יושב, עם חזה וזנב בגוון קרם. מודל חם ונעים שמתאים גם לבנייה ראשונה עם ילדים.',
  },
];

export const difficultyLabel = ['', 'קל', 'בינוני', 'מאתגר'];

export const findProduct = (id) => products.find((p) => p.id === id);

export const formatPrice = (n) => `₪${n}`;
