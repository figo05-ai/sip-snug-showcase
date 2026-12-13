# Demo Boundaries

Sip & Snug Showcase is an interactive frontend demonstration. It is intentionally incomplete as
software and must not be presented or used as a production commerce system. This document states
the boundaries plainly so reviewers and future maintainers know what is real and what is simulated.

## Not implemented

### Backend and data

- No API, server, database, or server-side rendering.
- No shared persistence: state lives only in the current browser's `localStorage`.
- No file uploads: admin image fields accept URLs/paths, not uploaded files.
- No background jobs, queues, webhooks, or email/SMS delivery.
- No audit log, soft deletes, concurrency control, or multi-user conflict handling.
- No data export, import, or migration tooling beyond the local version check.

### Identity and access

- `/admin` has no authentication or authorization. Anyone who can open the page can edit data.
- Customer sign-in is a demo stub. Any valid-looking email and any password of 4+ characters is
  accepted; the password is never checked, hashed, or stored.
- Sessions are a name/email object in local state, not a token, cookie, or server session.
- There is no password reset, email verification, MFA, role model, or account deletion.
- Favourites and order history are scoped to the demo email in this browser only.

### Commerce

- No payment gateway, card processing, wallet, refunds, or fraud checks.
- Checkout is simulated; "payment" is a labelled choice, not a transaction.
- Prices, taxes, delivery fees, minimums, stock, ratings, reviews, and orders are fictional.
- Stock checks exist only in client state and can be bypassed by editing storage or the source.
- Order statuses are manually changed in admin; nothing notifies a customer.
- No invoices are emailed or legally valid; the invoice preview is presentational.

### Operations

- No analytics, error monitoring, logging pipeline, or uptime checks.
- No rate limiting, abuse protection, CAPTCHA, or bot defence.
- No privacy policy, terms, cookie consent, or data-processing controls.
- No CI pipeline, automated tests, linting, or type checking.
- No deployment is configured or claimed; `vercel.json` is optional hosting configuration.

## Trust boundaries and security posture

The only trust boundary is the browser. Every value can be modified by the user through developer
tools, and every access rule can be bypassed. Therefore:

- Do not enter real personal data, credentials, or payment details anywhere in the demo.
- Do not treat stored demo customers or orders as private; they are visible in local storage.
- Do not reuse the authentication or admin screens as a security pattern.
- If this UI were connected to a real backend, all validation, pricing, stock, authorization, and
  payment decisions would have to be re-implemented and enforced server-side.

No security review of this repository should conclude that it is production-ready; it is not
intended to be.

## Data and browser behaviour

- Seed data is copied to `localStorage["sipnsnug.demo.v1"]` on first visit.
- Changes persist across refreshes in the same browser profile.
- Clearing site data, using private windows, or pressing the in-app reset restores the seed state.
- A version change in `src/data/seed.js` deliberately invalidates older snapshots.
- Other tabs of the same origin are synchronized through the `storage` event; other browsers and
  devices are not.
- Storage can be unavailable or full; the app then continues in memory for the current page.

## Assets and identity

The Sip & Snug name, logo, copy, photography, and visual identity belong to the original project.
They are included to preserve the showcased design. This repository grants no license to reuse
them for another product. All customer names, emails, phone numbers, reviews, and orders are
fictional samples.

## Scope of the showcase

In scope:

- Demonstrating the storefront and admin interfaces.
- Demonstrating client-side state, cart/checkout logic, and shared storefront/admin data.
- Documenting architecture, structure, decisions, and boundaries.
- Providing reproducible local build and preview instructions.

Out of scope:

- Production deployment, payments, real accounts, real inventory, or real customers.
- Backend implementation, database design, or API contracts.
- Visual redesign, rebranding, or framework migration.
- Automated test coverage or performance hardening beyond the original demo.

## Safe use

Run it locally, click through it, review the code, and treat every screen as a UI prototype with
sample data. If you build on it, start by adding a server-side source of truth, real
authentication and authorization, server-enforced validation and pricing, and automated tests for
the flows this demo only simulates.
