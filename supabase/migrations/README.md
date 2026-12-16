# Supabase migrations

No migrations are applied in Phase 0. This folder is a placeholder for reviewed SQL migrations starting in Phase 1.

Planned migration order:

1. Enums and tables from `docs/database/DATABASE_BLUEPRINT.md`.
2. Helper functions in a non-exposed `private` schema.
3. Row Level Security enablement and policies for every table.
4. Restricted RPCs for audited actions (claim review, recovery events, turnover).
5. Storage buckets and policies for report photos and private claim evidence.

Never run destructive migration commands against production data. Do not put real user data in seeds.
