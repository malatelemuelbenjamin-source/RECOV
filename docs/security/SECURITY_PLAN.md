# RECOVPH Security and Privacy Plan

- **Status:** Phase 1 security posture and blueprint. The public website, UI previews, and draft policy pages exist; no live backend, authentication, storage, or RLS policies are active.
- **Last updated:** 2026-12-16
- **Scope:** Authentication, authorization, organization isolation, sensitive evidence, uploads, input validation, API hardening, audit logging, privacy, account deletion, and retention.

Related documents: [System architecture](../architecture/SYSTEM_ARCHITECTURE.md), [Database blueprint](../database/DATABASE_BLUEPRINT.md), [Phase roadmap](../development/PHASE_ROADMAP.md).

This plan is designed to support compliance with the Philippine Data Privacy Act of 2012 (RA 10173) and its implementing rules. It is not a legal opinion. Obtain privacy and legal review before public launch.

## 1. Security objectives

1. A user can access only their own records and the records of organizations they actively serve.
2. No public request can reveal ownership verification answers, exact hand-over locations, private notes, or invitation tokens.
3. No client can grant itself a platform role, organization role, verification status, or review decision.
4. Every high-risk action is attributable, authorized, and recorded in an append-only audit trail.
5. Uploaded files cannot execute code, leak location metadata, or be fetched by unauthorized users.
6. Personal data is minimized, retained only as long as needed, and removable through an accountable process.
7. The baseline stays operable on free tiers without weakening these controls.

## 2. Phase 1 security posture

### Implemented in the current phase

- No credentials, API keys, passwords, tokens, or real personal data exist in the repository.
- `.env.example` contains variable names and comments only.
- `.gitignore` excludes `.env` and `.env.*` except `.env.example`.
- The Supabase client reads only the public project URL and publishable/anon key. It never reads a service-role key.
- The Supabase client is lazy and returns `null` when configuration is missing. No Phase 1 page calls it.
- No fake sign-in, fake session, fake report, fake submission, or pretend backend response exists.
- The Browse Items preview is off by default, uses only local sample cards, labels every sample card as a preview, and includes no private contact details, evidence, or exact locations. Its detail dialog has no claim action.
- The Contact form validates only in the browser. Valid entries show an explicit notice that nothing was sent or saved, and no network request is made.
- The `/login` and `/get-started` pages are informational preparation pages with no password field, sign-in action, or report form.
- The Privacy Policy and Terms of Service pages are clearly marked drafts and do not claim independent legal certification or government approval.
- Fonts are bundled locally; the site loads no third-party script, analytics, or CDN.
- External links and user content are not inserted as raw HTML. The project has no `dangerouslySetInnerHTML` usage.
- The public dialog and mobile navigation drawer trap focus, return focus, close on Escape, label their purpose, and lock body scroll while open.
- No government logos, invented partnerships, or official endorsement claims appear in the interface.
- The portal shell, when used in later phases, is only a layout. It is not mounted and grants no access.

### Required from Phase 2 onward (not yet implemented)

- Supabase project, schema migrations, helper functions, and RLS policies.
- Supabase Auth configuration and real sign-in, registration, recovery, and email verification.
- Storage buckets, upload validation, image re-encoding, and storage policies.
- Restricted RPCs for claims, verification access, case actions, turnover, invitations, and administration.
- Audit logging, rate limits where needed, account deletion workflow, retention jobs, and security headers.
- Automated negative tests proving anon, cross-user, and cross-organization isolation.

## 3. Threat and control summary

