# GOV Fashion Store

React 19 + Vite storefront with Zustand persistence, GSAP cart animations, i18next Arabic/English localization, and RTL/LTR support. TypeScript configuration and shared types support gradual migration.

## Development

Use Node.js 22.

```bash
npm install
npm run dev
npm test
npx playwright install --with-deps chromium
npm run test:e2e
npm run build
```

## Structure

- public/assets: canonical product and brand media
- src/components: reusable home, layout, shop and UI components
- src/pages: storefront routes
- src/store: Zustand store, reducer and persistence
- src/i18n: translations
- src/animations: cart motion
- src/styles: active GOV stylesheet (legacy.css) and app-specific styles
- src/types: shared TypeScript types
- tests: browser behavior and current desktop/mobile reference screenshots

## Data and deployment

Legacy cart and wishlist keys gov11bag and gov11wish are read for migration into gov-store-v1. Language preference is stored separately. Checkout is simulated; no real order or payment is sent.

GitHub Actions runs unit and browser tests, builds the app, and deploys react/dist on successful main pushes. The original V18 and former root build can be retrieved from Git history; they are no longer required in the working tree.
