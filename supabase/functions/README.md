# Supabase Edge Functions

No functions are deployed in Phase 0. Use this folder only for logic that must run with server-side secrets or cannot be expressed safely in RLS.

Expected future uses:

- Account deletion and data export requests that need the Supabase service-role key on the server.
- Email or notification dispatch when a free, replaceable provider is chosen.
- Scheduled retention cleanup.

Every function must verify the caller's JWT and authorization before using elevated credentials. Never return service-role keys, private verification answers, or another user's records.
