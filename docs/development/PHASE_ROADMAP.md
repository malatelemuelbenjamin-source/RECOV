# RECOVPH Phase Roadmap

- **Status:** Phase 0 complete and preserved. Phase 1 (public website and UI/UX) complete for review. Phase 2 has not started.
- **Last updated:** 2026-12-16
- **Approval gate:** Do not begin Phase 2 until the user explicitly approves Phase 1.

No calendar dates are committed. Each phase ends with a review gate.

> **Phase numbering note:** At the start of Phase 1, the roadmap was revised so that the public website and UI/UX work has its own phase. The former Phase 1 (identity and organizations) and Phase 2 (reporting, discovery, and notifications) are now combined into **Phase 2**. Phase 3 (matching, claims, and recovery) and Phase 4 (organization/admin operations and pilot) keep their scope and numbers. Architecture, database, and security documents use this revised numbering.

## Phase 0 — Foundation (complete)

**Goal:** Establish a reviewable, buildable, and secure foundation for a production-oriented lost-and-found platform.

### Delivered

- Vite + React + TypeScript project with strict TypeScript, ESLint, Tailwind CSS 4, and a production build.
- Brand identity and design tokens, plus the RECOVPH wordmark and recovery-loop mark.
- Shared UI primitives: buttons, inputs, textarea, form layout, cards, badges and status labels, dialog, data table, loading state, empty state, error state, brand logo, and a reusable portal shell with sidebar and header.
- Architecture folder structure, including feature folders with scope notes.
- Prepared Supabase browser client wrapper. It reads public configuration only, returns `null` when not configured, and is never called by public pages.
- Future route plan in `src/routes/route-plan.ts`.
- `.env.example` with names only. No credentials exist.
- Documentation: system architecture, project structure, 15-table database blueprint, security plan, phase roadmap, and environment setup.
- `supabase/migrations/` and `supabase/functions/` placeholders with rules; no SQL or function is deployed.

Phase 0 was reviewed, committed as `b1cfedc`, and pushed to the `main` branch of `malatelemuelbenjamin-source/RECOV`. Its architecture, token pipeline, UI primitives, portal shell, Supabase boundary, and database/security blueprints are preserved in Phase 1.

## Phase 1 — Core Platform & UI/UX (complete for review)

**Goal:** Build the complete public website, design system, reusable components, and honest interface previews without authentication, backend functionality, or fake records.

### Delivered

- **Design system:** deep navy primary, teal secondary (`trust-*` token scale), fresh green accent (`recovery-*` scale), light canvas, Plus Jakarta Sans, shared card/button/badge/field primitives. `Button` now supports React Router `Link` through `to`.
- **Reusable components:** `MainHeader`, `MobileNavigation`, `MainFooter`, `PageContainer`, `HeroSection`, `FeatureCard`, `CategoryCard`, `ItemCard`, `OrganizationCard`, `HowItWorksStep`, `SearchBar`, `FilterPanel`, `EmptyState`, `LoadingState`, `ErrorState`, `CallToAction`, plus supporting `PageIntro`, `SectionHeading`, and legal layout helpers. `Select` was added as a UI primitive.
- **Public pages:**
  - `/` Home with hero, four-step journey, eight proposed capabilities, six featured categories, community impact, eight organization types, and a closing call to action.
  - `/how-it-works` with the proposed A–D journey, privacy guidance, planned public/private data lists, and a keyboard-accessible FAQ using native `<details>`.
  - `/browse-items` with Lost/Found tabs (arrow, Home, and End key support), search, category, municipality, and date filters, reset, loading state, empty and no-result states, deep-link query parameters, and an accessible detail dialog. The preview is off by default; sample cards are local-only and labeled "Sample preview".
  - `/categories` with all 12 categories and planned visibility principles.
  - `/about` with mission, vision, problem statement, community approach, civic objectives, long-term outcomes, and a project-independence statement.
  - `/organizations` with all 8 organization types, proposed benefits and participation model, a five-step proposed process, a static planned-portal layout, and an inquiry link to the contact page.
  - `/contact` with Full Name, Email, Subject, and Message; local validation; focus on the first invalid field; subject preselection from `?subject=organization`; and a clear notice that nothing was sent or saved.
  - `/privacy` and `/terms` as clearly marked drafts with draft notices and no claim of independent legal certification.
  - `/get-started` and `/login` as informational preparation pages. Lost/Found hero actions use `?intent=lost` and `?intent=found`.
  - Not-found page inside the shared public layout.
