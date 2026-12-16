# RECOVPH System Architecture

- **Status:** Phase 1 design baseline. The public website and UI previews exist; backend and application workflows are planned, not live.
- **Last updated:** 2026-12-16
- **Scope:** System boundaries, account model, authorization model, core future workflows, and architectural decisions for RECOVPH.

Related documents: [Project structure](PROJECT_STRUCTURE.md), [Database blueprint](../database/DATABASE_BLUEPRINT.md), [Security plan](../security/SECURITY_PLAN.md), [Phase roadmap](../development/PHASE_ROADMAP.md).

## 1. Purpose

RECOVPH (Recovery All-in-One Lost & Found App) is designed as a centralized, multi-organization lost-and-found platform. It connects citizens with barangays, municipal and provincial LGUs, schools, transport operators, businesses, and platform administrators.

The long-term system must support:

- Lost-item and found-item reporting.
- Safe item discovery and matching.
- Private ownership verification.
- Recovery coordination and digital turnover records.
- Organization-level data isolation.
- Accountable platform administration.
- Recovery statistics for participating institutions.

Phase 0 built the frontend foundation, shared design system, and reviewed blueprints. Phase 1 adds the complete public website, reusable presentation components, and honest interface previews. Neither phase connects a live backend, and no public page collects or submits personal data.

## 2. Architecture at a glance

```text
┌──────────────────────────────────────────────────────────────┐
│ Browser: React + Vite + TypeScript SPA                       │
│ Public pages · future citizen, organization, admin portals   │
│ Uses only the Supabase URL and publishable/anon client key   │
└──────────────────────────────┬───────────────────────────────┘
                               │ HTTPS + Supabase JWT
                               ▼
┌──────────────────────────────────────────────────────────────┐
│ Supabase platform (planned, not connected in Phase 1)       │
│                                                              │
│  Auth ─────► auth.users (identities, sessions, email)        │
│  PostgREST ─► PostgreSQL public schema                       │
│               ├─ 15 application tables + RLS                 │
│               ├─ read-only public views                      │
│               ├─ restricted RPC functions                    │
│               └─ private helper functions                    │
│  Storage ───► report photo pipeline + private claim evidence │
│  Edge Functions ─► server-only tasks with service-role key   │
└──────────────────────────────────────────────────────────────┘

Optional, replaceable integrations (none required in Phase 1):
email delivery · in-app-only notifications first · static hosting
```

The browser never receives a Supabase secret or service-role key. Every privileged action is authorized in PostgreSQL, a restricted RPC, or a server-only Edge Function.

## 3. Design principles

1. **Backend-enforced authorization.** Frontend route guards and hidden menu items are usability aids only. RLS policies and restricted functions decide access.
2. **Organization isolation by default.** Institution data is scoped to an organization membership. Cross-organization reads require an explicit platform privilege and an audit record.
3. **Private evidence stays private.** Ownership answers, exact hand-over locations, and invitation token hashes are never returned by public queries.
4. **One normalized data model.** Accounts, organizations, reports, matches, claims, cases, events, turnovers, notifications, flags, and audit logs have separate responsibilities.
5. **Free-tier first.** Core workflows must work on free tiers. AI, mapping, SMS, paid email automation, and paid analytics are not required.
6. **Modular vertical slices.** UI primitives are shared; each domain feature owns its future forms, rules, and views.
7. **Accountable by design.** High-risk actions write an audit event in the same transaction as the change.
8. **No fake completeness.** Planned routes and features are documented and typed, not rendered as dummy screens.

## 4. Technology decisions

| Area | Decision | Phase 1 state | Reason |
| --- | --- | --- | --- |
| UI runtime | React 19 | Installed and used | Component model with broad ecosystem support |
| Build tool | Vite 8 | Installed and used | Fast dev server and small production build |
| Language | TypeScript 5.9, strict | Installed and used | Type safety without adopting an unsupported TypeScript major for current lint tooling |
| Styling | Tailwind CSS 4 with `@theme` tokens | Installed and used | Consistent brand tokens and small utility surface |
| Routing | React Router 7 | Installed; public routes, two redirects, preparation pages, and `*` rendered; portals planned | Standard SPA routing for future portals |
| Backend | Supabase: Auth, PostgreSQL, Storage, Edge Functions | Client wrapper prepared; no project linked | Free-tier start, PostgreSQL RLS, built-in Auth |
| Client data access | `@supabase/supabase-js` in `src/integrations/supabase` | Lazy client; never called by any Phase 1 page | Single browser boundary; returns `null` when not configured |
| Icons | Lucide React | Installed and used | Small, consistent outline icon set |
| Typeface | Plus Jakarta Sans Variable via Fontsource | Bundled locally | Distinct civic-tech identity without a runtime CDN request |
| Hosting | Static SPA hosting | Not selected or deployed | Choose a free static host at deployment approval |
| Email/SMS | In-app notifications first; external delivery optional | Not implemented | Avoid mandatory paid or vendor-locked messaging |

