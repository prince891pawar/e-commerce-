# Project Status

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

- `npm run build`: pending final Phase 3 verification.
- `npm run lint`: not configured in `package.json`.
- No live Supabase credentials or configured test project are available. SQL execution, owner login/logout, anonymous and non-admin RLS tests, product writes, archive/restore, and storage upload checks are pending and have not been claimed successful.
- Browser automation is unavailable, so visual and interactive browser checks are pending.
- Supabase Free limits and inactivity behavior are documented in `docs/SUPABASE_SETUP.md`; verify current quotas before use.

## Roadmap

1. Phase 1: Project Setup and Premium Homepage — complete
2. Phase 2: Collection and Product Details — complete
3. Phase 3: Supabase Database and Admin Panel — implementation added; live setup/checks pending
4. Phase 4: WhatsApp Booking and Payment Records — not started
5. Phase 5: Testing and Free Deployment
