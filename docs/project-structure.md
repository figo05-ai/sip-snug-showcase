# Project Structure

```text
sip-snug-showcase/
├── .gitignore
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
├── assets/
│   └── screenshots/                 # Nine real UI captures used in the README
├── docs/
│   ├── architecture.md
│   ├── demo-boundaries.md
│   ├── project-structure.md
│   └── technical-decisions.md
├── public/
│   ├── css/                         # Bootstrap, Font Awesome, original site stylesheet
│   ├── favicon.svg
│   ├── img/
│   │   ├── categories/              # 6 category images
│   │   ├── photos/                  # 15 hero, about, gallery, barista, review images
│   │   └── products/                # 43 product images
│   └── webfonts/                    # 7 Font Awesome font files
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    ├── data/
    ├── lib/
    ├── pages/
    │   └── admin/
    ├── store/
    └── styles/
```

## Root files

| File | Purpose |
| --- | --- |
| `index.html` | HTML shell, metadata, font and stylesheet links, React mount point |
| `package.json` | Package identity, Node engine, dependencies, and scripts |
| `package-lock.json` | Reproducible npm dependency lockfile |
| `vite.config.js` | React plugin, `public/` asset root, `dist/` output, dev/preview ports |
| `vercel.json` | Optional static-host configuration with SPA rewrite and cache headers |
| `.gitignore` | Excludes `node_modules`, `dist`, OS files, and local overrides |
| `README.md` | Showcase overview, screenshots, setup, routes, and boundaries |

## `src/` entry points

| File | Purpose |
| --- | --- |
| `main.jsx` | Creates the React root and composes `BrowserRouter` → `DemoProvider` → `App`; imports both stylesheets |
| `App.jsx` | Declares all storefront and admin routes and the storefront/admin layout split |

## `src/components/`

| File | Purpose |
| --- | --- |
| `SiteChrome.jsx` | Storefront shell: top bar, navigation, search, cart count, mobile menu, footer, floating cart |
| `ProductCard.jsx` | Catalogue card with quick add, favourite toggle, stock/featured badges |
| `ProductModal.jsx` | Product detail dialog: quantity, variants, add-ons, accessibility focus trap |
| `InvoicePreview.jsx` | Printable-style invoice used by admin order details |

## `src/data/`

| File | Purpose |
| --- | --- |
| `seed.js` | Versioned fictional dataset: 43 products, 6 categories, 12 subcategories, 8 add-ons, 3 delivery zones, 2 locations, 4 customers, 6 orders, reviews, baristas, and `seedState()` |

## `src/lib/`

| File | Purpose |
| --- | --- |
| `format.js` | Currency (`EGP`) and text-shortening helpers |

## `src/store/`

| File | Purpose |
| --- | --- |
| `DemoStore.jsx` | Context provider, localStorage read/write and cross-tab sync, derived cart totals, all storefront and admin actions, toast state, `useDemo()` hook |

## `src/pages/` — storefront

| File | Route | Purpose |
| --- | --- | --- |
| `HomePage.jsx` | `/` | Hero, categories, featured menu, story, baristas, reviews, visit, contact |
| `MenuPage.jsx` | `/menu` | Catalogue with URL-backed category, search, sort, and stock filters |
| `CartPage.jsx` | `/cart` | Cart lines, quantity changing, add-on editing, removal, totals |
| `CheckoutPage.jsx` | `/checkout` | Contact, delivery/pickup, zone, payment choice, validation, order placement |
| `ConfirmationPage.jsx` | `/confirmation/:orderId` | Order summary and next steps |
| `LoginPage.jsx`, `RegisterPage.jsx` | `/login`, `/register` | Demo account entry with sample customers |
| `AccountPage.jsx` | `/account` | Profile, favourites, demo reset |
| `AccountOrdersPage.jsx` | `/account/orders` | Order history for the demo session |
| `NotFoundPage.jsx` | fallback | Friendly 404 with return links |

## `src/pages/admin/`

| File | Route | Purpose |
| --- | --- | --- |
| `AdminLayout.jsx` | admin shell | Sidebar navigation, mobile drawer, counts, reset, page titles |
| `AdminOverview.jsx` | `/admin` | Revenue, active orders, product count, low stock, best sellers, ratings |
| `AdminProducts.jsx` | `/admin/products` | Product create/edit/delete, pricing, stock, imagery, flags |
| `AdminCategories.jsx` | `/admin/categories` | Category management |
| `AdminSubcategories.jsx` | `/admin/subcategories` | Subcategory management and category assignment |
| `AdminAddOns.jsx` | `/admin/addons` | Add-on pricing and global/category/product scope |
| `AdminOrders.jsx` | `/admin/orders` | Status workflow, order details, invoice preview |
| `AdminInventory.jsx` | `/admin/inventory` | Stock adjustments and low-stock view |
| `AdminLocations.jsx` | `/admin/locations` | Store location management |
| `AdminDeliveryZones.jsx` | `/admin/delivery-zones` | Fees, minimum orders, delivery estimates |
| `AdminCustomers.jsx` | `/admin/customers` | Fictional customer records and order context |
| `ui.jsx` | shared | Admin modal, form field, empty-state, and title helpers |

## `src/styles/`

| File | Purpose |
| --- | --- |
| `app.css` | Storefront tokens, layout, components, animations, responsive rules |
| `admin.css` | Dashboard shell, sidebar, tables, forms, admin dialogs |

## `public/`

| Path | Contents |
| --- | --- |
| `public/css/` | `bootstrap.min.css`, `all.min.css`, `style.css` |
| `public/img/categories/` | 6 category images |
| `public/img/products/` | 43 product images |
| `public/img/photos/` | 15 hero, about, gallery, barista, and review images |
| `public/webfonts/` | Font Awesome font files used by `all.min.css` |
| `public/favicon.svg` | Site icon |

## `assets/` and `docs/`

`assets/screenshots/` contains only screenshots generated from the built application. `docs/`
contains the architecture, structure, decision record, and demo-boundary documentation linked
from the README. Neither directory is loaded by the application at runtime.