TypeScript is pinned to the 5.9 line because the current `typescript-eslint` release supports TypeScript below 6.1. Revisit when lint support catches up with newer TypeScript releases.

## 5. System boundaries and components

### 5.1 Frontend application

- `src/app` boots the app, mounts the router and scroll restoration, and loads global design tokens.
- `src/routes` owns the router and the route plan. Phase 1 renders the public routes, two redirects, and a not-found fallback.
- `src/pages` owns route-level composition for the public pages.
- `src/components/ui` owns reusable, domain-neutral controls.
- `src/components/layout` owns the public shell (`MainHeader`, `MobileNavigation`, `MainFooter`, `PageContainer`) and a reusable portal shell. The portal shell is not mounted yet.
- `src/components/common` owns reusable public presentation components such as the hero, cards, filters, page intro, section heading, and legal layout.
- `src/features/*` owns future domain code. In Phase 1, feature folders still contain only scope notes and authentication-related type unions.
- `src/integrations/supabase` is the only place that creates a Supabase client. No Phase 1 page calls it.
- `src/services` will own typed data-access functions starting in Phase 2.

### 5.2 Supabase services (planned)

| Service | Responsibility | Boundary rule |
| --- | --- | --- |
| Supabase Auth | Identity, sessions, password recovery, email verification | Application tables never store passwords. Profile rows reference `auth.users(id)`. |
| PostgreSQL | Application data, constraints, RLS, audit trail | Public schema tables are deny-by-default. Helper functions live in a non-exposed `private` schema. |
| Storage | Public report photos and private claim evidence | Separate buckets and policies per data class. No executable or SVG uploads. |
| PostgREST | Auto-generated API for tables, views, and RPCs | Only explicitly granted objects and columns are callable by `anon` and `authenticated`. |
| Edge Functions | Server-only tasks needing the service-role key | Verify the caller's JWT and authorization before any elevated action. |
| Realtime | Optional live notification updates | Must reuse RLS-protected data; do not broadcast private records. |

### 5.3 Optional external integrations

None are required in Phase 1. Future optional integrations are limited to replaceable providers for transactional email, abuse protection, or hosting. No paid AI, mapping, SMS, analytics, or messaging service is part of the baseline. Any provider must be approved before activation and kept behind a service boundary.

## 6. Account types and authority model

The product describes nine account types. The database does not store a single "role" string for all nine, because a person can be a citizen and also serve in more than one organization.

Authority comes from three independent facts:

1. `profiles.platform_role` — platform-wide role (`citizen`, `platform_administrator`, `super_administrator`).
2. `organization_members` — active membership with a role (`organization_staff`, `organization_manager`, `organization_administrator`) for one organization.
3. `organizations.type` and `organizations.status` — what kind of institution it is and whether it is verified.

| Product account type | `profiles.platform_role` | Required organization membership | Organization type |
| --- | --- | --- | --- |
| Citizen | `citizen` | None | None |
| Barangay Administrator | `citizen` | `organization_administrator` | `barangay` |
| LGU Administrator | `citizen` | `organization_administrator` | `municipal_lgu` or `provincial_lgu` |
| School Administrator | `citizen` | `organization_administrator` | `school` |
| Transport Operator | `citizen` | `organization_administrator` | `transport_operator` |
| Business Administrator | `citizen` | `organization_administrator` | `business` |
| Organization Staff | `citizen` | `organization_staff` or `organization_manager` | Any active organization type |
| Platform Administrator | `platform_administrator` | Not required | None |
| Super Administrator | `super_administrator` | Not required | None |

Rules:

