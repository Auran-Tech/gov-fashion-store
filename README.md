# GOV — Fashion E-Commerce

A responsive fashion storefront concept for Auran, implemented in **React 19 + Vite**, retaining GOV's original visual identity and editorial styling.

**Live storefront:** https://auran-tech.github.io/gov-fashion-store/

## Source

- [React app](./react/) — modular product catalog, lookbook, collections, product details, offers, wishlist, shopping bag, and simulated checkout.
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

GitHub Actions tests and builds the React app on main, then deploys react/dist directly to GitHub Pages. Set Settings > Pages > Source to GitHub Actions. Generated build files are not committed. The original V18 and obsolete root build are retained in Git history.

## Scope

This is a **frontend demo**, not a production commerce backend. Cart/wishlist live in localStorage, checkout is simulated and does not submit personal information or collect money.

© Auran. GOV concept storefront.
