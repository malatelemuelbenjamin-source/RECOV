# Services

Future data-access services live here (for example `lostReportsService`, `recoveryService`, or `organizationsService`).

Phase 0 has no service files because no backend is connected. Services added in later phases should:

- Call the Supabase client from `src/integrations/supabase` and handle the not-configured case.
- Return typed results and map database errors to safe user messages.
- Keep authorization in PostgreSQL RLS and restricted functions, not in client checks.
- Never send private ownership answers or secret keys to public queries.