- Staff and administrator account types are labels derived from membership. They are never self-selected at registration.
- Platform roles are strictly separate from organization roles. An organization administrator cannot verify organizations, change platform roles, or read audit logs.
- Platform administrators cannot grant platform roles or delete audit logs. Those actions are reserved for super administrators.
- `raw_user_meta_data` or any client-supplied role field is never used for authorization.

## 7. Permission model

Permissions combine role-based access control (RBAC), organization scope, and resource ownership. The matrix is the target policy model for Phase 2 RLS and RPC design; it is not implemented in Phase 1.

Legend: **Yes** = allowed · **Scoped** = allowed only for the actor's own record, active organization, or assigned queue, with audit where noted · **No** = denied.

| Capability | Citizen | Org Staff | Org Manager | Org Admin | Platform Admin | Super Admin |
| --- | --- | --- | --- | --- | --- | --- |
| Browse published items | Yes | Yes | Yes | Yes | Yes | Yes |
| Create report for self or own organization | Yes | Scoped | Scoped | Scoped | No | No |
| Edit or withdraw an open own/org report | Scoped | Scoped | Scoped | Scoped | No | No |
| Submit an ownership claim | Yes | Yes | Yes | Yes | No | No |
| Review claims and private verification answers | No | No | Scoped (queue) | Scoped (queue) | Scoped (escalated/platform-held, audited) | Scoped (break-glass, audited) |
| Manage organization reports and custody | No | Scoped | Scoped | Scoped | Scoped (moderation, audited) | Scoped (audited) |
| Manage organization members and invitations | No | No | No | Scoped | Scoped (oversight only, audited) | Scoped (audited) |
| Schedule hand-over and record turnover | No | No | Scoped | Scoped | Scoped (platform-held items, audited) | Scoped (audited) |
| View organization analytics | No | No | Scoped | Scoped | Scoped (aggregate only) | Scoped |
| Verify or suspend organizations | No | No | No | No | Scoped (audited) | Yes |
| Suspend or support user accounts | No | No | No | No | Scoped (audited) | Yes |
| Assign platform roles | No | No | No | No | No | Yes (audited) |
| Manage item categories | No | No | No | No | Scoped (no destructive delete when referenced) | Yes |
| Read audit logs | No | No | No | No | Scoped (read-only) | Yes (read-only) |
| Alter or delete audit logs through the API | No | No | No | No | No | No |

Org Staff and Org Manager can be scoped to assigned reports or queues. The database remains the source of truth.

## 8. Organization isolation model

- Helper functions in a non-exposed `private` schema resolve the caller's identity, active organization IDs, organization role, and platform role.
- Policies on organization-owned rows check active membership and, where needed, minimum role rank. Policies never use editable user metadata.
- A pending, suspended, or archived organization cannot act as an active custodian.
- Organization membership changes, invitation acceptance, and last-administrator protection are handled by restricted functions so clients cannot write membership rows directly.
- Reports owned by a person remain personal even if the person later joins an organization. Reports explicitly linked to an organization are controlled by that organization.
- Public discovery uses read-only views that expose safe columns only. Organization and platform views never reuse those public projections for private data.

The full policy pattern is in the [database blueprint](../database/DATABASE_BLUEPRINT.md) and [security plan](../security/SECURITY_PLAN.md).

## 9. Core workflows (planned)

### 9.1 Report and discovery

1. An authenticated citizen or active organization member creates a lost or found report through a validated form.
2. The database generates a non-sequential public reference code and enforces status and category rules.
3. Report photos go through a private quarantine step, validation, metadata stripping, and re-encoding before publication.
4. Public discovery queries read only `public_lost_reports` and `public_found_reports`. Those views exclude private details, internal notes, and exact hand-over locations.
5. Owners and authorized organization members read and update the full record they are allowed to manage.

### 9.2 Matching and ownership claims

1. A matching job or restricted function compares open reports using category, approximate place, time window, and public description. It writes `item_matches` rows; clients cannot forge scores or confirmations.
2. A claimant submits `verification_answers` through the `submit_claim` RPC. Answers are stored in a restricted column and never returned by list queries.
3. An authorized reviewer in the custodian organization reads answers through the `get_claim_verification` RPC, then approves, rejects, or requests more information through `review_claim`.
4. Approval creates a `recovery_cases` row and a `recovery_events` row in the same transaction.
5. Claim status changes create in-app notifications that contain no private answers or exact locations.

### 9.3 Hand-over and turnover

