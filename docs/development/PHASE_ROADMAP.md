# RECOVPH Phase Roadmap

- **Status:** Phase 0 complete for review. Phase 1 has not started.
- **Last updated:** 2026-12-16
- **Approval gate:** Do not begin Phase 1 until the user explicitly approves Phase 0.

No calendar dates are committed. Each phase ends with a review gate.

## Phase 0 — Foundation (current)

**Goal:** Establish a reviewable, buildable, and secure foundation for a production-oriented lost-and-found platform.

### Delivered

- Vite + React + TypeScript project with strict TypeScript, ESLint, Tailwind CSS 4, and a production build.
- Brand identity and design tokens: deep navy, trust blue, recovery green, amber warning, red error, plus the RECOVPH wordmark and recovery-loop mark.
- Responsive public home page that explains the product honestly as a Phase 0 foundation. It contains no fake stats, fake reports, or fake integrations.
- A not-found page for unsupported paths.
- Shared UI components: buttons, inputs, textarea, form layout, cards, badges and status labels, dialog, data table, loading state, empty state, error state, brand logo, public header/footer, and future portal shell with sidebar and header.
- Architecture folder structure, including feature folders with scope notes for future phases.
- Prepared Supabase browser client wrapper. It reads public configuration only, returns `null` when not configured, and is never called by the current page.
- Future route plan in `src/routes/route-plan.ts`; only `/` and `*` are rendered.
- `.env.example` with names only. No credentials exist.
- Documentation: system architecture, project structure, 15-table database blueprint, security plan, phase roadmap, and environment setup.
- `supabase/migrations/` and `supabase/functions/` placeholders with rules; no SQL or function is deployed.

### Phase 0 acceptance criteria

| Criterion | Status | Evidence |
| --- | --- | --- |
| Project workspace is configured | Met | Repository files, package.json, lockfile, Git ignore rules |
| Framework and dependencies are established | Met | React, Vite, TypeScript, Tailwind, React Router, Supabase JS, Lucide, Fontsource; see `package.json` |
| Application source structure exists | Met | `src/` matches [PROJECT_STRUCTURE.md](../architecture/PROJECT_STRUCTURE.md) |
| Architecture documentation exists | Met | `docs/architecture/SYSTEM_ARCHITECTURE.md`, `PROJECT_STRUCTURE.md` |
| Database blueprint exists | Met | `docs/database/DATABASE_BLUEPRINT.md`, 15 tables |
| Security plan exists | Met | `docs/security/SECURITY_PLAN.md` |
| Future route architecture exists | Met | `src/routes/route-plan.ts` plus architecture doc |
| Environment example exists | Met | `.env.example`, names only |
| No exposed credentials exist | Met | No `.env*` besides `.env.example`; repository/bundle scan in Phase 0 verification |
| Development environment is functional | Met | Dependencies installed; Vite dev server and production build work |
| Available build checks pass | Met | `npm run typecheck`, `npm run lint`, `npm run build`; see setup doc for results |
| Remaining setup requirements are documented | Met | Sections below and `ENVIRONMENT_SETUP.md` |

### Explicitly not in Phase 0

- Real sign-in, registration, password recovery, or sessions.
- Supabase project connection, SQL migrations, RLS policies, or storage buckets.
- Lost/found report forms, public item lists, or search.
- Matching, claims, recovery cases, events, or turnover records.
- Organization or admin portals, notifications, analytics, or audit screens.
- Email/SMS delivery, mapping, AI, deployment, or paid services.
- Automated tests. The build, typecheck, and lint checks are the Phase 0 validation.

## Remaining setup before Phase 1 starts

1. **User approval:** Explicit approval of Phase 0 and its architecture, database, and security plans.
2. **Supabase free project:** Create a project at the provider dashboard and choose the nearest available region to the Philippines.
3. **Local credentials:** Put the project URL and publishable/anon key in `.env.local` using `.env.example` as the template. Never put a service-role key in a `VITE_` variable.
4. **Auth settings:** Confirm email provider, email verification, password policy, redirect URLs, and rate limits when Phase 1 begins.
5. **Category seed review:** Approve the initial category list and which categories default to `private` (IDs, documents, and similar sensitive items must be private).
6. **Retention approval:** Review the draft retention schedule in the security plan with the project owner/privacy lead.
7. **Contact and policy owner:** Designate who owns privacy requests, incident response, and moderation before any public pilot.
8. **Hosting later:** Select a free static host and production domain at deployment approval, not in Phase 0.

