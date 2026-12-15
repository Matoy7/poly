# POLY Design System

Single source of truth: `src/styles/tokens.css`. Components use **semantic tokens only**.

**Component catalog:** Storybook (`npm run storybook`, live at https://matoy7.github.io/poly/storybook/) documents every component below with the real code, props, variants, states, RTL/LTR, viewports and a11y checks.

## Styles
| File | Contents |
|---|---|
| `tokens.css` | palette primitives → semantic tokens (color, type, space, radius, border, shadow, size, motion, z-index) |
| `base.css` | reset, body, focus ring, utilities (`.container`, `.caption`, `.text-secondary`, `.sr-only`) |
| `components.css` | Button, IconButton, SectionHeader, Badge, Price, Difficulty, ProductCard + grids, Chip, TextField, QuantitySelector, EmptyState, Toast, Panel (drawer/dialog) |
| `layout.css` | section rhythm, header, hero, intro, steps block, footer, breakpoints |
| `pages.css` | page header, filters, breadcrumbs, product detail, prose/FAQ |

## Color
Brand: teal `--color-brand` (#087F80), deep teal `--color-brand-strong` / `--color-text` (#073B3E), mint `--color-secondary`, orange `--color-accent` (#FF7417), cream `--color-bg`.
- Orange is for CTAs and key accents. Orange **text** uses `--color-accent-text` (#B84E06, AA on cream).
- Text links use `--color-link` (#076F70, AA).
- States: `--color-hover`, `--color-active`, `--color-disabled`, `--color-text-disabled`, `--color-border-focus`, `--color-focus-ring`.
- Status: `--color-success`, `--color-warning`, `--color-error`.
- No gradients.

## Typography (Heebo + Inter, RTL)
Font stack `'Inter', 'Heebo', …`: Inter renders Latin text and numerals; Inter has no Hebrew glyphs, so Hebrew falls through to Heebo. Sizes are role tokens; mobile (≤600px) values are set in `tokens.css`.

| Token | Desktop | Mobile | Use |
|---|---|---|---|
| `--text-h1` | 32 | 25 | page titles, home title (800 on home only) |
| `--text-h2` | 22 | 19 | section headings, steps title, product-page price |
| `--text-h3` | 18 | 16 | dialog/panel titles, FAQ questions, tagline |
| `--text-body-lg` | 17 | 15 | lead paragraphs, large buttons |
| `--text-body` | 16 | 15 | body, buttons |
| `--text-product` | 16 | 15 | product & category titles, step labels |
| `--text-price` | 15 | 14 | card prices |
| `--text-sm` | 14 | 13 | secondary text, descriptions |
| `--text-nav` | 14 | 13 | navigation, footer links |
| `--text-caption` | 13 | 12 | badges, meta, difficulty label |

Weights: 400 body · 500 navigation & secondary labels · 600 buttons · 700 headings, product names, prices · 800 home title only. Line heights: 1.25 headings · 1.45 UI/card text · 1.65 body · 1.75 descriptions & footer. No negative tracking in Hebrew.

## Action hierarchy
Solid orange (`.btn--primary`) only for the primary action in a view. Secondary actions are outlined and hover to a light tint (`--color-accent-subtle`), never solid. The card "+" and the "מומלץ" badge use the same quiet tint. Text links use `--color-accent-text`.

## Spacing — 8-point grid
`--space-1` 8 · `-2` 16 · `-3` 24 · `-4` 32 · `-5` 40 · `-6` 48 · `-7` 56 · `-8` 64 · `-10` 80 · `-12` 96. `--space-0-5` (4) for optical adjustments only.
- Sections: `.section` = 48 above; title groups 32; page header 64/48.
- Cards: 16 padding, 24 grid gap (16 on mobile).

## Shape & elevation
Radius: `sm` 8 (inputs, thumbnails) · `md` 16 (cards) · `lg` 24 (hero, panels, dialogs) · `pill` (buttons, chips, badges).
Borders: 1px dividers · 1.5px controls. Shadows: `sm` resting card · `md` hover/menu · `lg` overlays · `cta` button on imagery.

## Components (`src/components/ui/`)
- **Button** — `primary | secondary | tertiary`, `sm 40 | md 48 | lg 56`, `block`. Hero EXPLORE = documented variant (fixed 125px, caps tracking, CTA shadow).
- **IconButton** — `ghost | outline`, `sm` (40 visual / 44 hit) · `md` 44. Label required.
- **ProductCard** — `product` (price + add) · `category` (description, opens listing). Whole card is clickable. Image ratio `--ratio-card` (231:206).
- **Breadcrumbs** (`items: [{ label, to? }]`), **SectionHeader**, **Badge** (`accent | secondary | sale`), **Price** (`sm | md | lg`, `compareAt` for discounts), **Difficulty** (`sm | md`; empty dots are outlined rings), **Chip** (with count), **TextField** (label, icon, hint, error), **QuantitySelector**, **EmptyState** (`compact`), **Toast** (`useToast()`), **Panel** (drawer/dialog).

## Icons

One library: **Lucide** (`lucide-react`), imported only through `src/components/Icons.jsx`. That module wraps each Lucide icon with the house defaults and exports semantic names (`CartIcon`, `ChevronForwardIcon`, `PrintIcon`…) plus the `ICONS` registry, which the Storybook catalogue renders.

| | |
|---|---|
| Sizes | `sm` 16 (inline with small text) · `md` 20 (default, inside buttons) · `lg` 24 (header & panel controls) · `xl` 32 (feature icons) — tokens `--icon-*` |
| Stroke | 1.8px, absolute — the same line weight at every size |
| Color | `currentColor` (deep teal text by default) · `--color-icon-brand` teal for feature icons · `--color-icon-accent` orange only selectively · semantic colors only for states |
| Feature icons | `.feature-icon`: teal icon at 50% of a soft orange disc (`--color-icon-tile`); disc size set by context (steps 64/56/44, trust 56/48) |
| RTL | Directional icons (`ArrowForwardIcon`, `ChevronForwardIcon`, `ChevronBackIcon`) are drawn for LTR and mirrored by `.icon--dir:dir(rtl)`; everything else never mirrors |
| A11y | Icons are `aria-hidden`; icon-only controls are `IconButton` with a required `label` (≥44px hit area, hover/focus/disabled from the button) |
| Loading | `LoaderIcon` (`LoaderCircle`, spinning) |

**Exception:** the four social marks in the footer (Instagram, Pinterest, Facebook, YouTube) live in `src/components/BrandIcons.jsx`. Lucide removed brand logos in v1 (trademark policy), so they stay as local outlines on the same 24px grid and 1.8 stroke. Use them in the footer only.


## Breakpoints
≤1024 tablet (product grid 2-up) · ≤860 compact nav, PDP single column · ≤600 mobile (2-up grid, category cards stacked, steps as list).

## Known accessibility gap
White text on brand orange (`.btn--primary`, cart count) is 2.7:1 — below WCAG AA. Kept as brand identity; fix options: deep-teal text on orange, or a darker orange fill. Storybook's a11y panel keeps flagging it.