1. An authorized organization manager or platform operator schedules a hand-over on an open case.
2. At release, the `complete_turnover` RPC verifies the case state and assigned handler, then inserts one immutable `turnover_records` row, appends a `recovery_events` row, closes the case and reports, and writes an audit event in one transaction.
3. The claimant receives an in-app notification and can view the safe turnover summary. Public users see only that the item was recovered, if the report visibility allows it.

### 9.4 Organization invitation

1. An organization administrator calls a restricted function to create an invitation. The server generates a random token, stores only its hash, and records the invited email and role.
2. The invited person signs in with the matching email and accepts through another restricted function. The raw token is compared to the stored hash.
3. The function creates one membership row, marks the invitation accepted, and appends an audit event. A client cannot insert a membership row directly or choose its own role.

## 10. Data architecture summary

The database blueprint defines exactly 15 application tables. No duplicate report, claim, or membership tables are planned.

| Table | Responsibility |
| --- | --- |
| `profiles` | Application profile linked one-to-one to `auth.users` |
| `organizations` | Participating institutions and their verification status |
| `organization_members` | User membership and role inside an organization |
| `organization_invitations` | Controlled invitations with hashed tokens |
| `item_categories` | Shared item taxonomy and default visibility policy |
| `lost_reports` | Lost-item reports |
| `found_reports` | Found-item reports and custody details |
| `item_matches` | Suggested or reviewed links between lost and found reports |
| `recovery_claims` | Ownership claims with restricted verification answers |
| `recovery_cases` | Coordination record for an approved claim |
| `recovery_events` | Append-only case timeline |
| `turnover_records` | Immutable digital hand-over records |
| `notifications` | In-app updates for a recipient |
| `report_flags` | Abuse and policy flags on platform content |
| `audit_logs` | Append-only history of sensitive actions |

See [DATABASE_BLUEPRINT.md](../database/DATABASE_BLUEPRINT.md) for columns, relationships, permissions, sensitive fields, and validation rules.

## 11. Route architecture

The full route plan is in `src/routes/route-plan.ts` and is summarized here:

| Area | Planned paths | Status |
| --- | --- | --- |
| Public | `/`, `/how-it-works`, `/browse-items`, `/categories`, `/about`, `/organizations`, `/contact`, `/privacy`, `/terms`, `/get-started` (plus `/lost-items` and `/found-items` redirects) | Implemented in Phase 1; `/browse-items` is a labeled sample preview with no live data |
| Authentication | `/login`, `/register`, `/forgot-password` | `/login` is an informational preparation page in Phase 1; real authentication is planned for Phase 2 |
| Citizen portal | `/dashboard`, `/my-reports`, `/my-claims`, `/notifications`, `/profile` | Planned for Phases 2–3 |
| Organization portal | `/organization`, `/organization/reports`, `/organization/recovery`, `/organization/members`, `/organization/analytics` | Planned for Phase 4 |
| Admin portal | `/admin`, `/admin/users`, `/admin/organizations`, `/admin/reports`, `/admin/audit-logs` | Planned for Phase 4 |

Phase 1 mounts the public routes, two redirects, and the not-found fallback in `src/routes/index.tsx`. The `/get-started` and `/login` pages are informational only: they contain no report form, password field, or sign-in action. Planned portal paths do not render placeholder screens. The header Login link opens the preparation page until working authentication exists.

## 12. Free-tier policy

- **Required services stay free:** Supabase Auth, PostgreSQL, Storage, and low-volume Edge Functions must fit the free tier for development and pilot scale.
- **No mandatory paid dependency:** AI matching, paid geocoding/mapping, SMS, paid email automation, and paid analytics are excluded from the baseline.
- **Notifications first:** In-app notifications are the primary channel. External email is optional and replaceable. Supabase's built-in development email service is not a production email plan.
- **Uploads:** Limit image size, re-encode, and strip metadata. Storage quotas are a design constraint, not an afterthought.
- **Scheduling:** Cleanup and matching jobs must use a free scheduling option available at implementation time. If a needed schedule feature is not free, run it through a documented manual or low-volume alternative and get approval before adding cost.
- **Vendor boundaries:** Optional providers sit behind `src/services` or Edge Functions so they can be replaced without rewriting domain logic.
- **No paid activation:** No paid service is activated without user approval.

Free-tier limits and pause policies change. Confirm current limits in the provider dashboard before Phase 2.

## 13. Non-functional requirements