| Threat | Example | Primary controls | Phase |
| --- | --- | --- | --- |
| Privilege escalation | User updates `profiles.platform_role` or inserts an admin membership | Column-limited grants, no direct membership writes, super-admin-only RPC, audit | 2 |
| Broken object access | Citizen reads another citizen's claim or report by ID | RLS on every table, ownership checks, safe views, object IDs are not authorization | 2 |
| Cross-organization access | Staff of Organization A reads Organization B cases | `private.has_org_role` helpers, org-scoped policies, scoped views | 2 / 3 |
| Private evidence disclosure | Ownership answers returned by a list API or notification | Restricted column, RPC-only access, safe views, no answers in logs/notifications, access audit | 3 |
| Exact location disclosure | Public found-item page shows the storage room or home address | Separate `public_location` and `private_location_note`; public views omit private columns | 2 |
| Account takeover | Credential stuffing or stolen session | Supabase Auth, strong password policy, email verification, rate limits, session revocation, MFA for platform staff before production | 2 |
| Malicious upload | SVG with script, polyglot file, EXIF GPS leak | Server-side type detection, allowlist, re-encode, strip metadata, no SVG, separate buckets, size limits | 2 |
| Invitation abuse | Attacker accepts an invitation sent to another email or reuses a token | Hashed random token, matching verified email, single use, expiry, no token in logs | 2 / 4 |
| Spam and abuse | Mass fake reports, harassment, false flags | RPC rate limits, auth requirement, flagging, moderation, optional CAPTCHA at auth | 2 / 4 |
| Injection and XSS | Script in report text or crafted RPC input | Parameterized queries, database checks, React output escaping, no raw HTML, plain-text storage | 2 |
| Audit tampering | Privileged user edits or deletes history | No API write grants, append-only trigger, trusted-function writes, restricted read | 2 / 4 |
| Insider misuse | Reviewer reads evidence without a case need | RBAC, conflict-of-interest checks, least privilege, access audit, periodic review | 3 / 4 |
| Data over-retention | Closed claims kept forever with identity data | Retention schedule, cleanup job, account deletion workflow | 4 |
| Secret leakage | Service-role key bundled into JavaScript | Server-only secrets in Edge Functions; no `VITE_` service keys; repository and bundle checks | 2 / 4 |

## 4. Authentication and session management

### Planned sign-in model

- Use Supabase Auth with email and password for the baseline, plus email verification and password recovery.
- External identity providers (for example, Google or phone OTP) are optional later. They must not become mandatory paid dependencies.
- Citizens register themselves. Organization administrators and staff join only through an invitation accepted with the matching email. Platform roles are assigned only by a super administrator through an audited function.

### Required configuration before production

- Enable email confirmation. Unverified email addresses cannot submit reports, claims, invitations, or flags.
- Minimum password length of 12 characters; reject commonly breached passwords where the selected Supabase plan supports it. Otherwise add a server-side blocklist check in an Edge Function.
- Enable Supabase Auth rate limits for sign-in, sign-up, recovery, and OTP where available. Keep error responses generic to avoid account enumeration.
- Set the Site URL and an explicit redirect allowlist. Local redirect: `http://localhost:3003`. Production redirects are added only when the real domain exists. Never accept an arbitrary `redirectTo` from a query string.
- Use PKCE for the SPA flow. The prepared client already sets `flowType: 'pkce'`, `detectSessionInUrl: true`, and automatic token refresh.
- Keep access tokens short-lived and refresh tokens rotated. On suspension or deletion, revoke all sessions with the server-side Auth admin API.
- Invalidate sessions for platform staff after a role change or suspected compromise.
- Do not store session tokens in `localStorage` manually, in URLs, or in logs. The Supabase client manages its own storage; application code must not duplicate it.
- MFA (TOTP or passkey) is required for all platform administrators and super administrators before production. If the chosen plan does not offer MFA, that is a launch blocker, not a reason to weaken access.
- Never implement "remember me" or a shared "admin" login. Each privileged person uses a separate account.

### Frontend handling

- Show no authenticated UI until a real session exists. Phase 1 has no active login form. The header Login link opens an informational preparation page, and `/get-started` explains reporting without collecting anything.
- After sign-in, load the profile and roles from the database, not from editable auth metadata or a cached client flag.
- Sign-out clears local Supabase session state and redirects to a public page.
- Authentication error messages do not reveal whether an email exists.
- Password reset and invitation tokens are removed from the visible URL by the callback route after exchange where possible.

## 5. Authorization, RLS, and restricted functions

### 5.1 Core rules

1. RLS is enabled on every table. Default is deny.
2. Anonymous users have no base table privileges. They read only approved public views.
3. Authenticated users read base rows only for their own records or their active organization's records. Public discovery goes through public views.
4. No direct client writes to `profiles.platform_role`, `profiles.account_status`, `organizations.status`, `organizations.verified_*`, `organization_members`, `organization_invitations`, `recovery_claims`, `recovery_cases`, `recovery_events`, `turnover_records`, `audit_logs`, or `notifications` (except marking own notifications read or deleting own notifications).
5. `private` helper functions resolve the caller from `auth.uid()` and `profiles`; they never trust `user_metadata`, request body roles, or query parameters for authorization.
6. The frontend may hide controls for usability, but every mutation is authorized again on the server.
7. Organization role changes, the last-organization-administrator guard, the last-super-administrator guard, and conflict-of-interest checks are enforced in the database or RPC, not in React.

