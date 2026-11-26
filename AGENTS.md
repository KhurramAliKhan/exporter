# Engineering guide

## Architecture

This is a pnpm/Turborepo modular monolith. Web Route Handlers are controllers only: validate input, establish identity, call a service, and serialize its result. Services contain business rules; repositories contain persistence queries. Android must use `@st-group/api-client` and never query Supabase inventory tables directly.

Dependency direction: UI/controller → service → repository/provider. Shared packages must not import an application.

## Conventions

- TypeScript strict mode; no untyped `any` in application code.
- Validate every external input with schemas from `@st-group/validation`.
- Use UTC timestamps, UUID identifiers, integer minor units at API boundaries, and PostgreSQL `numeric` for money.
- API success: `{ data, meta? }`; API failure: `{ error: { code, message, details? } }`.
- Separate `publication_status` from `availability_status`.
- Add tests for business rules, authorization boundaries, parsers, and bug fixes.
- Never place secrets, real customer data, credentials, or production admin passwords in source or seed files.

## Security

Authorization is enforced in services/repositories and RLS, never only in UI. Service-role credentials are server-only. Uploads use presigned URLs, allowlisted MIME types and sizes, unpredictable keys, and private-by-default access. Logs must exclude tokens, passwords, cookies, reset links, and sensitive personal data.

## Commands

- `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`
- `pnpm --filter web dev`
- `pnpm --filter android start`
- `supabase db reset`

## Delivery

Keep migrations forward-only and review RLS with every table change. Preserve Cloudflare Workers compatibility: prefer Web APIs and avoid native modules, long-running work, and unsupported Node APIs. Update OpenAPI and relevant docs when changing an API contract.
