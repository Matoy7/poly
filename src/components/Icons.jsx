/**
 * POLY icon system — the ONE place icons come from.
 * Every UI icon is an official Lucide icon (lucide-react), wrapped with the house defaults:
 *   size   16 sm · 20 md (default) · 24 lg · 32 xl  (ICON_SIZE)
 *   stroke 1.8, absolute — the same rendered line weight at every size
 *   color  currentColor → set by the surrounding component via --color-icon-* tokens
 *   a11y   aria-hidden by default (the control carries the label); pass `title` for a standalone icon
 *   RTL    `directional` icons are drawn for LTR and mirrored under dir="rtl" (.icon--dir)
 * Social brand marks are the single documented exception — see BrandIcons.jsx.
 */
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Droplet,
  Headset,
  LoaderCircle,
  Menu,
  Minus,
  MousePointerClick,
  Origami,
  PencilRuler,
  Plus,
  Printer,
  Scissors,
  Search,
  ShoppingCart,
  Trash2,
  UserRound,
  X,
} from 'lucide-react';

export const ICON_SIZE = { sm: 16, md: 20, lg: 24, xl: 32 };
export const ICON_STROKE = 1.8;

function make(Lucide, lucideName, { directional = false, className: base = '' } = {}) {
  function Icon({ size = 'md', title, className = '', ...rest }) {
    const px = typeof size === 'number' ? size : ICON_SIZE[size];
    const cls = ['icon', directional && 'icon--dir', base, className].filter(Boolean).join(' ');
    return (
      <Lucide
        size={px}
        strokeWidth={ICON_STROKE}
        absoluteStrokeWidth
        className={cls}
        aria-hidden={title ? undefined : true}
        role={title ? 'img' : undefined}
        aria-label={title}
        focusable="false"
        {...rest}
      />
    );
  }
  Icon.displayName = lucideName;
  Icon.lucide = lucideName;
  Icon.directional = directional;
  return Icon;
}

/* ── Interface ─────────────────────────────────────────────── */
export const CartIcon = make(ShoppingCart, 'ShoppingCart');
export const SearchIcon = make(Search, 'Search');
export const UserIcon = make(UserRound, 'UserRound');
export const MenuIcon = make(Menu, 'Menu');
export const CloseIcon = make(X, 'X');
export const PlusIcon = make(Plus, 'Plus');
export const MinusIcon = make(Minus, 'Minus');
export const CheckIcon = make(Check, 'Check');
export const TrashIcon = make(Trash2, 'Trash2');
export const DownloadIcon = make(Download, 'Download');
export const LoaderIcon = make(LoaderCircle, 'LoaderCircle', { className: 'icon--spin' });

/* ── Direction (drawn pointing "forward" in LTR, mirrored in RTL) ── */
export const ArrowForwardIcon = make(ArrowRight, 'ArrowRight', { directional: true });
export const ChevronForwardIcon = make(ChevronRight, 'ChevronRight', { directional: true });
export const ChevronBackIcon = make(ChevronLeft, 'ChevronLeft', { directional: true });
export const ChevronDownIcon = make(ChevronDown, 'ChevronDown');

/* ── Feature (steps, trust bar) — shown at xl inside .feature-icon ── */
export const ChooseIcon = make(MousePointerClick, 'MousePointerClick');
export const PrintIcon = make(Printer, 'Printer');
export const CutIcon = make(Scissors, 'Scissors');
export const FoldIcon = make(Origami, 'Origami');
export const GlueIcon = make(Droplet, 'Droplet');
export const OriginalityIcon = make(PencilRuler, 'PencilRuler');
export const QualityIcon = make(BadgeCheck, 'BadgeCheck');
export const SupportIcon = make(Headset, 'Headset');

/** Registry — drives the Storybook catalogue (same components the app renders). */
export const ICONS = [
  { name: 'CartIcon', Icon: CartIcon, group: 'ממשק', usage: 'עגלה בכותרת, כפתור "הוספה לסל"' },
  { name: 'SearchIcon', Icon: SearchIcon, group: 'ממשק', usage: 'חיפוש בכותרת ובשדה החיפוש' },
  { name: 'UserIcon', Icon: UserIcon, group: 'ממשק', usage: 'החשבון שלי (כותרת, דסקטופ)' },
  { name: 'MenuIcon', Icon: MenuIcon, group: 'ממשק', usage: 'פתיחת תפריט במובייל' },
  { name: 'CloseIcon', Icon: CloseIcon, group: 'ממשק', usage: 'סגירת תפריט, מגירה, דיאלוג, טוסט' },
  { name: 'PlusIcon', Icon: PlusIcon, group: 'ממשק', usage: 'הוספה: כרטיס מוצר במובייל, כמות, כרטיס קטגוריה' },
  { name: 'MinusIcon', Icon: MinusIcon, group: 'ממשק', usage: 'הפחתת כמות' },
  { name: 'CheckIcon', Icon: CheckIcon, group: 'ממשק', usage: 'מצב "נוסף לסל"' },
  { name: 'TrashIcon', Icon: TrashIcon, group: 'ממשק', usage: 'הסרה מהסל' },
  { name: 'DownloadIcon', Icon: DownloadIcon, group: 'ממשק', usage: 'הערת הורדת PDF (מוצר, סל)' },
  { name: 'LoaderIcon', Icon: LoaderIcon, group: 'ממשק', usage: 'מצב טעינה (מסתובב)' },
  { name: 'ArrowForwardIcon', Icon: ArrowForwardIcon, group: 'כיוון', usage: 'קישורי "לכל המוצרים"' },
  { name: 'ChevronForwardIcon', Icon: ChevronForwardIcon, group: 'כיוון', usage: 'הבא בקרוסלה, מפריד פירורי לחם' },
  { name: 'ChevronBackIcon', Icon: ChevronBackIcon, group: 'כיוון', usage: 'הקודם בקרוסלה' },
  { name: 'ChevronDownIcon', Icon: ChevronDownIcon, group: 'כיוון', usage: 'כפתור "עוד" במובייל' },
  { name: 'ChooseIcon', Icon: ChooseIcon, group: 'מאפיינים', usage: 'שלב 1 — בוחרים' },
  { name: 'PrintIcon', Icon: PrintIcon, group: 'מאפיינים', usage: 'שלב 2 — מדפיסים' },
  { name: 'CutIcon', Icon: CutIcon, group: 'מאפיינים', usage: 'שלב 3 — גוזרים' },
  { name: 'FoldIcon', Icon: FoldIcon, group: 'מאפיינים', usage: 'שלב 4 — מקפלים' },
  { name: 'GlueIcon', Icon: GlueIcon, group: 'מאפיינים', usage: 'שלב 5 — מדביקים' },
  { name: 'OriginalityIcon', Icon: OriginalityIcon, group: 'מאפיינים', usage: 'שורת אמינות — מקוריות' },
  { name: 'QualityIcon', Icon: QualityIcon, group: 'מאפיינים', usage: 'שורת אמינות — בקרת איכות' },
  { name: 'SupportIcon', Icon: SupportIcon, group: 'מאפיינים', usage: 'שורת אמינות — אנחנו כאן' },
];