### 5.2 Illustrative policy pattern

The following is a design pattern, not a migration that exists in Phase 1.

```sql
-- Pattern: authenticated owner reads only their own rows.
alter table public.lost_reports enable row level security;

revoke all on table public.lost_reports from anon, authenticated;

create policy lost_reports_owner_select
on public.lost_reports
for select
to authenticated
using (
  (select private.is_active_profile())
  and owner_id = (select private.current_profile_id())
);

-- Pattern: organization scope calls a security-definer helper to avoid recursive RLS.
create policy found_reports_org_select
on public.found_reports
for select
to authenticated
using (
  custodian_organization_id is not null
  and (select private.has_org_role(custodian_organization_id, 'organization_staff'))
);
```

Policy review rules:

- One policy per command (`select`, `insert`, `update`, `delete`) where possible. Do not write a broad `for all` policy.
- `update` policies need both `using` and `with check` so a row cannot be moved to another owner or organization.
- Policies never call a client-editable column to decide role or membership.
- Anonymous access is granted on views only, not on base tables.
- `PRIVATE` evidence and token hashes are excluded at the column privilege level and table `SELECT` is revoked from `authenticated` on `recovery_claims`; access goes through safe views and RPCs.
- Security-definer functions use `SET search_path = ''`, schema-qualified names, explicit `REVOKE ALL ... FROM PUBLIC, anon`, and narrow `GRANT EXECUTE ... TO authenticated`.
- Every RPC checks `auth.uid()`, active account status, the target's current state under a row lock, and the caller's permission before writing.
- RPC errors are safe for users. Do not echo row contents, SQL errors, or stack traces.

### 5.3 Highest-risk access paths

| Path | Required control |
| --- | --- |
| Public report lists | Read-only `public_lost_reports` / `public_found_reports` views with explicit safe columns and public row filters |
| Claim submission | `submit_claim` validates found report state, claimant not finder, answers schema and size, rate limit, and active conflict |
| Viewing verification answers | `get_claim_verification` allows claimant, authorized reviewer, or audited platform operator; rejects reviewer self-review; logs `claim.verification_viewed` |
| Claim approval | `review_claim` locks claim and report, enforces reviewer authority, creates case and event, closes competing claims, audits, notifies |
| Turnover | `complete_turnover` locks case, checks awaiting status and handler, inserts immutable turnover, closes case/reports, appends event and audit, notifies in one transaction |
| Invitation acceptance | Raw token hash check, single use, expiry, verified email equality, no direct membership insert |
| Platform role changes | `set_platform_role` restricted to active super administrator, blocks self-demotion if last super admin, audits actor and changed role |
| Organization verification | `verify_organization` restricted to platform administrator/super administrator, requires actor and note, audits |

## 6. Data classification and privacy

### 6.1 Classification

| Class | Examples | Public | Handling |
| --- | --- | --- | --- |
| Public | Published report title, public description, coarse public location, verified organization profile | Allowed through public views | Deliberately approved for discovery; still review for personal data before publishing |
| Internal | Match scores, reviewer notes, organization staff directory, case summaries | No | Authenticated users with a need to know |
| Confidential | Reporter identity, claimant contact details, claim notes, recovery schedules, notifications, flag details | No | RLS-scoped; avoid in logs |
| Restricted | Verification answers, exact hand-over locations, invitation token hashes, turnover identities, audit metadata | No | Column revoke and/or RPC-only access; every access justified; never in notifications or logs |

### 6.2 Privacy principles

- **Lawful basis and purpose:** Data is collected for lost-and-found reporting, ownership verification, recovery coordination, accountability, and aggregate reporting. Do not repurpose it for advertising, profiling, or sale.
- **Minimization:** Collect only what is needed for a match and a safe hand-over. Do not collect government IDs or full addresses unless a specific legal or operational need is approved. Claim evidence should start with structured answers; photo evidence is optional and private only if later approved.
- **Accuracy and correction:** Users can correct their profile and open report content. Turnover records are immutable; corrections to personal details use a separate audited workflow.
- **Transparency:** Before public launch, publish a privacy notice explaining what is collected, why, who can see it, retention, and rights. Link it from the registration flow and footer.
- **Access and portability:** Provide a profile data export in Phase 4 or earlier if required, delivered through an authenticated server function.
- **Objection and erasure:** Provide an account deletion request path and a privacy contact. Do not invent a contact now; the project owner must supply an official contact before launch.
- **Accountability:** Maintain audit logs, access reviews, and an incident procedure. Consider a privacy impact assessment before launch.
- **Children and sensitive data:** If the platform will be used by minors, add an age and guardian policy before launch. Do not add health, financial, or government ID processing without a separate assessment.

