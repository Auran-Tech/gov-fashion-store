# GOV Fashion Store — React migration

A feature-oriented React migration of the original [GOV V18](../GOV-V18.html) storefront. The goal is to retain the same fashion identity, imagery, animations, product catalog and demo shopping flows while replacing the monolithic HTML/JavaScript application with maintainable React.

> **Status:** React application implemented with functional browser tests and production build checks. V18 comparison screenshots are captured in CI; the original V18 remains available as a visual reference and fallback. Differences in small layout and interactions may remain.

## Stack

- React 19 (functional components, hooks, Context + reducer)
- Vite 7
- CSS (original V18 stylesheet retained as a visual reference/base, with React-specific overrides)
- Hash-based navigation suitable for a static GitHub Pages deployment
- Client-side demo shopping: no real payment, backend or order submission

## Structure

```text
react/
├── public/
│   └── assets/               # 16 original GOV media assets, extracted from base64
├── src/
│   ├── components/
│   │   ├── home/
│   │   │   ├── Collections.jsx
│   │   │   ├── Lookbook.jsx
│   │   │   └── StylistEdit.jsx
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   └── shop/
│   │       ├── Catalog.jsx
│   │       ├── ProductCard.jsx
│   │       └── ProductGrid.jsx
│   │   └── ui/
│   │       └── Icon.jsx
│   ├── data/
│   │   └── products.js        # Product catalog, collections, looks and media
│   ├── hooks/
│   │   └── useHashRoute.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ShopPage.jsx
│   │   ├── ProductPage.jsx
│   │   ├── WishlistPage.jsx
│   │   ├── CartPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── ConfirmationPage.jsx
│   │   ├── EditPage.jsx
│   │   └── InfoPage.jsx
│   ├── store/
│   │   └── StoreProvider.jsx  # Context, actions, persistence
│   ├── styles/
│   │   ├── legacy.css         # Extracted V18 styles
│   │   └── app.css            # React-specific styles and responsive corrections
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Local development

Requires Node.js compatible with Vite 7 (Node 20.19+ or 22.12+).

```bash
cd react
npm install
npm run dev
npm run build
npm run preview
npm test
npm run test:e2e
```

## Existing user data

The React store reads and writes the legacy localStorage keys `gov11bag` and `gov11wish`. Cart items retain the original shape `{ i: productIndex, s: size, qty: quantity }`.

## Preserved core features

- GOV branding, original product imagery and lookbook imagery
- Home and interactive look selection
- Product catalog, categories, searching, price sorting
- Size selection and product details
- Wishlist, cart, quantity changes and persistence
- New arrivals and offers
- Demo checkout and confirmation without backend requests

## Remaining parity review

- Compare V18 and React visually at common desktop and mobile sizes, including section dimensions, typography, background treatments, transitions and imagery cropping.
- Test mobile navigation, filtering, all three looks, cart, wishlist, reload persistence, checkout form, reduced motion, keyboard support and accessibility.
- Reconcile original editorial sections and special offer/pricing behavior against V18.
- Check asset sizes and optimize image loading without changing visual appearance.
- Remove unused legacy selectors after parity is demonstrated.

## Deployment policy

The original root `index.html` and `GOV-V18.html` are unchanged. The React app lives only in `react/` on the feature branch. The GitHub Actions workflow runs unit and browser tests, builds the app, and stages the build into root index.html/assets when running on the migration branch. GitHub Pages publishes the root files on main.

## Design constraint

Do not redesign GOV during migration. Any visual or behavioral change should be reviewed against the V18 reference.
