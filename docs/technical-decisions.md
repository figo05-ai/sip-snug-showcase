# Technical Decisions

This record explains why the showcase is built the way it is, including deliberate trade-offs.
The guiding constraint was preservation: keep the original demo's UI, assets, interaction model,
and technology choices, and change only what publishing as an independent repository required.

## 1. Extract the demo unchanged rather than rebuild it

**Decision:** Copy the standalone Vite/React demo, its styles, and its image assets as-is. Do not
redesign components, rename routes, or restyle screens.

**Why:** The goal is a truthful showcase of existing work. A rebuild would blur provenance and
risk visual regressions. The only intentional edits are repository metadata (`package.json` and
lockfile name/description), new documentation, screenshots, and Git history.

**Trade-off:** Inherited quirks and unused CSS remain. That is preferable to silently changing
the artifact being showcased.

## 2. Keep React 19 + Vite 8 + React Router 7

**Decision:** Retain the demo's existing framework versions instead of upgrading or migrating.

**Why:** The demo builds and runs on its locked dependency set with Node 22. Upgrading would add
risk without improving the showcase. `npm ci` uses the committed lockfile for reproducibility.

**Trade-off:** The showcase inherits the demo's version lifecycle. Future upgrades should be
tested as a separate change.

## 3. One Context store instead of a state library

**Decision:** Use a single `DemoProvider` with `useState`, `useMemo`, and derived values rather
than Redux, Zustand, or a query cache.

**Why:** All screens share one small, synchronous dataset. Context keeps the data flow explicit
and dependency-free, and derived cart/order values cannot drift because they are recomputed from
the same state.

**Trade-off:** The provider re-renders consumers on any state change. With 43 products and a
handful of orders this is negligible. At a much larger scale, selector-based state or splitting
catalogue and UI state would be appropriate.

## 4. Persist one versioned snapshot in localStorage

**Decision:** Serialize the entire demo state under `sipnsnug.demo.v1`, normalize it on read, and
synchronize tabs through the `storage` event.

**Why:** A frontend-only demo needs persistence without infrastructure. A single snapshot is easy
to reset and easy to reason about. Versioning prevents incompatible snapshots from breaking the
UI after seed changes, and field-level normalization tolerates partial data.

**Trade-off:** Writes are whole-snapshot and synchronous, and storage is limited to one browser.
IndexedDB or a backend would be needed for large media, multi-device state, or concurrent users.
The reset action intentionally discards all local changes.

## 5. BrowserRouter with host-side SPA fallback

**Decision:** Use `BrowserRouter` and document the requirement to rewrite unknown paths to
`index.html`; include `vercel.json` for optional static hosting.

**Why:** Clean URLs match the original demo and are preferable for a portfolio piece. The
configuration makes the hosting requirement explicit rather than relying on server defaults.

**Trade-off:** Opening `dist/index.html` directly from the filesystem will not work for deep
links. A static host or `npm run preview` is required. The app also assumes it is served from the
domain root because public asset URLs are absolute.

## 6. Keep JavaScript, not TypeScript

**Decision:** Do not convert the source to TypeScript.

**Why:** The demo is JavaScript, and a conversion would be a large, behaviour-risking change that
is outside the extraction scope. Types would improve maintainability, but adding them while
publishing a preserved artifact would undermine the "unchanged demo" goal.

**Trade-off:** No compile-time guarantees for the seed schema or action payloads. The store's
normalization and runtime guards partially compensate.

## 7. Do not add a test or lint framework

**Decision:** Ship with the demo's existing scripts (`dev`, `build`, `preview`, `check`) and use
`npm run build` plus manual browser verification as the release gate.

**Why:** The source demo has no tests or lint configuration. Adding a test stack would expand the
repository's scope and could imply coverage that does not exist. The build catches import,
syntax, and bundling failures.

**Trade-off:** There is no automated regression coverage for cart math, order transitions, or
admin CRUD. This is a real gap for any future development. If the project grows, the first
additions should be Vitest/Testing Library tests for `DemoStore` actions and Playwright smoke
tests for the ordering and admin flows.

## 8. Keep a single bundle

**Decision:** Do not add route-level `React.lazy` code splitting.

**Why:** The production JavaScript is roughly 432 kB (about 118 kB gzipped), and the app is a
single cohesive demo. Splitting the admin routes would add loading states and complexity for a
modest gain.

**Trade-off:** Admin code is downloaded even for storefront visitors. If the catalogue or admin
surface grows substantially, lazy-loading the admin route tree is the obvious next step.

## 9. Treat admin access and sign-in as demonstrations

**Decision:** Leave `/admin` open and accept any valid-looking email with a 4+ character
password. Clearly label both as demo-only.

**Why:** The showcase is about UI and client-side state, not security. Real authentication in a
frontend-only app would be security theatre: credentials and authorization cannot be enforced in
the browser.

**Trade-off:** Nothing here is safe for production. See
[demo-boundaries.md](demo-boundaries.md) for the full list of missing controls.

## 10. Reuse original public assets and absolute URLs

**Decision:** Copy the 75 images, Font Awesome fonts, Bootstrap base, and original site CSS into
`public/`, keeping the demo's absolute `/img/...` and `/css/...` references.

**Why:** Preserving asset paths avoids touching component code and keeps the visual identity
intact. Vite serves `public/` at the site root in development and copies it into `dist/`.

**Trade-off:** The app must be hosted at a domain root (or behind an equivalent proxy). Changing
the base path would require updating asset references or configuring Vite's `base`.

## 11. Keep optional deployment configuration, but do not deploy

**Decision:** Retain `vercel.json` with the SPA rewrite and cache headers, but do not create a
Vercel project or publish a live URL.

**Why:** The file is part of the demo's portability story and documents the required rewrite.
Publishing was explicitly out of scope for this task.

**Trade-off:** The configuration is inert until someone connects a host. The README states that
the showcase is not deployed so no broken "live demo" claim is made.

## 12. Rename package metadata only

**Decision:** Change `package.json` and the lockfile's package name to `sip-snug-showcase` and
update the description. Do not alter application code, routes, or visible branding.

**Why:** The repository name should match its published identity while the product remains
Sip & Snug. Metadata changes do not affect runtime behaviour.

**Trade-off:** None meaningful. Internal storage keys and UI copy intentionally remain
`sipnsnug`/`Sip & Snug` to preserve saved-state compatibility and the original identity.