- **Redirects:** `/lost-items` → `/browse-items?type=lost`; `/found-items` → `/browse-items?type=found`.
- **Navigation:** header and mobile navigation with active states, login/get-started entries, footer link groups, skip links, scroll-to-top on route change, and hash-aware scrolling for draft policy contents.
- **Accessibility:** semantic landmarks, one `h1` per page, labels for all fields, keyboard-operable tabs, FAQ, mobile drawer, and dialogs, visible focus styles, reduced-motion support, and descriptive button labels.
- **Documentation and route plan:** route plan marks public pages as implemented or preview; feature folders and architecture docs use the revised phase numbering.

### Phase 1 acceptance criteria

| Criterion | Status | Evidence |
| --- | --- | --- |
| Homepage loads with required content and honest coming-soon notes | Met | Browser check; hero, journey, features, categories, impact, organizations, CTA, footer |
| All public navigation and footer links work | Met | All six header links and all footer links checked in the browser; routes return the expected pages |
| Mobile navigation opens and closes | Met | Opens as a modal drawer, traps focus, closes on Escape, returns focus, closes on link click |
| How It Works page loads and FAQ expands | Met | Mouse and keyboard activation tested |
| Browse Items loads with honest empty state | Met | Default state shows no live reports and zero sample cards |
| Tabs, search, filters, reset, loading, and no-result states behave correctly | Met | 16 sample cards; 8 per tab; filtered counts and no-result reset verified; keyboard tab navigation verified |
| Item detail preview layout works accessibly | Met | Dialog opens from a card, has no claim action, closes on Escape, returns focus |
| About, Categories, Organizations, and Contact pages load | Met | Route sweep with headings, titles, and zero console errors |
| Contact form validates inputs | Met | Empty, invalid email, short message, and valid cases tested; first invalid field receives focus; nothing sent |
| Responsive layouts work with no horizontal overflow | Met | Routes checked at 320, 390, 768, 1024, and 1280 px widths |
| No broken images or console errors | Met | Zero broken images; zero console errors or warnings during browser checks |
| No misleading fake functionality | Met | No auth, reports, claims, records, messages, or partnerships are created or implied |
| Production build succeeds | Met | `npm run typecheck`, `npm run lint`, and `npm run build` pass |

### Explicitly not in Phase 1

- Real sign-in, registration, password recovery, sessions, or user profiles.
- Supabase project connection, SQL migrations, RLS policies, or storage buckets.
- Real lost/found report forms, live public reports, or live search.
- Matching, ownership claims, recovery cases, events, or turnover records.
- Organization or admin portals, organization verification, notifications delivery, analytics, or audit screens.
- Contact message delivery or storage.
- Deployment, production hosting, or domain setup.
- Automated tests. Phase 1 validation uses typecheck, lint, production build, and browser checks.
- Final legal review of policy drafts.

## Remaining setup before Phase 2 starts

