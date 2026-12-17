# GOV Fashion Store — React Migration

Source: original `GOV-V18.html` in this repository. This branch preserves the existing live static storefront while migrating its UI and functionality to React.

## Run locally

```bash
cd react
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Compatibility

- Uses original V18 stylesheet (including responsive and reduced-motion styles) and all 16 original embedded assets.
- Hash routes preserved: `#home`, `#shop`, `#new-arrivals`, `#offers`, `#product/0`, `#wishlist`, `#cart`, `#checkout`, `#confirmation`.
- Persists bag and wishlist to the same localStorage keys as the existing V18 prototype (`gov11bag`, `gov11wish`).
- Orders and payment remain simulated; no backend or real checkout.

## Deployment

The React Vite app is in `react/` and is not automatically served on GitHub Pages until a deployment workflow publishes its `dist/` output. Avoid replacing the live `index.html` with unbuilt JSX. Validate feature parity before switching live traffic.

## Manual acceptance checklist

- Look selector and outfit images
- Responsive navbar, search and collection controls
- Category, search and price sort
- Product detail, size selection and wishlist toggle
- Add/remove cart, quantities, persistence after reload
- Validated demo checkout and confirmation (no real payment)
- Reduced motion and narrow viewport layout
