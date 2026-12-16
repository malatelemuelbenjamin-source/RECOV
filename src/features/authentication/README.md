# Authentication (planned — Phase 1)

Owns future sign-in, registration, password recovery, session-aware profile bootstrap, and account types.

Phase 0 contains only `types.ts` (account type and role unions) and the prepared Supabase browser client in `src/integrations/supabase`. No login, session, or profile record exists yet.

Rules for Phase 1:

- Use Supabase Auth for identity. Never store passwords in application tables.
- Create citizen profiles through a restricted trigger or server-side function. Never accept a role from sign-up metadata as authorization.
- Organization accounts join by invitation and acceptance. Users cannot self-assign an administrator role.
- Backend checks use `platform_role`, active `organization_members`, and organization status.