### 6.3 Public content rules

- Public location is intentionally coarse (barangay, terminal, campus building zone). House numbers, room numbers, locker numbers, and exact coordinates belong in restricted fields only.
- Users are told not to post serial numbers, ID numbers, or unique ownership marks in public fields.
- Categories such as government ID, school ID, and financial documents default to `private` visibility.
- Reports and flags can be moderated; reported content can be hidden while a flag is reviewed, with an audit record.
- Removed content is not restored into public views without reviewer action.

## 7. Ownership evidence and private locations

Ownership verification is the most sensitive workflow in RECOVPH.

1. **Separate storage:** Verification answers live in `recovery_claims.verification_answers`. `authenticated` has no `SELECT` privilege on that column and no direct table `SELECT` on `recovery_claims`. Claimant and reviewer read safe projections through views. Answers are returned only by `get_claim_verification`.
2. **Purpose-bound access:** The claimant can view or resubmit their own answers when the claim is editable. Reviewers can view answers only for a claim assigned to their active custodian organization (manager/administrator) or an authorized platform queue. Every retrieval writes an audit event.
3. **Conflict-of-interest check:** The finder cannot claim their own found item. A reviewer cannot review their own claim. Reviewer identity is stored on decisions.
4. **No leakage through secondary channels:** Verification answers never appear in notifications, recovery event summaries, audit metadata, logs, analytics, error messages, URLs, or public views. `link_to` values contain no answer data.
5. **Private locations:** `found_reports.private_location_note` is never selected by public views. The claimant sees hand-over instructions only after approval, through an authorized case projection or RPC. `turnover_records.handover_location` is restricted to the claimant, the responsible organization, and authorized platform reviewers.
6. **Evidence retention:** Answers are deleted 12 months after the claim reaches a terminal state unless a legal hold applies. Case and turnover records remain separate and do not contain the answers.
7. **Optional attachments:** If private evidence photos are added later, they go into a private bucket with a separate retention rule and reviewer-only signed URLs. No evidence upload exists in the baseline.

## 8. Secure file uploads

No upload exists in Phase 1. Before any photo upload ships in Phase 2, all of the following are required.

### 8.1 Buckets

| Bucket | Access | Content |
| --- | --- | --- |
| `report-uploads` | Private quarantine | Raw uploads awaiting validation |
| `report-photos` | Public read only through an application-controlled path after validation and publication; no anonymous list | Re-encoded photos for public reports |
| `claim-evidence` | Private | Optional ownership evidence photos; never public |
| `avatars` | Private, signed URLs to authorized viewers | Optional profile images |

### 8.2 Upload flow

1. Client asks a server function for a short-lived signed upload URL bound to the authenticated user and intended report. The function checks account status and rate limit.
2. Client uploads to `report-uploads/<user_id>/<random_uuid>` under the private bucket. File size limit: 5 MB per image. At most 6 images per report.
3. A server function reads the file and verifies the actual content type from magic bytes, not the file extension or client `Content-Type`. Allowed types: JPEG, PNG, WebP.
4. Reject SVG, HTML, PDF, HEIC unless specifically reviewed later, archives, executables, and any file whose decoded content does not match an allowed image.
5. Validate dimensions and pixel count. Decode, strip EXIF/XMP/GPS/IPTC metadata, auto-orient, resize to a maximum of 2,048 px on the longest side, and re-encode into a clean image.
6. Store the clean file under a random UUID object key in the target bucket. Never preserve the original filename, original path, or metadata.
7. Delete the quarantine object after processing. A cleanup job removes orphan uploads older than 24 hours.
8. Report photos become publicly readable only when the report is public and published. Private reports and claim evidence remain in private buckets with short-lived signed URLs (60–300 seconds).
9. Deleting a photo or report removes the object and thumbnail cache entries. Account deletion purges the user's uploads.

### 8.3 Storage policies and headers