## Phase 1 — Identity, profiles, and organizations

**Goal:** Establish real accounts and organization membership on a tested RLS foundation. No reports or claims yet.

### Scope

- Create reviewed Supabase migration(s) from the [database blueprint](../database/DATABASE_BLUEPRINT.md) for all 15 tables, enums, indexes, triggers, and helper functions.
- Enable RLS; create public/read-safe views, table/column privileges, and restricted functions needed for Phase 1.
- Seed only approved `item_categories`; no fabricated users or reports.
- Supabase Auth configuration and client wiring.
- Implement real routes:
  - `/login`
  - `/register`
  - `/forgot-password`
  - `/profile`
- Profile bootstrap on sign-up; display name, optional phone, avatar placeholder if approved, password change, sign-out, session handling.
- Account status checks; suspended or pending-deletion accounts cannot act.
- Organization administration foundation:
  - Create organization through audited platform function.
  - Invite staff or administrators with hashed, expiring, email-bound tokens.
  - Accept invitation; change role; suspend/remove members; last-admin guard.
  - Organization profile editing for organization administrators.
- Citizen-facing route shell for `/dashboard` only if it shows real Phase 1 account data; otherwise keep it planned.
- Update `route-plan.ts` statuses for implemented routes.
- Add automated negative RLS tests for the Phase 1 security checklist.

### Out of scope

Lost/found reports, public item listings, matching, claims, cases, turnover, organization portal screens, admin console screens, uploads, notifications delivery.

### Exit criteria

- Auth flows work end-to-end with email verification and password recovery.
- No client secret exists in the browser bundle.
- RLS negative tests pass for anon, cross-user, and cross-organization access.
- Invitation acceptance and last-admin guard are tested.
- Platform role escalation is blocked and audited.
- `.env.example`, docs, and route plan are updated.
- Typecheck, lint, build, and new security tests pass.
- No paid service is required.

## Phase 2 — Reporting, discovery, and notifications

**Goal:** Let citizens and verified organizations create reports and let the public discover published items without exposing private data.

### Scope

- Lost report and found report forms with validation, reference code generation, status controls, and organization linkage.
- Photo upload pipeline with private quarantine, content validation, metadata stripping, re-encoding, and public/private bucket policies.
- Public pages: `/about`, `/how-it-works`, `/lost-items`, `/found-items`, `/contact`, `/privacy`, `/terms`.
- Public discovery through safe views: search, filters for category/date/coarse location, pagination, and clear status labels.
- Citizen routes: `/dashboard`, `/my-reports`, `/notifications`, with real data.
- In-app notifications for matches and report status changes (no private content).
- Report flag submission and basic moderation workflow.
- Privacy notice and terms reviewed before public launch.
- Consider optional CAPTCHA and RPC rate limits based on observed abuse.
- Add non-destructive retention job scaffolding for orphan uploads and expired pending data.

### Out of scope

Claims, ownership answers, matching review UI, recovery cases, turnover, org analytics, admin console.

### Exit criteria

- Public views never return private notes, exact locations, owner/finder IDs, or answers.
- Upload tests reject executable, mismatched, oversized, and SVG/SVG-like inputs and remove EXIF/GPS.
- Owners can edit only allowed fields and cannot forge statuses or reference codes.
- Staff of one organization cannot read another organization's linked reports.
- Public pages are responsive and keyboard-accessible; privacy and terms are published.
- Typecheck, lint, build, and RLS/upload tests pass.
- Free-tier storage usage is measured on test data.

## Phase 3 — Matching, claims, and recovery

**Goal:** Connect likely matches, verify ownership privately, and produce accountable turnover records.

