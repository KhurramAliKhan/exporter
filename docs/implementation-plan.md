# Implementation plan

Status reviewed against the complete requirements on 26 November 2026. A checked item is implemented and verified; it does not represent an entire later phase.

## Phase 1 — Foundation (in progress)

- [x] pnpm/Turborepo monorepo and lockfile
- [x] Strict TypeScript web, Expo Android, and shared packages
- [x] Independent web/Android development and production-build commands
- [x] Tailwind web design foundation and native Expo Router navigation shell
- [x] Shared DTO, validation, and REST client packages
- [x] Versioned API health endpoint and controller/service/repository conventions
- [x] Initial normalized PostgreSQL schema, indexes, RLS baseline, and fictional seed
- [x] Supabase browser, server-session, and privileged server client factories
- [x] Reference-site analysis and architecture/API/database/deployment documents
- [x] CI quality workflow for install, lint, typecheck, tests, and builds
- [ ] Apply the migration to hosted Supabase project `hzhtlxihibywnkawtllt` (runtime connectivity verified; required tables are currently absent; needs database password or scoped `database_write` token)
- [ ] Implement web authentication flows and session-refresh middleware
- [ ] Implement explicit RBAC service guards and automated RLS/authorization tests
- [ ] Add structured logging, centralized API errors, rate limiting, Turnstile, CSRF/CORS and security headers
- [ ] Generate the initial OpenAPI contract
- [ ] Configure and validate vinext on Cloudflare Workers; Cloudflare currently recommends vinext for new Next.js Workers applications
- [ ] Add meaningful unit, integration, API, and E2E tests (test runners exist, feature coverage does not yet)

## Phase 2 — Admin panel (pending)

- [ ] Dashboard with live database statistics
- [ ] Inventory/category/manufacturer/model CRUD
- [ ] R2 presigned upload, ordering, validation, and media lifecycle
- [ ] User, inquiry, content, settings, role, and activity-log management

## Phase 3 — Public website (in progress)

- [x] Original responsive homepage shell and global metadata/robots baseline
- [ ] Database-backed listing, filters, sorting, pagination, and details
- [ ] Registration, login, recovery, favorites, profile, and inquiry history
- [ ] Inquiry/contact workflows and editable informational pages
- [ ] Sitemap, structured data, canonical metadata, accessibility and performance acceptance

## Phase 4 — Android (in progress)

- [x] Native Expo Router application shell and four-tab navigation
- [x] Android export, development/APK/AAB profile configuration
- [ ] Complete native screens, API queries, auth/token refresh, favorites, inquiries, deep links, and offline states
- [ ] Signed development, preview APK, and production AAB validation after EAS identifiers are supplied

## Phase 5 — Production readiness (pending)

- [ ] Security and privacy review, account-deletion retention rules, and audit validation
- [ ] Load/Core Web Vitals/Worker CPU and free-tier usage measurement
- [ ] Staging deployment and smoke/E2E suite
- [ ] Manual-approval production deployment, custom domains, monitoring, and rollback rehearsal

## Current verified surface

The verified application is an implementation baseline, not the completed marketplace. It currently exposes the public homepage, `GET /api/v1/health`, robots metadata, and the native navigation/home shell. The full requirements remain tracked above and must be delivered phase by phase.
