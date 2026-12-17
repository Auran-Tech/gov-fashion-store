# GOV Fashion Store — React migration branch

## Goal
Preserve the original GOV V18 **visual design and user behavior** while moving the application to React.

## Current milestone: visual compatibility adapter
This is a **working migration scaffold**, **not yet a complete declarative React rewrite**.

- Vite + React bootstraps the app.
- The original `GOV-V18.html` is imported as a source asset.
- Its original CSS and HTML are rendered without redesign, including embedded images.
- The V18 classic script still powers the interactions: hash navigation, product catalog, size selection, lookbook, wishlist, bag, discounts, simulated checkout, and animations.
- React owns initial mounting and lifecycle; V18 still owns the inner storefront DOM and mutable state. This deliberate compatibility bridge avoids a premature redesign but must be replaced before labeling the migration complete.
- The original `GOV-V18.html` and root `index.html` remain **unchanged**.

## Run locally
From the `react` directory:

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Acceptance checklist
- Compare V18 and React at desktop/mobile widths (layout, spacing, typography, imagery).
- Exercise home, shop, categories/search/sort, product details, size selection, look switching, wishlist, cart quantities, offers, checkout and confirmation.
- Test browser reload and localStorage persistence.
- Test reduced-motion, keyboard controls and mobile navigation.

## Next migration steps
1. Extract product/look data and embedded assets into static modules and image files.
2. Introduce React components for Header, ProductCard, Lookbook, Collections and Footer.
3. Move wishlist/cart/filters into React state and reducers, retaining the old localStorage keys (gov11bag, gov11wish).
4. Replace legacy hash-routing and checkout DOM mutation with React routes/forms.
5. Remove compatibility script after visual and functional regression tests pass.
6. Build and deploy compiled React assets to GitHub Pages, then switch the site entry only after sign-off.

No backend is involved; checkout remains simulated.