### Scope

- Deterministic, explainable matching job/function using category, coarse place, time window, and public description. No paid AI.
- Match review queue for custodians; no public access to scores or reasons.
- Claim submission RPC with structured verification answers, limits, conflict checks, and rate limits.
- Reviewer workflow: read verification answers through audited RPC, approve, reject, or request information.
- Recovery cases, events timeline, scheduling, assignment, rescheduling, cancellation, and claimant notifications.
- `complete_turnover` RPC with immutable turnover record, case closure, report updates, event, audit, and notification in one transaction.
- Citizen routes: `/my-claims`, updated `/dashboard`, claim detail views.
- Organization recovery case views as reusable feature components (final portal navigation may land in Phase 4).
- Verification-answer retention job and access review.

### Out of scope

Full organization portal, analytics dashboards, admin console, account deletion automation.

### Exit criteria

- Claim answers are inaccessible to anon, other citizens, and unrelated organizations in tests.
- Every verification-answer read writes an audit event.
- Only one approved claim per found report can exist under concurrent review.
- Turnover cannot be completed twice or by an unauthorized handler.
- Turnover and case records are immutable through the API.
- Notifications contain no private answers or exact locations.
- End-to-end synthetic test proves report → match → claim → approval → turnover.
- Typecheck, lint, build, and security tests pass.

## Phase 4 — Organization and admin operations, hardening, and pilot readiness

**Goal:** Turn the foundation into an operable pilot platform with institutional tools, governance, and deployment hardening.

### Scope

- Mount the organization portal routes with real data:
  - `/organization`
  - `/organization/reports`
  - `/organization/recovery`
  - `/organization/members`
  - `/organization/analytics`
- Analytics based on real aggregate queries only; no fabricated charts.
- Admin portal routes:
  - `/admin`
  - `/admin/users`
  - `/admin/organizations`
  - `/admin/reports`
  - `/admin/audit-logs`
- Organization verification/suspension, user suspension, flag resolution, category management, and audit review.
- Super-admin-only platform role management with last-admin guard and MFA enforcement.
- Account deletion and data export workflow through a server-only Edge Function.
- Retention cleanup jobs for all data classes, with manual runbook.
- Production hosting selection and configuration with HTTPS and security headers.
- Replaceable auth email delivery chosen and approved if needed for production; no paid activation without approval.
- Accessibility review, responsive QA, error logging without PII, backup/restore rehearsal, and incident response contacts.
- Pilot readiness review with the privacy owner.

### Exit criteria

- All routes in `route-plan.ts` are either implemented with real features or explicitly deferred.
- RLS, RPC, storage, deletion, and retention checks pass.
- Account deletion removes/anonymizes data and keeps only approved retained records.
- Security headers and redirect allowlists are active on the deployed domain.
- Privacy notice, terms, retention policy, and contact route are approved.
- A small supervised pilot can run within free-tier limits or approved budget.
- No unresolved critical or high security finding remains.

## Quality gates for every phase

1. Stay inside the phase scope; update `route-plan.ts` and docs with the change.
2. Never add secrets or real personal data to the repository, fixtures, or screenshots.
3. Enforce new authorization in the backend first; UI guards are secondary.
4. Test negative access cases for every new table, view, RPC, or bucket.
5. Reuse the design system; add a new variant or component only when needed.
6. Keep new dependencies justified; no paid integration without approval.
7. Run `npm run typecheck`, `npm run lint`, and `npm run build` (plus phase-specific tests once they exist).
8. Update the database blueprint and security plan when schema or policy changes.
9. Do not proceed to the next phase without explicit approval.

## Free-tier budget guardrails

- Start with Supabase free tier for Auth, PostgreSQL, Storage, and low-volume Edge Functions.
- Keep images small and limited; monitor database and storage size using synthetic/test data before a pilot.
- Do not add AI, paid maps, SMS, paid email automation, or paid analytics to the baseline.
- If free-tier limits block a phase, document the limit and options; ask for approval before adding cost.
- Prefer manual or low-volume operational workarounds over silent paid upgrades.