| Concern | Target in later phases |
| --- | --- |
| Responsive design | Mobile-first from 320 px; layouts checked at phone, tablet, and desktop widths |
| Accessibility | Target WCAG 2.2 AA; semantic landmarks, skip link, labelled controls, visible focus, keyboard-operable dialogs, reduced-motion support |
| Privacy | Data minimization, purpose limitation, private-by-default evidence, retention schedule, account deletion workflow |
| Security | Deny-by-default RLS, least privilege, audited privileged actions, no client secrets |
| Performance | Small initial bundle; heavy dependencies require justification; public discovery views indexed for common filters |
| Compatibility | Current evergreen browsers; no legacy browser polyfills in Phase 1 |
| Observability | Supabase logs plus application audit logs; no paid analytics in the baseline |
| Maintainability | Strict TypeScript, ESLint, typed feature boundaries, documentation for each architectural decision |

No formal accessibility audit, penetration test, or load test has been performed in Phase 1. Phase 1 was checked with browser interaction tests, keyboard checks, and responsive overflow checks only.

## 14. Architectural decisions

| ID | Decision | Rationale | Consequence |
| --- | --- | --- | --- |
| ADR-001 | Build a React + Vite + TypeScript single-page app | Fast build, simple static hosting, strong typing | API authorization must live in the backend; SPA guards are not security |
| ADR-002 | Use Supabase for Auth, PostgreSQL, Storage, and Edge Functions | Free-tier start with PostgreSQL RLS and built-in identity | Schema, policies, and server functions are core deliverables, not optional add-ons |
| ADR-003 | Model authority as platform role plus organization membership plus organization type | Supports nine account types without a second membership system | UI must derive labels; policies must join through helpers |
| ADR-004 | Keep the 15-table normalized model | Clear responsibility per entity, avoids duplicate report/claim tables | Some views and RPCs are required for safe access |
| ADR-005 | Use public read-only views for discovery and revoke direct anonymous table access | Prevents accidental exposure of private columns | Views must be reviewed whenever a table changes |
| ADR-006 | Store private claim answers in a restricted column, not in public JSON | Avoids exposing ownership evidence through normal selects | Column-level revoke plus RPC-only access must be tested in Phase 3 |
| ADR-007 | Keep each phase honest about what is live | Prevents fake portals, fake records, and placeholder submissions | Phase 1 routes are public pages, preparation pages, or labeled sample previews; future portal paths exist only in the plan until implemented |
| ADR-008 | No mandatory paid integration | Keeps the platform viable for small LGUs and institutions | Some conveniences (automatic SMS, paid maps, AI) are intentionally absent |

## 15. Risks and open decisions

| Risk or decision | Impact | Plan |
| --- | --- | --- |
| No live Supabase project yet | Auth, RLS, and storage cannot be tested | Connect a free project after Phase 1 approval; keep client unconfigured until then |
| RLS policy mistakes | Cross-user or cross-organization data exposure | Use helper functions, default-deny grants, and negative tests for anon, cross-user, and cross-org access in Phase 2 |
| Verification answers in a table column | A broad select could leak evidence | Revoke column access from API roles, expose only through audited RPC, and test with the anon and authenticated keys |
| Public image storage | Re-encoded photos may still reveal private context | Manual review before publication when needed; allow removal; never allow SVG/HTML; private bucket for claim evidence |
| Supabase free-tier inactivity and quotas | Project may pause; storage can fill | Document current limits, add orphan cleanup, compress images, and review usage before pilot |
| Admin account takeover | High impact because platform roles are powerful | Strong password policy, MFA for platform staff before production, least-privilege role split, audit review |
| No selected email provider | Password recovery and invitations need delivery | Use Supabase Auth email for development; choose a replaceable email option before production with approval |
| Retention schedule approval | Legal and operational impact | Treat proposed retention values as drafts requiring owner and privacy review before production |
| Philippine data privacy compliance | Regulatory exposure | Design around RA 10173 principles; obtain legal/privacy review before launch |
| Matching fairness and abuse | False matches or claim harassment | Human review before approval, rate limits, private evidence, flagging, and no automated final decisions |
| Hosting not selected | No public deployment path yet | Choose a free static host and configure security headers at deployment approval |
| PSGC/geographic data | Inconsistent location filters | Use optional text codes and a small reviewed reference set in Phase 2; do not invent codes |
