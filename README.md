# POLY — Cut. Fold. Glue.

Hebrew (RTL) storefront for downloadable Low-Poly paper sculptures.

## Online

| | URL |
|---|---|
| Website | https://matoy7.github.io/poly/ |
| Storybook (component library) | https://matoy7.github.io/poly/storybook/ |
| Design system rules | [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) |

Everything is built and published automatically — there is nothing to run locally.

## Publishing

Every push to `main` runs `.github/workflows/deploy.yml` on GitHub Actions:
`npm ci` → website build → Storybook build → both deployed to GitHub Pages (site at `/poly/`, Storybook at `/poly/storybook/`).
Progress: the repository's **Actions** tab. Repo setting required once: **Settings → Pages → Source: GitHub Actions**.

## Storybook

Every shared component, documented with the real app code, tokens and styles: Hebrew RTL first with an LTR toggle, mobile / tablet / desktop viewports, accessibility checks and interaction tests.
Stories live next to their components (`*.stories.jsx`); foundations read `src/styles/tokens.css` directly. Before building something new, check Storybook — add a documented variant to an existing component instead of a new one.

## Stack

- Vite + React 18, plain CSS with centralized design tokens (`src/styles/tokens.css`)
- Hash routing (`src/router.js`) so every page works on GitHub Pages
- Cart state in React context, persisted to `localStorage`
- Storybook 10.6 (newest line compatible with the project's Vite 5)

## Structure

```
public/images/        logo, product photos, process icons, hero, social preview image
src/styles/           tokens, base, components, layout, pages
src/components/ui/    Button, IconButton, SectionHeader, Breadcrumbs, Badge, Price, Difficulty, Chip, TextField, QuantitySelector, EmptyState
src/components/       Header, Footer, Hero, Steps, ProductCard, FeaturedProducts, DifficultyCategories, Panel, CartDrawer, SearchDialog, AccountDialog, Icons
src/pages/            Home, Products, ProductPage, content pages (how-it-works, contact, support, terms, privacy), NotFound
src/stories/          Storybook introduction and foundations
src/data/products.js  catalogue (prices are placeholders)
```

## Scripts (used by the publishing workflow)

`npm run build` (website → `dist/`) · `npm run build-storybook` (Storybook → `storybook-static/`)