1. **User approval:** Explicit approval of Phase 1 and its public website, components, and previews.
2. **Supabase free project:** Create a project at the provider dashboard and choose the nearest available region to the Philippines.
3. **Local credentials:** Put the project URL and publishable/anon key in `.env.local` using `.env.example` as the template. Never put a service-role key in a `VITE_` variable.
4. **Auth settings:** Confirm email provider, email verification, password policy, redirect URLs, and rate limits when Phase 2 begins.
5. **Category seed review:** Approve the 12 category IDs in `src/constants/item-categories.ts` as the seed basis, and confirm which categories default to `private` (IDs, documents, and similar sensitive items must be private).
6. **Retention approval:** Review the draft retention schedule in the security plan with the project owner/privacy lead.
7. **Contact and policy owner:** Designate who owns privacy requests, incident response, and moderation, and decide the public contact channel before any live submission is enabled.
8. **Hosting later:** Select a free static host and production domain at deployment approval, not in Phase 1.

## Phase 2 — Identity, accounts, reporting, discovery, and notifications

**Goal:** Establish real accounts on a tested RLS foundation, then let citizens and verified organizations create reports and let the public discover published items without exposing private data. No claims or recovery workflows yet.

### Scope

- Create reviewed Supabase migration(s) from the [database blueprint](../database/DATABASE_BLUEPRINT.md) for all 15 tables, enums, indexes, triggers, and helper functions.
- Enable RLS; create public/read-safe views, table/column privileges, and restricted functions.
- Seed only approved `item_categories`; no fabricated users or reports.
- Supabase Auth configuration and client wiring: `/login`, `/register`, `/forgot-password`, `/profile`, session handling, and profile bootstrap.
- Organization administration foundation: audited creation, hashed expiring invitations, role changes, suspension/removal, and last-admin guard.
- Lost and found report forms with validation, reference code generation, status controls, organization linkage, and photo upload processing.
- Public discovery through safe views: live data on `/browse-items` replacing the sample-only preview, with search, filters, pagination, and clear status labels.
- Citizen routes: `/dashboard`, `/my-reports`, `/notifications`, with real data.
- In-app notifications for matches and report status changes (no private content).
- Report flag submission and basic moderation workflow.
- Finalize and review the Privacy Policy and Terms of Service before public launch.
- Contact message delivery through an approved, replaceable channel if selected.
- Add non-destructive retention job scaffolding for orphan uploads and expired pending data.
- Automated negative RLS and upload tests; update `route-plan.ts` statuses.

### Out of scope

Claims, ownership answers, matching review UI, recovery cases, turnover, organization portal screens, admin console screens, analytics dashboards.

### Exit criteria

- Auth flows work end-to-end with email verification and password recovery.
- No client secret exists in the browser bundle.
- RLS negative tests pass for anon, cross-user, and cross-organization access.
- Invitation acceptance and last-admin guard are tested.
- Platform role escalation is blocked and audited.
- Public views never return private notes, exact locations, owner/finder IDs, or answers.
- Upload tests reject executable, mismatched, oversized, and SVG/SVG-like inputs and remove EXIF/GPS.
- Owners can edit only allowed fields and cannot forge statuses or reference codes.
- Staff of one organization cannot read another organization's linked reports.
- `.env.example`, docs, and the route plan are updated.
- Typecheck, lint, build, and security tests pass.

## Phase 3 — Matching, claims, and recovery

**Goal:** Connect likely matches, verify ownership privately, and produce accountable turnover records.

### Scope

- Deterministic, explainable matching job/function using category, coarse place, time window, and public description. No paid AI.
- Match review queue for custodians; no public access to scores or reasons.
- Claim submission RPC with structured verification answers, limits, conflict checks, and rate limits.
- Reviewer workflow: read verification answers through audited RPC, approve, reject, or request information.
- Recovery cases, events timeline, scheduling, assignment, rescheduling, cancellation, and claimant notifications.
- `complete_turnover` RPC with immutable turnover record, case closure, report updates, event, audit, and notification in one transaction.
- Citizen routes: `/my-claims`, updated `/dashboard`, and claim detail views.
- Organization recovery case views as reusable feature components (final portal navigation lands in Phase 4).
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

**Goal:** Turn the platform into an operable pilot service with institutional tools, governance, and deployment hardening.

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
- Retention cleanup jobs for all data classes, with a manual runbook.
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
