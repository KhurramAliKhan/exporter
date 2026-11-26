# REST API

Base path: `/api/v1`. JSON success responses use `{ "data": ..., "meta": ... }`; errors use `{ "error": { "code": "...", "message": "...", "details": ... } }`.

Implemented baseline: `GET /health`. Planned public resources: products, related products, categories, manufacturers, models, banners, public settings, content, and inquiries. Authenticated customer resources: profile, favorites, and own inquiries. Administrative CRUD is grouped below `/admin` and protected by server-side role checks.

Pagination is one-based and bounded to 100 records per page. Filters are query parameters and are applied in PostgreSQL, never to a full browser-side inventory download. OpenAPI will live at `web/src/config/openapi.ts` as endpoints are implemented; every contract change must update it in the same pull request.

Authentication uses Supabase bearer access tokens for native clients and secure server-managed browser sessions for web. A valid identity does not imply authorization.
