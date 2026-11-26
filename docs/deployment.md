# Deployment

## Environments

Use separate Cloudflare, Supabase, R2, and EAS projects for development, staging, and production. Store secrets in provider secret stores; only `NEXT_PUBLIC_*` and `EXPO_PUBLIC_*` values may enter client bundles.

## Web and API

Build with Node 22 and pnpm 10. Select the currently supported Cloudflare Next.js adapter only after running its compatibility suite against this application. Apply Supabase migrations before routing production traffic. Configure a private R2 bucket, CORS restricted to approved origins, and a controlled public media domain.

## Android

Replace the example package ID and EAS project ID before the first signed build. `development` creates a dev client, `preview` creates an internal APK, and `production` creates an AAB. Configure deep links for `stgroup://` and production app links.

## Release gates

Require lint, strict typecheck, unit/integration tests, production builds, migration review, RLS tests, secret scanning, accessibility checks, and a staging smoke test. Roll back application traffic separately from database migrations; migrations are forward-only.
