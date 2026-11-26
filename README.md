# ST Group Platform

Monorepo for ST Group's public inventory website, administration dashboard, REST API, and native Android application.

## Quick start

1. Install Node.js 22+, pnpm 10+, Docker, and the Supabase CLI.
2. Copy `web/.env.example` to `web/.env.local` and `android/.env.example` to `android/.env`. Configure the hosted Supabase URL and publishable key in both; keep the server secret only in `web/.env.local` or the deployment secret store.
3. Run `pnpm install`.
4. Run `pnpm db:migrate` to apply migrations to the configured hosted Supabase project. Use `pnpm db:seed` for the first migration plus fictional seed data. Supabase will securely request database-level authorization; the publishable application key cannot change schemas.
5. Run `pnpm dev:web` for the website and `pnpm dev:android` in another terminal for Expo.

The web application runs on `http://localhost:3035`. The Android emulator reaches it at `http://10.0.2.2:3035`. Expo prints its development URL in the terminal.

## Commands

- `pnpm dev:web` — web development server on port 3035.
- `pnpm dev:android` — Expo development server.
- `pnpm build` — production-build every workspace, including the Android export.
- `pnpm build:web` / `pnpm build:android` — independent production builds.
- `pnpm start:web` — serve an existing production web build on port 3035.
- `pnpm android:native` — compile and run the native Android development app.
- `pnpm db:start` / `pnpm db:stop` — optionally manage a local Supabase stack.
- `pnpm db:reset` — optionally recreate the local database from migrations and seed data.
- `pnpm db:migrate` — push pending migrations directly to the configured hosted Supabase project.
- `pnpm db:seed` — push remote migrations and the fictional seed on initial setup.
- `pnpm db:validate` — lint the local database schema.
- `pnpm lint`, `pnpm typecheck`, `pnpm test` — quality gates used by CI.

`eas.json` includes development, internal APK (`preview`), and production AAB profiles. Replace the placeholder EAS project ID and Android package identifier, authenticate with EAS, and use `eas build --platform android --profile preview` or `--profile production` for signed artifacts.

## Workspace

- `web` — Next.js public site, admin, account area, and `/api/v1` API.
- `android` — Expo Router native app; it consumes the REST API only.
- `packages` — shared types, validation, and API client.
- `supabase` — schema migrations, RLS, and fictional development data.
- `docs` — architecture, API, data, deployment, and reference analysis.

This commit establishes the implementation baseline. See `docs/architecture.md` for boundaries and staged delivery guidance.
