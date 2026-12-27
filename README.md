# Neha Lehenga Collection

A premium bilingual lehenga rental boutique website for Neha Lehenga Collection in Navegaon. The public catalog can use Supabase or an explicitly enabled local demo mode. Admin access uses Supabase email/password authentication and a database allowlist.

Brand tagline: **Wear Royalty. Rent Elegance.** Original SVG brand marks and favicon are in `public/`. The homepage uses active catalog product photos where available and labeled local illustration placeholders when no shop photo is available.

## Start locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env`. `VITE_SUPABASE_URL` and either `VITE_SUPABASE_PUBLISHABLE_KEY` or the legacy `VITE_SUPABASE_ANON_KEY` configure the browser client. These are public client keys; never put a service-role key or database password in the frontend. `VITE_DEMO_MODE=true` enables clearly labeled sample products only in Vite development and only when Supabase is not configured. A live database error is shown instead of falling back to demo inventory.

`VITE_WHATSAPP_NUMBER` accepts country code plus digits. `VITE_SHOP_ADDRESS` and `VITE_OPENING_HOURS` are optional. The app does not invent missing details. The local `.env` is ignored by Git.

## Phase 3 setup

Read [`docs/SUPABASE_SETUP.md`](docs/SUPABASE_SETUP.md) before creating the project. It covers the schema, owner authorization, storage, backups, free-plan limitations, and manual checks. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor. Create the owner in Supabase Auth and add the owner UUID to `public.admin_users` in the SQL Editor. The website has no public registration or role-management UI.

Routes:

- `/admin/login`
- `/admin/dashboard`
- `/admin/products`
- `/admin/products/new`
- `/admin/products/:id/edit`
- `/admin/bookings`
- `/admin/bookings/new`
- `/admin/bookings/:id`

## Phase 4 bookings

Apply [`supabase/phase4_bookings.sql`](supabase/phase4_bookings.sql) after the Phase 3 schema. Bookings are confirmed by the shop owner; WhatsApp messages are enquiries only. Admins can manage dates, statuses, customer details, and manually verified Cash/UPI payments. See [`docs/BOOKING_GUIDE.md`](docs/BOOKING_GUIDE.md) and [`docs/SUPABASE_SETUP.md`](docs/SUPABASE_SETUP.md).

The dashboard checks the current user against `admin_users`. RLS independently protects product and storage operations. If Supabase is not configured, the public site remains available and the admin page explains the required environment setup.

## Product data and images

Demo products are in [`src/data/products.js`](src/data/products.js) and are only available through development demo mode. With Supabase configured, public product views use active database records. Admin-created products store image paths in `products.images` and photo objects in the public-read `product-images` bucket. The form limits a product to five images, checks file type, and compresses oversized images where supported. Public visitors can read active products and public photos; only allowlisted admins can change product rows or product photos.

## Verification status

`npm run build` passes. `npm run lint` is not configured. The Phase 4 SQL migration and live Supabase RLS, booking, payment, and status workflows still need isolated-record verification in the configured project. Browser automation is unavailable in this environment.

## Roadmap

1. Phase 1: Project Setup and Premium Homepage — complete
2. Phase 2: Collection and Product Details — complete
3. Phase 3: Supabase Database and Admin Panel — implementation added; live project setup/checks pending
4. Phase 4: WhatsApp Booking and Payment Records — not started
5. Phase 5: Testing and Free Deployment

No bookings, payment records, deployment, paid services, or external accounts were created in this phase.
