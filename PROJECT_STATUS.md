# Project Status

## Phase 4.5: Brand redesign and premium UI improvement — implementation added

- Renamed the customer-facing identity to Neha Lehenga Collection with the Hindi name नेहा लहंगा कलेक्शन, tagline, titles, WhatsApp greetings, and documentation.
- Added original lightweight SVG horizontal, compact, and favicon marks.
- Reworked the homepage hero, occasion cards, signature collection, rental steps, about section, footer, collection filters, product cards, and mobile navigation using existing active product images where available.
- The Signature Collection uses only active featured products from the existing repository, sorts by product name, and shows up to eight. Admin forms now label and explain the existing `is_featured` field.
- No authorized local shop photography was present. Existing Supabase images are used dynamically; illustrated fallback art is labeled as replaceable placeholder artwork.
- No database schema, booking/payment functionality, Supabase credentials, auth flow, or product records were changed for the brand redesign.
- `npm run build` passed; no lint script is configured. The WhatsApp message/encoding check passed. Browser/mobile visual checks and live Supabase/auth behavior were not available in this environment. No deployment or paid service.
- If the Phase 4 migration has not yet created `public_products`, the public catalog falls back to the existing active `products` query; the dynamic picked-up availability indicator becomes available after the migration is applied.

## Phase 1: Project Setup and Premium Homepage — complete

- JavaScript React/Vite, Tailwind CSS, React Router, Lucide, optional Supabase client.
- The Vite automatic JSX runtime fix remains configured as `esbuild.jsx: 'automatic'`.
- Responsive bilingual homepage and persistent language choice remain in place.

## Phase 2: Collection and Product Details — complete

- Twelve labeled local demo products, filters, search, sorting, detail gallery, related products, and query-initialized category routes.
- Demo images, prices, and availability remain clearly marked and are now shown only in explicit development demo mode when Supabase is not configured.

## Phase 3: Supabase Database and Admin Panel — implementation added; live setup pending

- Added `supabase/schema.sql` for products, admin allowlist, validation, update timestamps, RLS, soft archive, and the public-read/admin-write product image bucket.
- Added Supabase email/password sign-in, session-aware admin routes, allowlist authorization checks, dashboard summaries, product list/search/category filtering, create/edit/archive/restore, and photo previews/uploads.
- Public homepage, collection, detail, featured, and related products now load from Supabase when configured. Failed live requests show errors and do not fall back to demo items.
- Development demo products require `VITE_DEMO_MODE=true` and are never enabled by that flag in production builds.
- Added English/Hindi common admin strings.

## Security design

- Browser client accepts a Supabase publishable key or legacy anon key. No service-role key or database password is used in frontend configuration.
- `admin_users` has a self-read policy only and no client write policies. A trusted project owner must insert the owner UUID using the Supabase SQL Editor.
- Product writes and storage upload/update/delete policies call the database `public.is_admin()` allowlist check. Product archive is an admin update to `is_active`; product delete is not granted.
- Product image bucket permits public reads and admin-only writes, with JPEG/PNG/WebP and 2 MB object limit. UI and product row constrain each product to five image paths.
- New photos upload before a product record is inserted/updated. Failed uploads are cleaned up where possible; old referenced images are not deleted by the UI.

## Checks and pending items

- `npm run build`: passed with Vite 6.4.6 after Phase 3 changes.
- `npm run lint`: not configured in `package.json`.
- Direct Node checks still pass for demo product records, filters and sorting, invalid slugs, and WhatsApp message/encoding behavior.
- `git diff --check` returned without whitespace errors; all application files are untracked in this initially empty repository, so Git does not include them in the normal diff check.
- No live Supabase credentials or configured test project are available. SQL execution, owner login/logout, anonymous and non-admin RLS tests, product writes, archive/restore, and storage upload checks are pending and have not been claimed successful.
- Browser automation is unavailable, so visual and interactive browser checks are pending.
- Supabase Free limits and inactivity behavior are documented in `docs/SUPABASE_SETUP.md`; verify current quotas before use.

## Phase 4: WhatsApp booking and rental management — implementation added; live setup pending

- Added `supabase/phase4_bookings.sql` with private bookings and payments, inclusive overlap exclusion, positive payment constraints, admin-only RLS reads, and guarded transactional RPCs for creating bookings, status changes, and payments.
- Added `/admin/bookings`, `/admin/bookings/new`, and `/admin/bookings/:id`, with search, status/date filters, customer and lehenga details, pickup/return actions, cancellation confirmation, payment history, and balance calculation.
- Added optional pickup/return dates to product WhatsApp enquiries. The message is URL-encoded and remains disabled until the existing `VITE_WHATSAPP_NUMBER` is configured. Enquiries never create bookings.
- Added dashboard summaries and recent bookings, plus admin navigation links.
- Existing product `is_available` remains the owner's manual catalog setting. Public catalog availability combines it with a boolean-only database check for picked-up rentals; customer/payment data is not exposed. Future confirmed reservations do not mark an item currently rented, and manual unavailability is not overwritten.
- The migration was not applied to a live Supabase project. Migration application, RLS, concurrent booking conflict, payment, admin login, and browser workflows remain unverified against a live project. `npm run build` passed after allowing Vite to start its local esbuild child process.
- No lint script is configured. No additional test records were created. No deployment or paid service was used.

## Roadmap

1. Phase 1: Project Setup and Premium Homepage — complete
2. Phase 2: Collection and Product Details — complete
3. Phase 3: Supabase Database and Admin Panel — implementation added; live setup/checks pending
4. Phase 4: WhatsApp Booking and Payment Records — implementation added; live setup pending
5. Phase 5: Testing and Free Deployment
