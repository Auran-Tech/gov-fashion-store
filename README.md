# GOV — Fashion E-Commerce

A responsive fashion storefront concept for Auran, implemented in **React 19 + Vite**, retaining GOV's original visual identity and editorial styling.

**Live storefront:** https://auran-tech.github.io/gov-fashion-store/

## Source

- [React app](./react/) — modular product catalog, lookbook, collections, product details, offers, wishlist, shopping bag, and simulated checkout.
- [Original GOV V18](./GOV-V18.html) — preserved as a fallback and visual reference.
- [React migration documentation](./react/README.md) — source tree, testing, and local setup.

## Development

```bash
cd react
npm install
npm run dev
npm test
npm run test:e2e
npm run build
```

Requires Node.js 22. Browser tests require Chromium: `npx playwright install --with-deps chromium`.

## Deployment

The React app's compiled Vite output is staged as the repository root `index.html` and `assets/` by the dedicated CI workflow after tests pass. GitHub Pages publishes from `main` (root). The source project remains in `react/`; don't edit generated root assets manually.

## Scope

This is a **frontend demo**, not a production commerce backend. Cart/wishlist live in localStorage, checkout is simulated and does not submit personal information or collect money.

© Auran. GOV concept storefront.
