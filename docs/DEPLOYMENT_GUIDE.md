# Cloudflare Workers Static Assets deployment preparation

This project is configured as a **Worker with Static Assets**, not a Cloudflare Pages project. No deployment or push is performed by this guide.

## Repository configuration

[`wrangler.jsonc`](../wrangler.jsonc) is the source of truth for the Worker name and static asset behavior:

- Asset directory: `./dist`
- SPA fallback: `single-page-application`, so React Router deep links serve the built `index.html`
- Worker name: `neha-lahanga-collection`
- Compatibility date: `2026-12-31`

Run `npm run build` before a local dry run. `npx wrangler deploy --dry-run --outdir .wrangler/deploy-dry-run` compiles and validates the Worker/asset config without uploading or deploying. This repository already has Wrangler as a dev dependency. Do not remove `--dry-run` for local validation.

`public/_headers` is copied to `dist/_headers` and retains the existing security headers and fingerprinted asset caching rule. Workers Static Assets supports `_headers` and `_redirects` files from the asset directory. `public/_redirects` no longer contains the Pages catch-all rewrite; the SPA fallback is configured in `wrangler.jsonc`, avoiding a broad rewrite of static files.

## Exact Cloudflare dashboard settings

Use Workers Builds so Cloudflare does not create a Pages project:

1. Open **Workers & Pages** and choose **Create application → Workers → Connect to Git** (the exact label may vary slightly). Choose the repository and production branch `main`.
2. Use the repository root containing `package.json` as the root directory. In the current checkout, the Git repository root is the app root.
3. Set **Build command** to `npm run build`.
4. Set **Deploy command** to `npx wrangler deploy`.
5. Keep the configuration file option pointed at the repository’s `wrangler.jsonc` (the default root config discovery is correct). Do not set a Pages output-directory field; Workers Static Assets reads `./dist` from Wrangler config.
6. If enabling preview builds, keep the Workers preview workflow/settings separate from the production deploy command. Do not use the dry-run command as the production deploy command.

The dashboard settings configure Workers Builds; `wrangler.jsonc` configures the Worker and assets. These are separate sources of configuration.

## Vite build-time variables

Vite substitutes `VITE_*` values during `npm run build`; set them in the Worker project’s **Settings → Build → Build variables and secrets**, not only as runtime Worker bindings. Use values provided by the owner:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY` (preferred) **or** `VITE_SUPABASE_ANON_KEY` (legacy)
- `VITE_WHATSAPP_NUMBER`
- `VITE_SHOP_ADDRESS` (optional)
- `VITE_OPENING_HOURS` (optional)
- `VITE_DEMO_MODE=false`

Anything prefixed with `VITE_` is included in browser code. Only the Supabase publishable/anon key belongs there; never put a service-role key, database password, or other private credential in a Vite variable. Keep Cloudflare deployment tokens in Cloudflare’s managed Builds authorization, not in this repository. Local `.env` stays ignored and was not read or changed during this configuration task.

## Before an owner starts deployment

- Verify the Worker preview URL directly at `/`, `/collection`, `/admin/login`, and a nested React Router path.
- Confirm `dist/_headers` has the original security rules and inspect actual response headers after an owner-initiated preview.
- Confirm the configured Supabase URL/key are owner-supplied and public-key-only; test Auth, RLS, bookings, payments, and image storage against the owner’s test project.
- Configure the correct Supabase Auth site URL and redirect URLs for the chosen Workers hostname/domain.
- Review Cloudflare and Supabase plan limits and account settings. This project does not enable paid products.

## References

- [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- [SPA fallback behavior](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/)
- [Workers Static Assets headers](https://developers.cloudflare.com/workers/static-assets/headers/)
- [Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Wrangler deploy command](https://developers.cloudflare.com/workers/wrangler/commands/workers/)
