# Architecture

## Scope

Sip & Snug Showcase is a static single-page application. The browser owns all behaviour and all
data; there is no application server, API client, or persistence service. The production artifact
is a small set of static files (`dist/`) that can be hosted anywhere capable of serving an SPA
fallback.

```text
Browser
  React 19 + React Router 7
    ├── Storefront routes (SiteChrome)
    ├── Admin routes (AdminLayout)
    └── DemoProvider (single shared state)
          └── localStorage["sipnsnug.demo.v1"]
Static host
  index.html + hashed JS/CSS + /img + /css + /webfonts
```

## Bootstrap and rendering

`index.html` loads the original stylesheets and web fonts, then mounts `src/main.jsx`.

`main.jsx` composes the application once:

```text
React.StrictMode
  BrowserRouter
    DemoProvider
      App
```

`App.jsx` defines the route table. Storefront routes are wrapped in `SiteChrome`, which provides
the announcement bar, navigation, cart drawer/count, search entry point, footer, and the floating
cart button. Admin routes share `AdminLayout`, which provides the sidebar, mobile drawer, page
titles, and the reset action. A `ScrollToTop` effect resets scroll on pathname changes.

The app uses client-side routing only. Any host must rewrite unknown paths to `index.html`;
`vercel.json` contains that rewrite for optional static deployment.

## State architecture

A single provider, `src/store/DemoStore.jsx`, is the source of truth for both interfaces.

State shape (persisted):

| Key | Contents |
| --- | --- |
| `version` | Data version used to invalidate incompatible snapshots |
| `products`, `categories`, `subcategories` | Catalogue structure and inventory |
| `addOns` | Global, category-, and product-scoped extras |
| `deliveryZones`, `locations` | Fulfilment settings |
| `customers` | Fictional customer records |
| `orders` | Seeded and newly placed demo orders |
| `cart`, `favorites` | Current browser session selections |
| `session` | Demo customer identity (name/email only) |
| `messages`, `reservations` | Contact/reservation demos |

The provider exposes state plus derived values and actions through context:

- **Derived values** — `cartLines`, `cartCount`, `subtotal`, `userOrders`, and lookup helpers are
  computed on each render from the same state. There is no duplicate cart or order cache.
- **Cart actions** — add, update quantity/add-ons/variant, remove, clear. Adding to cart clamps
  quantity to remaining stock and merges identical product/add-on/variant lines.
- **Checkout** — validates stock and delivery minimums, computes delivery fee, creates an order,
  decrements product stock, and empties the cart atomically in one state update.
- **Admin actions** — product/category/subcategory/add-on/zone/location create-update-delete,
  stock adjustment, and order status changes. Cancelling an order restocks its items; moving an
  order out of `cancelled` deducts them again.
- **Account actions** — demo login/logout and favourites scoped to the demo session.
- **Feedback** — `notify()` drives a transient accessible toast (`role="status"` or `role="alert"`).

Because storefront and admin consume the same provider, a checkout immediately changes admin
revenue, order counts, and inventory, and an admin product edit immediately changes the storefront
catalogue. This shared-state design is the core demonstration of the showcase.

## Persistence lifecycle

1. On first render, `readStorage()` reads `localStorage["sipnsnug.demo.v1"]`.
2. Missing, unparsable, or version-mismatched data falls back to `seedState()`.
3. Older-but-compatible snapshots are normalized field by field, so a partial snapshot cannot
   crash a screen.
4. Every state change writes the full snapshot back to `localStorage`.
5. A `storage` event listener synchronizes other tabs of the same origin.
6. `resetDemo()` removes the key and restores the seed state.
7. If storage is unavailable (for example, private-mode restrictions), the demo continues with
   in-memory state for the current page.

There is no migration system beyond the version check. Bumping `DATA_VERSION` intentionally
discards older saved snapshots.

## Routing model

| Area | Routes | Layout |
| --- | --- | --- |
| Storefront | `/`, `/menu`, `/cart`, `/checkout`, `/confirmation/:orderId`, `/login`, `/register`, `/account`, `/account/orders` | `SiteChrome` |
| Admin | `/admin` and nine child routes | `AdminLayout` with nested `Outlet` |
| Fallback | Any unmatched path | Storefront `NotFoundPage` |

Unknown admin child routes redirect to `/admin`. Menu filters and search are encoded in query
parameters (`category`, `q`, `sort`, `stock`), which makes filtered views linkable and shareable.

## Component layers

```text
App (routing)
├── SiteChrome (storefront shell)
│   └── pages/* (home, menu, cart, checkout, confirmation, auth, account)
│       └── components/ProductCard, ProductModal, InvoicePreview
├── AdminLayout (admin shell)
│   └── pages/admin/* (one screen per management domain)
│       └── pages/admin/ui.jsx (modal, fields, empty states, shared helpers)
└── DemoProvider + DemoStore (state, actions, persistence, toast)
```

Storefront and admin share only the store, formatting helpers, and global styles. Admin screens
do not import storefront page components, which keeps the two surfaces independently evolvable.

## Styling and assets

- `src/styles/app.css` contains the storefront design system: tokens, layout, cards, modal, cart,
  checkout, account, and responsive rules.
- `src/styles/admin.css` contains the dashboard shell, tables, forms, and admin modal styles.
- `src/styles` is imported once from `main.jsx`, so both route trees share the same CSS payload.
- `public/css` holds Bootstrap and Font Awesome base styles plus the original site stylesheet.
- `public/img` holds 64 WebP photographs and category/product images.
- `public/webfonts` holds the Font Awesome font files.
- Public asset URLs are absolute (`/img/...`), matching Vite's `publicDir` behaviour and requiring
  the app to be hosted at the domain root (or proxied accordingly).

## Accessibility and interaction

- Product and admin dialogs use `role="dialog"`, `aria-modal`, labelled headings, Escape-to-close,
  body scroll locking, and initial focus placement. The product modal additionally traps Tab
  focus.
- Form controls have associated labels; validation messages are rendered next to fields and
  exposed with `aria-invalid` where applicable.
- Toasts use live-region roles; icon-only controls have `aria-label`; favourites expose
  `aria-pressed`.
- Cart and checkout use semantic forms and buttons, not clickable `div` elements.
- The CSS retains the original design's responsive breakpoints. There is no explicit
  `prefers-reduced-motion` block in the inherited styles, which is a known gap if the motion is
  extended.

## Build characteristics

- Vite outputs one JS bundle and one CSS bundle. The application is small enough that route-level
  code splitting was not introduced; the trade-off is documented in
  [technical-decisions.md](technical-decisions.md).
- Build target is `es2020`; source maps are disabled.
- `npm run build` is the only automated gate. There is no lint, type-check, or test suite in the
  source demo, and the showcase does not add tooling that would change its scope.
- Verified locally with Node 22.22.1: `npm ci` and `npm run build` succeed, and the built app was
  exercised at desktop and mobile widths through headless Brave while capturing the screenshots
  in `assets/screenshots/`.