- Storage policies use the authenticated user ID folder prefix and organization membership checks. Anonymous users cannot upload, overwrite, list private buckets, or delete.
- Object keys are server-generated UUIDs; no path traversal, no user-controlled bucket names.
- Serve public images with `Content-Type` from the verified type, `X-Content-Type-Options: nosniff`, and a long cache lifetime. Never serve uploads as HTML or script.
- Do not let public buckets list all objects. Public access is by known object URL from a published report.
- Add image moderation or manual review for flagged content; do not rely on file type alone for abuse prevention.

## 9. Input validation and output safety

- **Client:** HTML constraints and helpful inline errors for usability; never the only validation.
- **Database:** Length checks, enum checks, status transitions, JSON size/shape checks, unique constraints, and cross-field checks from the [database blueprint](../database/DATABASE_BLUEPRINT.md).
- **RPC/server:** Authorization, normalization, allowlisted keys, rate limits, answer prompt matching, URL and token validation, and safe error messages.
- **Plain text:** Report text, notes, and answers are stored as trimmed plain text. React escapes output by default. Do not use `dangerouslySetInnerHTML` or render user Markdown/HTML.
- **Links:** `notifications.link_to` and redirect targets are internal relative paths or allowlisted URLs. Reject protocol-relative `//`, `javascript:`, and external open redirects.
- **Search:** Treat search input as data. Use parameterized queries or PostgREST filters; never interpolate into SQL.
- **File names:** Never trust uploaded names or render them in HTML without escaping.
- **Error messages:** Use stable generic codes for authorization failures to avoid confirming whether a hidden record exists.

## 10. API and platform hardening

### 10.1 Keys and secrets

| Secret | Where it may exist | Where it must never exist |
| --- | --- | --- |
| Supabase URL | Public frontend env, server env | — |
| Supabase publishable/anon key | Public frontend env, server env | — |
| Supabase secret/service-role key | Server-only Edge Function secrets and trusted server tasks | Browser code, `VITE_` variables, repository, logs, chat |
| Invitation raw token | One-time link returned to inviter, request body to acceptance RPC | Database plaintext, logs, analytics, notifications |
| User password | Supabase Auth only, over TLS | Application tables, logs, frontend state beyond the form field |
| SMTP/email provider key (future) | Server-only secrets | Browser code or `VITE_` variables |

Rules:

- `.env.local` is local and gitignored. `.env.example` stays placeholder-only.
- `VITE_` variables are embedded in the browser bundle. Treat every one as public.
- Rotate any leaked secret immediately. If a service-role key leaks, rotate it, review audit and provider logs, and check for unauthorized writes.
- Do not paste secrets into chat, issues, screenshots, or documentation.
- Before every phase release, scan the repository and built `dist/` output for key-like values and private data.

### 10.2 Supabase and PostgREST

- Place helper functions in `private`, not in an exposed schema. Revoke `EXECUTE` from `PUBLIC` and `anon`.
- Revoke broad default privileges on `public` tables from `anon` and `authenticated`; grant only documented privileges.
- Grant `SELECT` on public views to `anon` and `authenticated`; do not grant anonymous base table access.
- Keep the RPC allowlist small and review every `SECURITY DEFINER` function for search-path safety, authorization, and audit.
- Enable Supabase Auth CAPTCHA (for example, a free CAPTCHA provider) if abuse appears; it must stay optional and replaceable.
- Do not expose the Supabase Studio, database port, or service-role key to the public internet.
- Enable point-in-time recovery or scheduled backups only if free-tier limits allow; always take a manual logical backup before a destructive migration. Never run destructive SQL without an explicit backup and approval.

### 10.3 Web application headers at deployment

Set these at the static host or reverse proxy when a real deployment exists. They are not configured in Phase 1.

```text
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
Content-Security-Policy (starting point):
  default-src 'self';
  script-src 'self';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: blob: https://<project-ref>.supabase.co;
  font-src 'self';
  connect-src 'self' https://<project-ref>.supabase.co wss://<project-ref>.supabase.co;
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
  object-src 'none'
```

Tighten `style-src` if inline styles are removed. Add only the exact Supabase project origin and any approved image/email domain. Test the policy on the preview and production hosts.

Vite's host allowlist stays at its secure default in `vite.config.ts`. For the Freebuff preview, start the dev server with `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` set to the exact preview hostname for that process only. Never commit the preview hostname or disable host checks. Production hosting must use its own host allowlist and HTTPS.

### 10.4 Rate limiting and abuse controls

