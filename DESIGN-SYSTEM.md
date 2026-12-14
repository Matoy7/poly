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

## Typography (Rubik, RTL)
| Token | Size | Use |
|---|---|---|
| `--text-display` | 30→48 | home title |
| `--text-h1` | 28→40 | page titles, product name on PDP |
| `--text-h2-feature` | 26→36 | feature block heading (steps tab) |
| `--text-h2` | 22→28 | section headings, PDP price |
| `--text-h4` | 22 | step labels |
| `--text-title` | 20 | category card titles, dialog titles, empty-state titles |
| `--text-body-lg` | 18 | product titles, lead paragraphs, lg buttons |
| `--text-body` | 16 | body, nav, md buttons |
| `--text-sm` | 14 | secondary text, sm buttons, tertiary links |
| `--text-caption` | 12 | badges, captions, meta |

Weights: 400 body · 500 UI labels · 600 buttons · 700 headings. Line heights: 1.2 headings · 1.4 UI · 1.6 body.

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
- **Breadcrumbs** (`items: [{ label, to? }]`), **SectionHeader**, **Badge** (`accent | secondary | sale`), **Price** (`sm | md | lg`, `compareAt` for discounts), **Difficulty** (`sm | md`), **Chip** (with count), **TextField** (label, icon, hint, error), **QuantitySelector**, **EmptyState** (`compact`), **Toast** (`useToast()`), **Panel** (drawer/dialog).

## Breakpoints
≤1024 tablet (product grid 2-up) · ≤860 compact nav, PDP single column · ≤600 mobile (2-up grid, category cards stacked, steps as list).

## Known accessibility gap
White text on brand orange (`.btn--primary`, `.badge--accent`, cart count) is 2.7:1 — below WCAG AA. Kept as brand identity; fix options: deep-teal text on orange, or a darker orange fill. Storybook's a11y panel keeps flagging it.
