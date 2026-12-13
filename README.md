# Sip & Snug — Frontend Showcase

An interactive, frontend-only coffee shop experience: a customer storefront and a full admin
dashboard sharing one live data layer in the browser. Built with React 19, React Router 7, and
Vite 8, with no backend, database, or external services.

![Sip & Snug storefront home page](assets/screenshots/01-home-hero.png)

## What this is

This repository is a standalone showcase extracted from the **Sip & Snug** coffee shop project.
The original application is a Laravel + MySQL system; this showcase preserves its storefront
design, photography, and product catalogue while replacing the backend with a self-contained
`localStorage` data store. It is a portfolio demonstration of frontend architecture, state
management, responsive UI, and admin tooling — not production commerce software.

Everything runs client-side. Refreshing the page keeps your changes; clearing site data (or using
the in-app reset) restores the seeded catalogue and orders.

## Highlights

- **Complete ordering flow** — browse, search, filter, customize with add-ons, cart, checkout,
  and order confirmation.
- **43 seeded products** across 6 categories and 12 subcategories, with variants, stock, ratings,
  discounts, and imagery.
- **Customer accounts** — demo-only sign-in, favourites, profile, and order history.
- **Admin dashboard** — revenue/stock overview plus CRUD-style management for products,
  categories, subcategories, add-ons, orders, inventory, locations, delivery zones, and customers.
- **Shared state** — a storefront purchase immediately appears in admin orders and inventory;
  admin edits immediately affect the storefront.
- **Responsive and accessible** — mobile layouts, keyboard-operable dialogs, focus trapping in
  the product modal, labelled controls, and live-region feedback.

## Screenshots

| Storefront | Menu |
| --- | --- |
| ![Home page](assets/screenshots/01-home-hero.png) | ![Menu catalogue](assets/screenshots/02-menu-catalogue.png) |

| Product customization | Cart |
| --- | --- |
| ![Product modal](assets/screenshots/03-product-modal.png) | ![Cart](assets/screenshots/04-cart.png) |

| Checkout | Admin overview |
| --- | --- |
| ![Checkout](assets/screenshots/05-checkout.png) | ![Admin dashboard](assets/screenshots/06-admin-overview.png) |

| Admin products | Mobile storefront |
| --- | --- |
| ![Admin products](assets/screenshots/07-admin-products.png) | ![Mobile home](assets/screenshots/08-mobile-home.png) |

![Mobile admin dashboard](assets/screenshots/09-mobile-admin.png)

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Routing | React Router 7 (`BrowserRouter`) |
| Build | Vite 8 with `@vitejs/plugin-react` |
| Styling | Reused Sip & Snug CSS (Bootstrap 5 base + custom styles) |
| State | React Context + `useState`, persisted to `localStorage` |
| Icons / fonts | Font Awesome, Playfair Display, Poppins, Dancing Script |

No TypeScript, test runner, or lint configuration is included; the source demo did not have them,
and the showcase preserves that scope. `npm run build` is the verification gate.

## Run locally

Requires **Node.js 22.x** and npm.

```bash
npm ci
npm run dev
```

Open <http://localhost:5173>.

### Production build

```bash
npm run build     # outputs dist/
npm run preview   # serves the build at http://localhost:4173
```

`vercel.json` is included for optional static hosting, but this repository is not deployed as
part of the showcase. The build is a static SPA and needs a rewrite of unknown paths to
`index.html` on any host.

## Demo routes

| Route | Purpose |
| --- | --- |
| `/` | Storefront home page |
| `/menu` | Searchable, filterable product catalogue |
| `/cart` | Local cart with quantity and add-on editing |
| `/checkout` | Simulated checkout and order placement |
| `/confirmation/:orderId` | Order confirmation |
| `/login`, `/register` | Demo-only local accounts |
| `/account`, `/account/orders` | Profile, favourites, and order history |
| `/admin` | Admin overview — no credentials required |
| `/admin/products` | Product editing, imagery, and stock |
| `/admin/categories`, `/admin/subcategories` | Menu structure |
| `/admin/addons` | Add-on pricing and scope |
| `/admin/orders` | Status flow and invoice preview |
| `/admin/inventory` | Stock adjustments |
| `/admin/locations`, `/admin/delivery-zones` | Store and delivery settings |
| `/admin/customers` | Demo customer profiles |

## How the data layer works

- Seed data lives in `src/data/seed.js` and is copied to `localStorage["sipnsnug.demo.v1"]` on
  first visit.
- `src/store/DemoStore.jsx` exposes one context API for both the storefront and admin routes.
  Derived values (cart totals, applicable add-ons, customer orders) are computed from the same
  state, so there is no synchronization layer to drift.
- Saved snapshots are versioned (`DATA_VERSION`) and normalized defensively so an older or
  malformed snapshot cannot break the UI.
- Reset from **Admin → sidebar reset icon** or **Account → Reset demo data**.

## Project structure

```text
.
├── assets/screenshots/     # Captured UI screenshots used in this README
├── docs/                   # Architecture, structure, decisions, and demo boundaries
├── public/                 # Static CSS, fonts, and 64 image assets
├── src/
│   ├── components/         # Shared storefront components and product modal
│   ├── data/               # Versioned seed catalogue and demo orders
│   ├── lib/                # Formatting helpers
│   ├── pages/              # Storefront pages
│   ├── pages/admin/        # Admin layout and management screens
│   ├── store/              # Context store, actions, and localStorage persistence
│   └── styles/             # Storefront and admin styles
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

See [docs/architecture.md](docs/architecture.md) for the runtime model,
[docs/project-structure.md](docs/project-structure.md) for a file-by-file guide,
[docs/technical-decisions.md](docs/technical-decisions.md) for trade-offs, and
[docs/demo-boundaries.md](docs/demo-boundaries.md) for what is intentionally not real.

## Demo boundaries

This is a frontend demonstration, not a secured application:

- There is no server, API, database, payment processor, or email delivery.
- `/admin` is intentionally open; nothing in this repository is access-controlled.
- Sign-in accepts any valid-looking email and any password of 4+ characters. Passwords are not
  checked or stored.
- Prices, products, customers, reviews, locations, and orders are fictional sample data.
- All state is per-browser. It is not shared between devices and can be cleared by the user.
- Product photography and brand assets come from the original Sip & Snug project and remain
  attributed to it.

Do not reuse this codebase as-is for real commerce without adding a backend, authentication,
authorization, server-side validation, payment handling, and operational safeguards.

## Provenance

Extracted unchanged in UI and behaviour from the standalone `demo/` folder of the original
Sip & Snug Laravel project. This repository has its own Git history and contains only the
frontend demo, its assets, and documentation — no Laravel application, environment files, or
production data.
