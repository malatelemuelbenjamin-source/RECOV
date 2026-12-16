# Supabase integration

Phase 0 provides a browser-only client wrapper. It does **not** connect to a live project.

- `client.ts` reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (or the legacy `VITE_SUPABASE_ANON_KEY`).
- `getSupabaseClient()` returns `null` when values are missing or the URL is invalid. The public home page never calls it.
- The wrapper enables session persistence, token refresh, URL session detection, and PKCE for the future SPA sign-in flow.
- Only the publishable/anon key belongs in this app. Secret and service-role keys are server-only and must never use the `VITE_` prefix.

When a Supabase project exists, add its URL and publishable key to `.env.local`. Do not commit that file. Schema and Row Level Security work starts in Phase 1 after blueprint review.