- Auth endpoints: rely on Supabase Auth rate limits and add CAPTCHA if needed.
- Report creation: maximum five active reports per profile per 24 hours, enforced in RPC or a counter check.
- Claims: maximum three active claims per profile and one active claim per found report per claimant; verification reads logged and lightly throttled to detect scraping.
- Invitations: maximum 20 pending invitations per organization; resending revokes the previous pending token.
- Flags: duplicate open flags from the same reporter on the same target are rejected.
- Uploads: per-user daily count and size caps enforced by the upload-signing function.
- Public search: paginate and cap page size (for example, 20–50 rows); avoid unbounded exports.

## 11. Audit logging

- **Append-only:** No API role can update or delete `audit_logs`. A trigger blocks mutation; privileged functions write logs in the same transaction as the action.
- **What to log:** authentication-sensitive events that are available from Supabase Auth logs, platform role changes, organization create/verify/suspend/archive, member/invitation changes, claim verification views, claim decisions, case scheduling/cancel/assignment, turnover completion, flag resolution, user suspension, category changes, account deletion requests, and break-glass access.
- **What not to log:** passwords, tokens or hashes, verification answers, exact hand-over addresses, raw request bodies, raw IP addresses, or unnecessary personal data. Store field names and status changes, not private values.
- **Who reads:** Platform administrators and super administrators read through a restricted read-only view. Organization-scoped audit views are added only after a privacy review.
- **Retention:** Proposed three years, then aggregate or delete under the approved retention policy. Backups expire according to the provider's backup schedule.
- **Review:** Review privileged actions after any role change, suspected incident, or unusual verification-access volume.

## 12. Account deletion and data subject requests

### 12.1 Account deletion workflow (Phase 4)

1. User requests deletion from `/profile` while signed in and re-authenticates.
2. Server function checks for open cases, open reports, or pending claims.
   - If an active recovery case exists, deletion is paused until the case is completed or cancelled, or the user withdraws the request. The UI explains why.
   - Open lost/found reports are closed or removed as part of the workflow.
3. Within 30 days, the server function uses the service-role key on the server only:
   - Revokes all sessions and marks the profile `pending_deletion`.
   - Anonymizes or deletes non-retained personal data: profile contact fields, notifications, unneeded report content, claim notes and verification answers, private uploads, and pending invitations.
   - Deletes Storage objects under the user's prefixes.
   - Sets actor references in retained turnover/audit history to null or a non-identifying system value, while keeping dates, case status, and accountability fields.
   - Deletes the Supabase Auth user through the admin API.
4. The audit log records `account.deletion_completed` without storing the deleted email or phone.
5. Some records may be retained only where required for legal, dispute, or accountability purposes; the privacy notice states this and the retention period.

Direct `DELETE` on `auth.users` from a client is never allowed. Database foreign keys use `RESTRICT` in places that would otherwise destroy active cases, so the server workflow cannot skip cleanup by accident.

### 12.2 Other data subject requests

- **Access/export:** Authenticated server function builds a machine-readable copy of the user's profile, reports, claims (including their own answers), cases, and turnover records they are entitled to see.
- **Correction:** Users correct profile and open report fields; protected case/turnover fields use an audited correction workflow.
- **Objection or restriction:** The privacy contact handles requests that need manual review; no contact is invented in this phase.
- **Response target:** Follow the applicable legal deadline after the privacy owner is assigned. Track requests in a restricted log.

## 13. Data retention schedule (draft)

These values are proposed and require approval by the project owner and privacy reviewer before production. They are not implemented in Phase 1.

