# Architecture

## Shape

The platform is a modular monolith deployed from one monorepo. Next.js owns public rendering, the admin and account interfaces, and versioned REST controllers. Supabase supplies PostgreSQL and Auth. R2 stores media behind an S3-compatible provider. Expo Android consumes the REST contract and has no direct inventory database access.

```text
Web / Android
      │
      ▼
Next.js /api/v1 controllers ── validation + identity
      │
      ▼
feature services ── authorization + business rules + audit events
      │
      ├── repositories ── Supabase PostgreSQL + RLS
      └── storage provider ── Cloudflare R2
```

## Boundaries

- `web/src/app`: routes, layouts, metadata, and thin API controllers.
- `web/src/features`: feature UI and business-facing use cases.
- `web/src/services`: orchestration and business rules.
- `web/src/repositories`: database access only.
- `web/src/lib`: cross-cutting errors, logging, auth, storage, and HTTP helpers.
- `packages/validation`: transport-safe Zod schemas shared by web and Android.
- `packages/shared-types`: stable DTOs and enums, not database row types.
- `packages/api-client`: typed REST transport used by Android and eligible web clients.

## Runtime decisions

Cloudflare deployment must be validated against both OpenNext and vinext immediately before production because compatibility changes quickly. Standard Next.js APIs are retained to keep adapter choice reversible. Background image transforms do not run in a free Worker; clients resize/compress before presigned direct upload.

## Delivery slices

1. Inventory read model, filters, details, SEO, and inquiry submission.
2. Auth, profiles, favorites, and inquiry history.
3. Admin RBAC, inventory CRUD, R2 uploads, activity logs, and dashboard.
4. Content/settings management and complete Android feature parity.
5. Performance, accessibility, abuse controls, observability, and deployment hardening.
