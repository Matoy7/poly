# POLY — Cut. Fold. Glue.

Hebrew (RTL) storefront for downloadable Low-Poly paper sculptures.

**Live:** https://matoy7.github.io/poly/

## Stack

- Vite + React 18, plain CSS with centralized design tokens (`src/styles/tokens.css`)
- Hash routing (`src/router.js`) so every page works on GitHub Pages
- Cart state in React context, persisted to `localStorage`

## Develop

```bash
npm install
npm run dev      # http://localhost:5173/poly/
npm run build    # outputs dist/
```

## Structure

```
public/images/        logo, product photos, process icons, decorative mountains, hero
src/components/       Header, Hero, Steps, ProductCard, FeaturedProducts, Footer, CartDrawer, SearchDialog, AccountDialog, Icons
src/pages/            Home, Products, ProductPage, content pages (how-it-works, inspiration, blog, support, terms, privacy)
src/data/products.js  catalogue (prices are placeholders)
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: `npm ci` → `npm run build` → GitHub Pages.
Repo setting required once: **Settings → Pages → Source: GitHub Actions**.