| Data | Active period | After closure or inactivity | Notes |
| --- | --- | --- | --- |
| Open reports | While active | Close after 12 months without activity, notify owner, delete/anonymize 30 days after closure if allowed | Never auto-close an item with an open recovery case |
| Closed/withdrawn/recovered reports | — | Delete or anonymize 24 months after `closed_at` | Keep aggregated counts without personal data |
| Claim notes and verification answers | While claim active | Delete 12 months after terminal decision; approved claims keep no answers in case records | Legal hold can extend; record hold reason |
| Rejected or withdrawn claims (metadata) | — | Delete/anonymize 24 months after decision | Answers removed earlier |
| Recovery cases and events | While active | Delete 24 months after completion/cancellation, or anonymize | Events never contain answers or exact location |
| Turnover records | — | Retain 3 years after hand-over, then restrict to aggregated statistics or delete | Accountability value; exact location removed on account deletion/anonymization where legally allowed |
| Notifications | — | Read: delete after 180 days; unread: delete after 365 days; all deleted on account deletion | Unread older than a year is unlikely to be useful |
| Report photos | While report public | Delete with report or 24 months after closure; quarantine orphans after 24 hours | Storage purge must match database retention |
| Claim evidence attachments (future) | While claim active | Delete 12 months after terminal decision | Private bucket only |
| Report flags | — | Delete/anonymize 24 months after resolution | Preserve resolution counts |
| Audit logs | — | Retain 3 years; then delete or aggregate | No API deletion; restricted |
| Invitations | Until accepted/expired | Delete/expire 30 days after expiry or revocation | Never store raw token |
| Profiles | While account active | Delete/anonymize within 30 days of completed deletion request | Retained records use null actor IDs |
| Auth logs and backups | Provider-controlled | Provider retention | Confirm current limits before launch |

Cleanup jobs must be idempotent, log only counts, and run with server-side credentials. They must never delete records under legal hold or with open cases.

## 14. Free-tier security constraints and compensating controls

| Constraint | Risk | Compensating control |
| --- | --- | --- |
| Public client key | Anyone can call the API | RLS, narrow grants, restricted RPCs, rate limits; the publishable key is not a secret |
| Free project inactivity pause | Availability gap | Document restore procedure; accept for development/pilot; review before public launch |
| Limited backups | Data-loss risk during migrations | Manual exports before migrations; rehearsed rollback; no destructive SQL without approval |
| Limited email delivery | Invitations and recovery emails may be throttled | In-app notifications; resend/revoke flows; choose replaceable email provider before production |
| No paid WAF or bot management by default | Spam and credential attacks | Auth rate limits, optional CAPTCHA, RPC limits, moderation flags |
| Limited log retention | Harder investigation | Append-only application audit logs with defined retention |
| Edge Function limits | Upload processing or scheduled jobs may time out | Enforce 5 MB files, process one image per invocation, queue retries within free limits |
| No paid monitoring | Slower incident detection | Supabase logs, audit reviews, and a simple documented check before each release |

No paid security service is activated without user approval.

## 15. Incident response outline

Before production, the project owner must name a security contact and backup. On a suspected incident:

1. Contain: rotate affected keys, revoke sessions, disable compromised accounts, and remove malicious objects.
2. Preserve evidence: export relevant audit, Auth, and API logs; do not alter audit rows.
3. Assess: identify affected data classes, users, organizations, and legal notification duties.
4. Notify: inform the project owner and privacy lead; follow RA 10173 and NPC requirements with legal advice.
5. Recover: patch the cause, re-run negative authorization tests, and restore from a clean backup if needed.
6. Review: document lessons and update this plan, policies, and tests.

## 16. Phase 2 security acceptance checklist

Phase 2 cannot be approved unless all items are checked with evidence:

- [ ] Supabase project is linked through `.env.local`; no secret key exists in any `VITE_` variable or client bundle.
- [ ] Migrations create all 15 tables, enums, constraints, indexes, timestamps, and triggers.
- [ ] RLS is enabled on every table; a catalog query confirms it.
- [ ] `anon` has no base table privileges and reads only approved public views.
- [ ] `authenticated` cannot read or update another user's profile, report, membership, claim, or notification.
- [ ] Organization A staff cannot read or update Organization B rows.
- [ ] No client can update `platform_role`, `account_status`, `organizations.status`, or `verified_*` directly.
- [ ] No client can insert or update memberships or invitations directly; invitation token is hashed, single-use, expiring, and email-bound.
- [ ] Last active organization administrator and last active super administrator guards are tested.
- [ ] Updating a report cannot move it to another owner or set protected status fields.
- [ ] Audit logs cannot be updated or deleted through the API; audited actions write logs in the same transaction.
- [ ] Auth settings: email confirmation, password policy, redirect allowlist, rate limits, session revocation tested.
- [ ] Platform administrator MFA path is configured or launch is explicitly blocked until it is.
- [ ] Security headers are configured for the deployment preview.
- [ ] No placeholder or real personal data is committed.
- [ ] Negative RLS tests and results are documented.

Phase 2 also adds the report, public-discovery, upload, and contact-delivery checks described in this plan. Phase 3 adds the claim verification, case, event, and turnover checks from sections 5.3 and 7. Phase 4 adds account deletion, retention jobs, and production hardening.
