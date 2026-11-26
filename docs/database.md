# Database

The initial migration defines the required normalized entities, category-specific one-to-one specification tables, PostgreSQL full-text search, key listing indexes, and foundational RLS. Money uses `numeric(14,2)` and timestamps use `timestamptz` in UTC.

Publication (`draft`, `published`, `unpublished`, `archived`) and availability (`available`, `reserved`, `sold`) are independent. Soft-deleted products and categories carry `deleted_at`. Authentication credentials remain exclusively in Supabase Auth.

The seed is fictional and contains no credentials. Provision the first super admin by creating a verified Supabase Auth user through the dashboard or an approved administrative process, then insert their profile and `super_admin` role assignment using a one-time audited database operation. Never add that identity or password to seed data.

After creating and verifying the Auth user, copy `supabase/admin-provision.sql` into the trusted Supabase SQL editor, replace its email placeholder, review it, and run it once. The script assigns a role without creating or handling a password.

Use `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in browser-safe configuration. `SUPABASE_SECRET_KEY` is server-only and must live in the deployment secret store; it must never use a `NEXT_PUBLIC_` prefix or be exposed to Android.

Before production, complete admin mutation policies/service-role boundaries, add automated RLS tests for every role, and review retention requirements for inquiries, profiles, and audit events.

## Hosted project

Application runtime targets project `hzhtlxihibywnkawtllt` directly. Browser and Android bundles may contain only its publishable key. Remote migration commands target this project explicitly and require a database password or a scoped Supabase access token with `database_write`; publishable and server REST keys cannot execute schema DDL through PostgREST.
