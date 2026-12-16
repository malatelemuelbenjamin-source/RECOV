# RECOVPH Database Blueprint

- **Status:** Design blueprint only. No SQL migration has been created or applied. No Supabase project is connected. Phase 1 added the public UI category system; live database work starts in Phase 2.
- **Last updated:** 2026-12-16
- **Target:** Supabase PostgreSQL with Row Level Security (RLS)
- **Scope:** 15 application tables, enums, relationships, access rules, sensitive fields, validation rules, public views, and restricted functions.

Related documents: [System architecture](../architecture/SYSTEM_ARCHITECTURE.md), [Security plan](../security/SECURITY_PLAN.md), [Phase roadmap](../development/PHASE_ROADMAP.md).

## 1. Scope and rules

1. `auth.users` is managed by Supabase Auth and is not an application table. `profiles.id` references it one-to-one.
2. Exactly 15 application tables are proposed. No duplicate report, membership, or claim tables are planned.
3. Every table lives in the `public` schema so RLS and PostgREST grants are explicit. Helper functions live in a non-exposed `private` schema.
4. All primary keys are UUIDs with `gen_random_uuid()`, except `audit_logs.id`, which is a monotonic identity for append-only history.
5. All timestamps are `timestamptz`; `created_at` defaults to `now()`. Tables with mutable rows also have `updated_at` maintained by a trigger.
6. No client role may set its own role, verification status, review decision, or audit metadata without a restricted function.
7. No public query receives ownership answers, exact hand-over locations, invitation token hashes, or private internal notes.
8. Validation is enforced three times where practical: HTML form constraints, restricted RPC checks, and database constraints. The database is the final authority.
9. Destructive operations are not part of Phase 1. Archiving is preferred over deleting organizations, reports, cases, and audit history.
10. Enum values and status transitions are enforced by a transition function, not only by the UI.

## 2. Conventions

- **Status transitions:** Each status-bearing table lists allowed transitions. A `BEFORE UPDATE` trigger rejects other transitions unless the statement runs through an allowed security-definer function with the same rules.
- **Reference codes:** Human-readable codes are generated server-side by `private.generate_reference_code(prefix text, year integer)`.
  - Lost: `LST-YYYY-XXXXXX`
  - Found: `FND-YYYY-XXXXXX`
  - Claim: `CLM-YYYY-XXXXXX`
  - Case: `RCV-YYYY-XXXXXX`
  - Turnover: `TUR-YYYY-XXXXXX`
  - `XXXXXX` uses an unambiguous random alphabet (no `0`, `O`, `1`, `I`). Codes are unique, non-sequential, and never used for authorization.
- **Reference columns:** `reference_code`, `claim_code`, `case_code`, and `turnover_code` are immutable after insert.
- **Email normalization:** Invitation and contact emails are trimmed and lowercased before storage. Invitation email columns carry `CHECK (email = lower(email))`.
- **Text limits:** Database checks use `char_length(btrim(value))` for the stated minimum and maximum.
- **JSON limits:** JSONB values must be objects and are capped with `octet_length(value::text) <= limit`.
- **Delete behavior:** Reference and history tables use `RESTRICT` where deletion would destroy an active case or turnover record. Account deletion runs a server workflow; direct cascade is not assumed.
- **Time checks:** Event times cannot be in the future beyond a small clock skew (5 minutes). Terminal statuses require `closed_at`.

## 3. Enumerated types

| Enum | Values | Notes |
| --- | --- | --- |
| `platform_role` | `citizen`, `platform_administrator`, `super_administrator` | Only `super_administrator` may grant or revoke platform roles |
| `account_status` | `active`, `suspended`, `pending_deletion` | Suspended or pending-deletion accounts cannot create reports, claims, or invitations |
| `organization_type` | `barangay`, `municipal_lgu`, `provincial_lgu`, `school`, `transport_operator`, `business` | Drives the displayed institution label |
| `organization_status` | `pending_verification`, `verified`, `suspended`, `archived` | Only `verified` organizations may act as custodians and open recovery cases |
| `organization_role` | `organization_staff`, `organization_manager`, `organization_administrator` | Rank order: staff < manager < administrator |
| `membership_status` | `active`, `suspended`, `removed` | Only `active` grants access |
| `invitation_status` | `pending`, `accepted`, `revoked`, `expired` | Token hash is stored; raw token is never stored |
| `report_visibility` | `public`, `private` | `private` is visible only to owner/authorized organization and platform reviewers |
| `lost_report_status` | `open`, `matched`, `claim_pending`, `recovered`, `closed`, `withdrawn` | `recovered`, `closed`, `withdrawn` are terminal |
| `found_report_status` | `open`, `in_custody`, `claim_pending`, `returned`, `disposed`, `withdrawn` | `returned`, `disposed`, `withdrawn` are terminal |
| `match_status` | `suggested`, `reviewing`, `confirmed`, `dismissed`, `expired` | Only reviewers can confirm or dismiss |
| `claim_status` | `submitted`, `under_review`, `needs_info`, `approved`, `rejected`, `withdrawn`, `expired` | `approved`, `rejected`, `withdrawn`, `expired` are terminal |
| `recovery_case_status` | `open`, `scheduled`, `awaiting_turnover`, `completed`, `cancelled` | `completed`, `cancelled` are terminal |
| `recovery_event_type` | `case_opened`, `verification_requested`, `verification_reviewed`, `handover_scheduled`, `handover_rescheduled`, `turnover_completed`, `case_cancelled`, `note_added` | Timeline vocabulary |
| `event_visibility` | `participants`, `organization`, `platform_admin` | Controls who can read a case event |
| `notification_type` | `match_suggested`, `claim_status_changed`, `recovery_update`, `invitation_received`, `system_announcement` | In-app notifications only in the baseline |
| `flag_reason` | `spam`, `harassment`, `false_claim`, `privacy`, `prohibited_item`, `other` | Report flag categories |
| `flag_status` | `open`, `reviewing`, `resolved`, `dismissed` | `resolved`, `dismissed` are terminal |

## 4. Relationship blueprint

```mermaid
erDiagram
    profiles ||--o{ organizations : "creates / verifies (optional)"
    organizations ||--o{ organizations : "parent of (optional)"
    profiles ||--o{ organization_members : joins
    organizations ||--o{ organization_members : has
    organizations ||--o{ organization_invitations : issues
    profiles ||--o{ organization_invitations : "invites / accepts (optional)"
    item_categories ||--o{ lost_reports : classifies
    item_categories ||--o{ found_reports : classifies
    profiles ||--o{ lost_reports : owns
    organizations |o--o{ lost_reports : "linked organization (optional)"
    profiles ||--o{ found_reports : reports
    organizations |o--o{ found_reports : "custodian (optional)"
    lost_reports ||--o{ item_matches : compared_in
    found_reports ||--o{ item_matches : compared_in
    found_reports ||--o{ recovery_claims : receives
    profiles ||--o{ recovery_claims : submits
    lost_reports |o--o{ recovery_claims : "optional link"
    recovery_claims ||--o| recovery_cases : produces
    found_reports ||--o{ recovery_cases : concerns
    profiles ||--o{ recovery_cases : claimant
    profiles |o--o{ recovery_cases : "assigned handler (optional)"
    organizations |o--o{ recovery_cases : handles
    recovery_cases ||--o{ recovery_events : timeline
    recovery_cases ||--o| turnover_records : closes_with
    profiles ||--o{ turnover_records : "releases / receives / witnesses"
    profiles ||--o{ notifications : receives
    profiles ||--o{ report_flags : "reports / reviews (optional)"
    lost_reports |o--o{ report_flags : "flagged (one target)"
    found_reports |o--o{ report_flags : "flagged (one target)"
    organizations |o--o{ report_flags : "flagged (one target)"
    profiles |o--o{ report_flags : "flagged profile (one target)"
    profiles |o--o{ audit_logs : "actor (optional)"
    organizations |o--o{ audit_logs : "scope (optional)"
```

Cardinality notes:

- A profile has at most one membership per organization (`UNIQUE (organization_id, profile_id)`), but may belong to several organizations.
- An approved claim creates exactly one recovery case. A recovery case has exactly one turnover record when completed.
- A found report may receive several claims, but at most one may be `approved`.
- A report flag has exactly one target: one report, one organization, or one profile.

## 5. Table specifications

### 5.1 `profiles`

- **Purpose:** Application-side identity for a Supabase Auth user, including display name, platform role, and account state.
- **Primary key:** `id uuid` — also the foreign key to `auth.users(id)`.
- **Foreign keys:** `id → auth.users(id) ON DELETE CASCADE` (managed schema).
- **Required columns:**
  - `id uuid` — PK; no separate default; set from `auth.users.id`.
  - `display_name text` — trimmed length 2–80.
  - `platform_role platform_role NOT NULL DEFAULT 'citizen'`.
  - `account_status account_status NOT NULL DEFAULT 'active'`.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `phone text` — optional contact number in E.164 form (`^\+[1-9]\d{7,14}$`); never public.
  - `avatar_path text` — optional Storage path that must start with `avatars/<id>/`; never accepts an external URL.
- **Relationships:** One-to-one with `auth.users`. One-to-many with `lost_reports`, `found_reports`, `recovery_claims`, `organization_members`, `organization_invitations`, `notifications`, `recovery_cases.assigned_to`, `recovery_events.actor_id`, `turnover_records`, `report_flags`, and `audit_logs`. Optional creator/verifier of organizations.
- **Access permissions:**
  - No anonymous access.
  - Authenticated users may select their own row and update only `display_name`, `phone`, and `avatar_path`.
  - `platform_role` and `account_status` cannot be updated by the row owner. Only audited `super_administrator` RPCs can change them, with a guard against removing the last active super administrator.
  - Organization members read a directory view limited to `display_name`, organization role, and join date. Phone is not exposed there.
  - Profile creation happens through an `auth.users` trigger that inserts only safe defaults. Registration metadata never sets `platform_role`.
- **Sensitive information:** Phone number, platform role, account status, and any future identity contact data. Display name is personal data even when shown to organization reviewers.
- **Validation rules:** `display_name` 2–80 characters after trimming; `phone` E.164 check when present; `avatar_path` prefix check against `id`; `updated_at` trigger; role/status transitions only through RPC; no client `DELETE`.
- **Indexes:** PK only; partial index on `(platform_role) WHERE account_status = 'active'` for admin directory queries.

### 5.2 `organizations`

- **Purpose:** Participating institution: barangay, municipal or provincial LGU, school, transport operator, or business.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `parent_organization_id → organizations(id) ON DELETE RESTRICT` (optional); `verified_by → profiles(id) ON DELETE SET NULL` (optional); `created_by → profiles(id) ON DELETE SET NULL` (optional).
- **Required columns:**
  - `id uuid` — PK.
  - `name text` — trimmed length 2–160.
  - `slug text` — unique; lowercase kebab-case, 3–60 characters.
  - `type organization_type NOT NULL`.
  - `status organization_status NOT NULL DEFAULT 'pending_verification'`.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `parent_organization_id uuid` — optional parent in the same or a higher-level institution hierarchy.
  - `psgc_code text` — optional official Philippine Standard Geographic Code; digits only, 9–10 characters; no invented values.
  - `address_public text` — official office address for public display, maximum 300 characters.
  - `contact_email text` — official organization email, maximum 254 characters, basic format check.
  - `contact_phone text` — official office number, maximum 32 characters after trim.
  - `description text` — public organization description, maximum 1,000 characters.
  - `verified_at timestamptz` — required when `status = 'verified'`; otherwise null.
  - `verified_by uuid` — verifier profile; required when `status = 'verified'`; otherwise null.
  - `created_by uuid` — creator profile.
- **Relationships:** Self-referencing parent/children. One-to-many with `organization_members`, `organization_invitations`, `lost_reports`, `found_reports` (custodian), `recovery_cases`, `turnover_records`, `report_flags`, and `audit_logs`.
- **Access permissions:**
  - Anonymous and authenticated public discovery reads a `public_organizations` view for `status = 'verified'`, exposing only `id`, `name`, `slug`, `type`, `parent_organization_id`, `address_public`, `contact_email`, `contact_phone`, and `description`.
  - Active members may read their own organization row. Organization administrators may update public profile fields only.
  - `type`, `status`, `verified_at`, `verified_by`, and `slug` after creation are protected. Verification, suspension, and archiving use audited RPCs.
  - No direct client insert. Organization creation uses `create_organization` (platform administrator) or a later reviewed onboarding function.
- **Sensitive information:** Verification state and verifier identity; official contact details are public only if the organization is verified. Never store verification documents or personal IDs in this table.
- **Validation rules:** Slug format `^[a-z0-9]+(?:-[a-z0-9]+)*$`; parent cannot equal self and no cycles (trigger, depth limit 3); parent must be `verified`; status transitions `pending_verification → verified | archived`, `verified → suspended | archived`, `suspended → verified | archived`, `archived` terminal. `verified` requires both `verified_at` and `verified_by`; non-verified statuses require both null. Contact email basic check when present. `updated_at` trigger.
- **Indexes:** Unique `slug`; `(type, status)`; `(parent_organization_id)`; partial `(status) WHERE status = 'verified'`.

### 5.3 `organization_members`

- **Purpose:** Active or historical membership connecting a profile to an organization with an organization-scoped role.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `organization_id → organizations(id) ON DELETE CASCADE`; `profile_id → profiles(id) ON DELETE CASCADE`; `invited_by → profiles(id) ON DELETE SET NULL` (optional).
- **Required columns:**
  - `id uuid` — PK.
  - `organization_id uuid NOT NULL`.
  - `profile_id uuid NOT NULL`.
  - `role organization_role NOT NULL`.
  - `status membership_status NOT NULL DEFAULT 'active'`.
  - `joined_at timestamptz NOT NULL DEFAULT now()`.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `invited_by uuid` — inviter profile who created the invitation.
  - `removed_at timestamptz` — required only when `status = 'removed'`.
- **Relationships:** Belongs to one organization and one profile. No direct foreign keys from reports; report ownership uses profile IDs, and organization control comes from active memberships plus report organization columns.
- **Access permissions:**
  - No anonymous access.
  - A user can read their own membership rows.
  - Active members of an organization can read a directory view for that organization containing `display_name`, `role`, `status`, and `joined_at`.
  - All writes go through restricted RPCs: invitation acceptance, role change, suspension, removal, and founding administrator assignment. Clients cannot insert or update rows directly.
  - Platform administrators can read memberships for oversight through an admin view; routine changes still require audit.
- **Sensitive information:** Staff roster, roles, and membership status. Directory views must not expose phone numbers or invitation metadata.
- **Validation rules:** `UNIQUE (organization_id, profile_id)`. At least one `active` `organization_administrator` must remain for every non-archived organization; removal, suspension, or demotion of the last active administrator is rejected. Only an active organization administrator (or a platform oversight RPC) can change roles. Invitation acceptance may set a role only from an unexpired invitation. `status = 'removed'` requires `removed_at`; other statuses require `removed_at IS NULL`. `updated_at` trigger.
- **Indexes:** Unique `(organization_id, profile_id)`; `(profile_id, status)`; `(organization_id, role) WHERE status = 'active'`.

### 5.4 `organization_invitations`

- **Purpose:** Time-limited, token-based invitations to join an organization with a specific organization role.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `organization_id → organizations(id) ON DELETE CASCADE`; `invited_by → profiles(id) ON DELETE SET NULL` (optional); `accepted_by → profiles(id) ON DELETE SET NULL` (optional).
- **Required columns:**
  - `id uuid` — PK.
  - `organization_id uuid NOT NULL`.
  - `email text NOT NULL` — normalized lowercase invitee email, length ≤254.
  - `role organization_role NOT NULL` — role to grant on acceptance.
  - `token_hash text NOT NULL` — SHA-256 hex of a random 32-byte token (`^[0-9a-f]{64}$`), unique.
  - `status invitation_status NOT NULL DEFAULT 'pending'`.
  - `expires_at timestamptz NOT NULL` — default 72 hours after creation.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `invited_by uuid` — inviter profile; set by RPC.
  - `accepted_by uuid` — profile who accepted; required when `status = 'accepted'`.
  - `accepted_at timestamptz` — required when `status = 'accepted'`.
  - `revoked_at timestamptz` — required when `status = 'revoked'`.
- **Relationships:** Belongs to an organization and an inviter. Acceptance creates one `organization_members` row for `accepted_by` with the invitation role.
- **Access permissions:**
  - No anonymous access and no direct table writes by clients.
  - Organization administrators read a safe invitation view for their own organization; it excludes `token_hash`.
  - `create_organization_invitation` returns the raw one-time link/token to the inviter for delivery; the raw token is never stored or readable later. The baseline has no automatic email delivery.
  - Acceptance uses `accept_organization_invitation(raw_token)`; the caller must be authenticated, email-verified, and have an email matching `email`. Raw token comparison is constant-time against `token_hash`.
  - Platform administrators may read safe invitation metadata for oversight; they cannot accept on behalf of a user.
- **Sensitive information:** Invitee email, token hash, inviter identity. Raw tokens must never be logged, stored, placed in analytics, or returned by list queries.
- **Validation rules:** `email = lower(email)` and basic email format; `expires_at > created_at`; one pending invitation per `(organization_id, lower(email))` via partial unique index; a pending invitation cannot exist for an existing active member; role cannot exceed the inviter's authority (only organization administrators invite); organization must be `pending_verification` or `verified`; suspended/archived organizations cannot invite. On acceptance: token exists, hash matches, `status = 'pending'`, `expires_at > now()`, email matches `auth.email()`, organization status allows membership, no existing membership conflict. On success: insert membership, set `accepted_by`, `accepted_at`, `status = 'accepted'`, write audit event, all in one transaction. Expired or revoked tokens fail safely. Status is never set back to pending.
- **Indexes:** Unique `token_hash`; unique partial `(organization_id, lower(email)) WHERE status = 'pending'`; `(organization_id, status)`; `(expires_at) WHERE status = 'pending'`.

### 5.5 `item_categories`

- **Purpose:** Shared, admin-managed taxonomy for lost and found items, including a default visibility policy for sensitive categories.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** None.
- **Required columns:**
  - `id uuid` — PK.
  - `slug text NOT NULL` — unique lowercase kebab-case, 2–40 characters.
  - `name text NOT NULL` — unique display name, 2–60 characters.
  - `default_visibility report_visibility NOT NULL DEFAULT 'public'`.
  - `is_active boolean NOT NULL DEFAULT true`.
  - `sort_order smallint NOT NULL DEFAULT 0` — check range 0–999.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `description text` — maximum 300 characters.
  - `icon_key text` — optional frontend icon key, maximum 40 characters; unknown keys fall back to a generic icon.
- **Relationships:** One-to-many with `lost_reports` and `found_reports`.
- **Access permissions:**
  - Read-only for `anon` and `authenticated` through `public_item_categories`, which exposes active categories only.
  - Platform administrators create/update categories through an audited RPC. Super administrators may deactivate or rename; hard delete is blocked when referenced (`ON DELETE RESTRICT`) and is not exposed through the API.
- **Sensitive information:** None expected. Descriptions must not include personal data.
- **Validation rules:** Slug regex `^[a-z0-9]+(?:-[a-z0-9]+)*$`; `name` and `slug` unique; `is_active = false` hides the category from new reports but leaves existing reports intact; a report in a category with `default_visibility = 'private'` must have `visibility = 'private'` (trigger on report insert/update); `updated_at` trigger. The initial seed set is reviewed in Phase 2 and is aligned with the 12 Phase 1 UI categories: mobile phones and electronics, wallets and money, bags and luggage, identification cards and documents, keys, jewelry and accessories, clothing, books and school supplies, vehicles and accessories, personal belongings, pets and animals, and other items. Categories for IDs and documents must default to `private`.
- **Indexes:** Unique `slug`; unique `name`; `(is_active, sort_order)`.

### 5.6 `lost_reports`

- **Purpose:** A report describing an item a person lost, used for discovery, matching, and claim linkage.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `owner_id → profiles(id) ON DELETE RESTRICT`; `category_id → item_categories(id) ON DELETE RESTRICT`; `organization_id → organizations(id) ON DELETE SET NULL` (optional).
- **Required columns:**
  - `id uuid` — PK.
  - `reference_code text NOT NULL` — unique `LST-YYYY-XXXXXX`.
  - `owner_id uuid NOT NULL` — profile who owns the report.
  - `category_id uuid NOT NULL`.
  - `title text NOT NULL` — 5–120 characters.
  - `description text NOT NULL` — public description, 20–2,000 characters.
  - `lost_from_at timestamptz NOT NULL` — start of the loss window; not more than 5 minutes in the future.
  - `public_location text NOT NULL` — coarse public area (for example, barangay or landmark), 3–120 characters. Never an exact home or hand-over address.
  - `status lost_report_status NOT NULL DEFAULT 'open'`.
  - `visibility report_visibility NOT NULL DEFAULT 'public'`.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `lost_to_at timestamptz` — end of the loss window; must be null or between `lost_from_at` and `now() + 5 minutes`.
  - `private_location_note text` — exact details for authorized reviewers, maximum 2,000 characters; never public.
  - `private_details text` — unique marks or serial details for reviewers, maximum 2,000 characters; never public.
  - `organization_id uuid` — optional organization filing or assisting with the report.
  - `published_at timestamptz` — set when a public report first becomes publicly visible; null for private reports.
  - `closed_at timestamptz` — required for `recovered`, `closed`, and `withdrawn`; null otherwise.
- **Relationships:** Belongs to one owner, one category, and optionally one organization. One-to-many with `item_matches`. Optional link from `recovery_claims` and `recovery_cases`.
- **Access permissions:**
  - Public discovery uses `public_lost_reports`: only rows with `visibility = 'public'` and `status IN ('open', 'matched', 'claim_pending')`. It exposes safe fields only (`id`, `reference_code`, `category_id`, `category_name`, `title`, `description`, `lost_from_at`, `lost_to_at`, `public_location`, `status`, `created_at`, `published_at`) and never `owner_id`, `organization_id`, `private_location_note`, or `private_details`.
  - Owners read and edit their own reports through validated services/RPCs. Editing content is allowed while status is `open` or `matched`; owners may withdraw through `update_lost_report_status`.
  - Active organization staff and managers may read and update non-protected fields for reports linked to their verified organization. Organization administrators have the same access plus oversight of status changes through RPCs.
  - Status changes, publication, and closure use restricted RPCs; clients cannot set `reference_code`, `owner_id`, `published_at`, or `closed_at` directly.
  - Platform administrators read for moderation only. No anonymous writes.
- **Sensitive information:** `private_location_note`, `private_details`, owner identity, and organization link. Public `title`, `description`, and `public_location` must not contain serial numbers, ID numbers, or exact addresses; the form gives explicit guidance and content can be flagged.
- **Validation rules:**
  - Category must be active when a report is created.
  - If category `default_visibility = 'private'`, then `visibility` must be `private`.
  - `lost_to_at IS NULL OR (lost_to_at >= lost_from_at AND lost_to_at <= now() + interval '5 minutes')`.
  - `lost_from_at <= now() + interval '5 minutes'`.
  - `closed_at` null unless status is terminal; required for terminal statuses.
  - Allowed status transitions: `open → matched | claim_pending | recovered | closed | withdrawn`; `matched → open | claim_pending | recovered | closed | withdrawn`; `claim_pending → matched | recovered | closed | withdrawn`; `recovered`, `closed`, `withdrawn` terminal.
  - An owner cannot have `visibility = 'private'` changed to `public` after a claim is submitted without reviewer confirmation (RPC rule); a private report never gets a `published_at`.
  - Maximum five active lost reports per profile per 24 hours (rate limit in RPC; abuse control, configurable).
- **Indexes:** Unique `reference_code`; `(visibility, status, category_id, lost_from_at DESC)`; `(owner_id, created_at DESC)`; `(organization_id, status)`; `(status, closed_at)` for retention jobs. Full-text or trigram search indexes are evaluated in Phase 2 after real query patterns exist.

### 5.7 `found_reports`

- **Purpose:** A report describing a found item, who holds it, and how its owner can safely recover it.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `finder_id → profiles(id) ON DELETE RESTRICT`; `category_id → item_categories(id) ON DELETE RESTRICT`; `custodian_organization_id → organizations(id) ON DELETE SET NULL` (optional).
- **Required columns:**
  - `id uuid` — PK.
  - `reference_code text NOT NULL` — unique `FND-YYYY-XXXXXX`.
  - `finder_id uuid NOT NULL` — profile that registered the find (a person or organization staff member).
  - `category_id uuid NOT NULL`.
  - `title text NOT NULL` — 5–120 characters.
  - `description text NOT NULL` — public description, 20–2,000 characters.
  - `found_from_at timestamptz NOT NULL` — start of the finding window; not more than 5 minutes in the future.
  - `public_location text NOT NULL` — coarse public area, 3–120 characters. Never the exact hand-over point.
  - `status found_report_status NOT NULL DEFAULT 'open'`.
  - `visibility report_visibility NOT NULL DEFAULT 'public'`.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `found_to_at timestamptz` — end of the finding window; must be null or between `found_from_at` and `now() + 5 minutes`.
  - `private_location_note text` — exact custody or hand-over location for authorized people, maximum 2,000 characters; never public.
  - `private_details text` — custody notes or identifying details for reviewers, maximum 2,000 characters; never public.
  - `custodian_organization_id uuid` — verified organization holding the item; null for personal custody.
  - `published_at timestamptz` — set when a public report first becomes publicly visible; null for private reports.
  - `closed_at timestamptz` — required for `returned`, `disposed`, and `withdrawn`; null otherwise.
- **Relationships:** Belongs to one finder, one category, and optionally one custodian organization. One-to-many with `item_matches`, `recovery_claims`, and `recovery_cases`. One report may have at most one approved claim and one completed recovery.
- **Access permissions:**
  - Public discovery uses `public_found_reports`: only rows with `visibility = 'public'` and `status IN ('open', 'in_custody', 'claim_pending')`. It exposes safe fields only (`id`, `reference_code`, `category_id`, `category_name`, `title`, `description`, `found_from_at`, `found_to_at`, `public_location`, `status`, `custodian_organization_id`, `custodian_organization_name`, `created_at`, `published_at`). The custodian organization name appears only when the organization is verified. It never exposes `finder_id`, `private_location_note`, `private_details`, or contact details.
  - Personal finders read and update their own reports while allowed by status. Active staff and managers of the custodian organization may read and update linked reports; managers and administrators coordinate claims and hand-overs.
  - Status changes, custody assignment, publication, and closure use restricted RPCs. Clients cannot set `reference_code`, `finder_id`, `published_at`, or `closed_at` directly.
  - Platform administrators read for moderation only. No anonymous writes.
- **Sensitive information:** `private_location_note` (exact hand-over place), `private_details`, finder identity, and custodian organization link before verification. Public fields must be coarse and must not reveal the exact location or identifying marks.
- **Validation rules:**
  - Category must be active at creation. Sensitive category forces `visibility = 'private'`.
  - `found_to_at` check mirrors `lost_to_at`.
  - If `custodian_organization_id` is set, the finder must have an active staff/manager/administrator membership in that organization, and the organization must be verified before status becomes `in_custody`, `claim_pending`, or before a recovery case opens.
  - `closed_at` null unless terminal; required for terminal statuses.
  - Allowed status transitions: `open → in_custody | claim_pending | returned | disposed | withdrawn`; `in_custody → claim_pending | returned | disposed | withdrawn`; `claim_pending → in_custody | returned | withdrawn`; `returned`, `disposed`, `withdrawn` terminal.
  - A found report cannot be marked `returned` or `disposed` while an approved case is open, except through the `complete_turnover` RPC.
  - Maximum five active found reports per profile per 24 hours (RPC rate limit, configurable).
- **Indexes:** Unique `reference_code`; `(visibility, status, category_id, found_from_at DESC)`; `(finder_id, created_at DESC)`; `(custodian_organization_id, status)`; `(status, closed_at)`.

### 5.8 `item_matches`

- **Purpose:** A suggested or reviewed link between a lost report and a found report.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `lost_report_id → lost_reports(id) ON DELETE CASCADE`; `found_report_id → found_reports(id) ON DELETE CASCADE`; `reviewed_by → profiles(id) ON DELETE SET NULL` (optional).
- **Required columns:**
  - `id uuid` — PK.
  - `lost_report_id uuid NOT NULL`.
  - `found_report_id uuid NOT NULL`.
  - `status match_status NOT NULL DEFAULT 'suggested'`.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `score numeric(5,2)` — internal score from 0 to 100; null until a matching function computes it.
  - `reason_summary text` — safe reviewer-facing explanation, maximum 500 characters; must not quote private details or verification answers.
  - `reviewed_by uuid` — reviewer profile.
  - `reviewed_at timestamptz` — required for `reviewing`, `confirmed`, and `dismissed`.
- **Relationships:** Belongs to one lost report and one found report. Reviewers are profiles. No direct claim link; claims reference the found report and optionally the claimant's lost report.
- **Access permissions:**
  - No anonymous access and no public listing.
  - Read: owner of the linked lost report (own-report projections only), finder of the linked found report, active staff and above of the custodian organization, and platform administrators for moderation.
  - Insert/delete: only the matching job or a security-definer matching function. Clients cannot insert, delete, or set `score`.
  - Update: a custodian organization manager/administrator or platform administrator reviews through RPC. The lost-report owner may dismiss a suggestion for their own lost report through an RPC. `confirmed` requires reviewer authority.
- **Sensitive information:** Match score, reason summary, reviewer identity, and the implied relationship between two reports. A match must never expose private verification answers or exact locations.
- **Validation rules:** `UNIQUE (lost_report_id, found_report_id)`; both reports must not be in withdrawn/closed/disposed/returned states; `score` between 0 and 100 when present; `reason_summary` ≤500 characters; status transitions `suggested → reviewing | confirmed | dismissed | expired`; `reviewing → confirmed | dismissed | expired`; terminal statuses are `confirmed`, `dismissed`, `expired`. `reviewed_by` and `reviewed_at` are set for `reviewing`, `confirmed`, and `dismissed`; expired by a system job may leave `reviewed_by` null. Reviewer must not be the claimant on a later claim for the same found report; enforced in claim submission and review RPCs.
- **Indexes:** Unique `(lost_report_id, found_report_id)`; `(found_report_id, status)`; `(lost_report_id, status)`; `(status, updated_at)` for expiry jobs.

### 5.9 `recovery_claims`

- **Purpose:** A citizen's ownership claim and private verification answers for a found report.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `found_report_id → found_reports(id) ON DELETE RESTRICT`; `claimant_id → profiles(id) ON DELETE RESTRICT`; `lost_report_id → lost_reports(id) ON DELETE SET NULL` (optional); `reviewed_by → profiles(id) ON DELETE SET NULL` (optional).
- **Required columns:**
  - `id uuid` — PK.
  - `claim_code text NOT NULL` — unique `CLM-YYYY-XXXXXX`.
  - `found_report_id uuid NOT NULL`.
  - `claimant_id uuid NOT NULL`.
  - `verification_answers jsonb NOT NULL` — restricted object of answers to the claim's verification prompts. Default `'{}'::jsonb` is not used; the RPC requires a non-empty object.
  - `status claim_status NOT NULL DEFAULT 'submitted'`.
  - `submitted_at timestamptz NOT NULL DEFAULT now()`.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `lost_report_id uuid` — optional link to the claimant's own lost report.
  - `claim_note text` — optional message to the reviewer, maximum 1,000 characters; confidential, not public.
  - `reviewed_by uuid` — reviewer; must not equal `claimant_id`.
  - `reviewed_at timestamptz` — required when status is `under_review`, `needs_info`, `approved`, or `rejected`.
  - `decision_reason text` — claimant-facing reason, maximum 1,000 characters; required for `needs_info` and `rejected`.
- **Relationships:** Belongs to one found report and one claimant; optionally links to one lost report. At most one claim becomes `approved` and produces one `recovery_cases` row. Reviewer is a profile.
- **Access permissions:**
  - No anonymous access. Direct table `SELECT` is not granted to `authenticated` for this table; safe projections are exposed through views or RPCs.
  - Claimants read their own claims through `my_recovery_claims` (safe fields, excluding `verification_answers`). Custodian organization managers and administrators read claims for their organization's found reports through `organization_recovery_claims` (safe fields, excluding answers). Platform administrators read escalated claims through a platform view.
  - `verification_answers` is revoked at column level from `anon` and `authenticated`. It is returned only by `get_claim_verification(p_claim_id)`, which checks claimant/reviewer/platform authority, rejects if the caller is the claimant's own reviewer conflict, and writes an audit event `claim.verification_viewed`.
  - Insert through `submit_claim` only. Status changes through `review_claim` or `withdraw_claim`. No client update or delete on the table.
- **Sensitive information:** `verification_answers` is the most sensitive field in the platform. `claim_note` and `decision_reason` may contain personal data. Claimant identity, reviewer identity, and the existence of a claim are confidential until a recovery is completed.
- **Validation rules:**
  - `verification_answers` must be a JSON object, contain 1–10 keys, with string values of at most 300 characters after trim; total `octet_length(verification_answers::text) <= 4096`; no HTML is accepted (the server stores plain text values only). Keys must match a server-defined prompt template; unknown keys are rejected.
  - Partial unique index prevents more than one active claim per `(found_report_id, claimant_id)` where status is in `('submitted', 'under_review', 'needs_info', 'approved')`; a second approved claim for the same found report is also blocked by a partial unique index on `(found_report_id) WHERE status = 'approved'`.
  - Claimant cannot be the finder of the found report. Reviewer cannot be the claimant. Reviewer must be an active manager/administrator of the custodian organization or an authorized platform operator with an audit reason.
  - Found report must not be in `returned`, `disposed`, or `withdrawn`; visibility does not block a claim when the claimant has a valid reference or a match, but public discovery never reveals private reports.
  - Allowed transitions: `submitted → under_review | withdrawn | expired`; `under_review → needs_info | approved | rejected | withdrawn`; `needs_info → under_review | withdrawn | expired`; terminal: `approved`, `rejected`, `withdrawn`, `expired`.
  - Approval runs in one transaction: set claim `approved`; create `recovery_cases`; append `case_opened` event; set found report status to `claim_pending` (and lost report to `claim_pending` when linked); notify claimant; write audit event. Other active claims for the same found report are rejected with reason "Item assigned to another claim" or marked expired according to policy, also audited.
  - On approval, `reviewed_by` and `reviewed_at` are required. `decision_reason` is required for `needs_info` and `rejected`.
- **Indexes:** Unique `claim_code`; `(found_report_id, status)`; `(claimant_id, created_at DESC)`; unique partial `(found_report_id, claimant_id) WHERE status IN ('submitted', 'under_review', 'needs_info', 'approved')`; unique partial `(found_report_id) WHERE status = 'approved'`.

### 5.10 `recovery_cases`

- **Purpose:** The coordination record created when a claim is approved, tracking scheduling, assignment, and closure until turnover.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `claim_id → recovery_claims(id) ON DELETE RESTRICT`; `found_report_id → found_reports(id) ON DELETE RESTRICT`; `claimant_id → profiles(id) ON DELETE RESTRICT`; `lost_report_id → lost_reports(id) ON DELETE SET NULL` (optional); `organization_id → organizations(id) ON DELETE SET NULL` (optional custodian); `assigned_to → profiles(id) ON DELETE SET NULL` (optional handler).
- **Required columns:**
  - `id uuid` — PK.
  - `case_code text NOT NULL` — unique `RCV-YYYY-XXXXXX`.
  - `claim_id uuid NOT NULL` — unique; one case per claim.
  - `found_report_id uuid NOT NULL` — copied from the claim; immutable.
  - `claimant_id uuid NOT NULL` — copied from the claim; immutable.
  - `status recovery_case_status NOT NULL DEFAULT 'open'`.
  - `opened_at timestamptz NOT NULL DEFAULT now()`.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `lost_report_id uuid` — copied from the claim when present.
  - `organization_id uuid` — custodian organization handling the case; required when the found report has a custodian organization.
  - `assigned_to uuid` — responsible staff member; required before `awaiting_turnover` and `completed`.
  - `scheduled_for timestamptz` — hand-over appointment; required for `scheduled` and `awaiting_turnover`.
  - `closed_at timestamptz` — required for `completed` and `cancelled`; null otherwise.
  - `closure_summary text` — safe summary, maximum 1,000 characters; must not contain verification answers; required when `completed` or `cancelled`.
- **Relationships:** Belongs one-to-one to an approved claim; belongs to a found report, claimant, optional lost report, optional organization, and optional handler. One-to-many with `recovery_events`. One-to-one with `turnover_records`.
- **Access permissions:**
  - No anonymous access and no direct client writes.
  - Claimant reads own cases through `my_recovery_cases` (case code, status, scheduled time, safe organization/handler display, limited closure summary). Exact hand-over location is not stored here.
  - Active members of the assigned organization read cases for that organization; managers and administrators can schedule, reschedule, assign, and cancel through RPCs.
  - Platform administrators read platform-held or escalated cases and perform audited operator actions through RPCs.
  - Created only inside `review_claim` approval or an audited platform fallback. Status changes through `schedule_handover`, `assign_case`, `cancel_case`, and `complete_turnover` only.
- **Sensitive information:** Claimant/handler identity, schedule, and closure summary. Verification answers are never copied into this table. Do not store exact hand-over location here; it belongs in the restricted turnover record or a private RPC.
- **Validation rules:**
  - `UNIQUE (claim_id)`; `claim_id` must reference an `approved` claim; copied report/claimant fields must equal the claim values (trigger/RPC).
  - A case cannot be created if the claim belongs to a found report that is already returned, disposed, or withdrawn, or if the found report is private and the claim was not reviewed.
  - Status transitions: `open → scheduled | cancelled`; `scheduled → awaiting_turnover | open | cancelled`; `awaiting_turnover → completed | scheduled | cancelled`; `completed` and `cancelled` terminal.
  - `scheduled_for` required when `status IN ('scheduled', 'awaiting_turnover')`; `scheduled_for` must not be in the past when scheduling. `assigned_to` required when `status IN ('awaiting_turnover', 'completed')`. `closed_at` and `closure_summary` required for `completed` and `cancelled`; both null otherwise. `completed` also requires a `turnover_records` row; enforced by `complete_turnover` in one transaction.
  - Organization must be verified and active when assigned; handler must be an active member of the organization (manager/administrator or authorized staff) or an authorized platform operator.
- **Indexes:** Unique `case_code`; unique `claim_id`; `(organization_id, status, scheduled_for)`; `(claimant_id, status)`; `(assigned_to, status)`; `(status, scheduled_for)`.

### 5.11 `recovery_events`

- **Purpose:** Append-only timeline of activity and decisions for a recovery case.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `case_id → recovery_cases(id) ON DELETE RESTRICT`; `actor_id → profiles(id) ON DELETE SET NULL` (optional).
- **Required columns:**
  - `id uuid` — PK.
  - `case_id uuid NOT NULL`.
  - `event_type recovery_event_type NOT NULL`.
  - `visibility event_visibility NOT NULL DEFAULT 'participants'`.
  - `summary text NOT NULL` — 3–280 characters; safe wording, no private answers or exact hand-over address.
  - `metadata jsonb NOT NULL DEFAULT '{}'::jsonb` — object, max 2,048 bytes; only non-sensitive identifiers such as previous/new status.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `actor_id uuid` — profile that triggered the event; null for system events.
- **Relationships:** Belongs to one recovery case and optionally one actor profile.
- **Access permissions:**
  - No anonymous access and no client insert, update, or delete.
  - Insert only by security-definer functions/triggers that perform case actions. Update/delete is blocked by RLS, revoked privileges, and an append-only trigger.
  - Read scope: claimant sees `participants` events for their own cases; active organization members see `participants` and `organization` events for their organization's cases; platform administrators see all three visibility levels. Safe timeline views omit sensitive metadata.
- **Sensitive information:** Actor identity, internal notes, metadata. Never store verification answers, raw tokens, full contact details, or exact hand-over locations in `summary` or `metadata`.
- **Validation rules:** `summary` 3–280 trimmed characters; `metadata` must be a JSON object with total size ≤2,048 bytes; no update/delete; `created_at` server-set; `actor_id` null only for system-generated events; visibility cannot be widened after insert (immutable). Event vocabulary:
  - `case_opened` — approval created the case.
  - `verification_requested` — reviewer asked for more information.
  - `verification_reviewed` — reviewer recorded a decision or viewed evidence; details stay in audit logs when needed.
  - `handover_scheduled` / `handover_rescheduled` — schedule changed.
  - `turnover_completed` — hand-over recorded.
  - `case_cancelled` — case closed without recovery.
  - `note_added` — safe note; no private evidence.
- **Indexes:** `(case_id, created_at ASC)`; `(case_id, visibility)`; `(actor_id, created_at DESC)`.

### 5.12 `turnover_records`

- **Purpose:** Immutable digital proof that an item was released to its verified claimant by an accountable handler.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `case_id → recovery_cases(id) ON DELETE RESTRICT`; `organization_id → organizations(id) ON DELETE SET NULL` (optional); `released_by_profile_id → profiles(id) ON DELETE RESTRICT`; `received_by_profile_id → profiles(id) ON DELETE RESTRICT`; `witness_profile_id → profiles(id) ON DELETE SET NULL` (optional).
- **Required columns:**
  - `id uuid` — PK.
  - `turnover_code text NOT NULL` — unique `TUR-YYYY-XXXXXX`.
  - `case_id uuid NOT NULL` — unique; one turnover per case.
  - `released_by_profile_id uuid NOT NULL` — handler who released the item.
  - `received_by_profile_id uuid NOT NULL` — claimant who received the item; must equal `recovery_cases.claimant_id`.
  - `handed_over_at timestamptz NOT NULL` — actual hand-over time.
  - `receiver_acknowledged_at timestamptz NOT NULL` — acknowledgement captured when the claimant confirms receipt.
  - `handover_location text NOT NULL` — exact location for the record, 3–300 characters; restricted, never public.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `organization_id uuid` — custodian organization, copied from the case when present.
  - `witness_profile_id uuid` — optional witness; must not be the receiver.
  - `notes text` — safe hand-over notes, maximum 1,000 characters; no verification answers.
- **Relationships:** One-to-one with a completed `recovery_cases` row; belongs to releasing profile, receiving profile, optional witness profile, and optional organization.
- **Access permissions:**
  - No anonymous access and no direct client insert/update/delete.
  - Insert only through `complete_turnover`, in the same transaction that closes the case, updates report statuses, appends a `turnover_completed` event, and writes an audit event.
  - Read: the claimant via `my_turnover_records` (safe fields plus their own hand-over details); active members of the responsible organization via an organization view; platform administrators via an admin view. Public views never include turnover records.
  - Records are immutable. Corrections require a documented platform exception flow with an audit event; no update or delete grant exists in the baseline.
- **Sensitive information:** Exact hand-over location, releaser/receiver/witness identities, notes, and the link between a claimant and a recovered item.
- **Validation rules:**
  - `UNIQUE (case_id)` and `UNIQUE (turnover_code)`.
  - Case must be in `awaiting_turnover`; `received_by_profile_id = case.claimant_id`; `released_by_profile_id` must be the case handler, an authorized manager/administrator of the responsible organization, or an authorized platform operator; releaser and receiver must differ; witness, when present, must differ from receiver.
  - `handed_over_at` must be within 24 hours of server time at insert and not more than 5 minutes in the future; `receiver_acknowledged_at` must satisfy `handed_over_at <= receiver_acknowledged_at <= now() + interval '5 minutes'`.
  - `notes` ≤1,000 characters; must not contain `verification_answers`.
  - On insert: case → `completed` with `closed_at = handed_over_at` and safe `closure_summary`; found report → `returned` with `closed_at = handed_over_at`; linked lost report → `recovered`; event + audit + claimant notification. All in one transaction.
- **Indexes:** Unique `turnover_code`; unique `case_id`; `(received_by_profile_id, handed_over_at DESC)`; `(organization_id, handed_over_at DESC)`.

### 5.13 `notifications`

- **Purpose:** In-app updates for a recipient about matches, claims, recovery events, invitations, or platform notices.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `recipient_id → profiles(id) ON DELETE CASCADE`.
- **Required columns:**
  - `id uuid` — PK.
  - `recipient_id uuid NOT NULL`.
  - `type notification_type NOT NULL`.
  - `title text NOT NULL` — 1–120 characters.
  - `body text NOT NULL` — 1–500 characters.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `link_to text` — internal relative route starting with one `/` and never `//`; maximum 300 characters; no external URLs and no query strings containing sensitive values.
  - `read_at timestamptz` — set when the recipient marks the notification read; must be null or ≥ `created_at`.
- **Relationships:** Belongs to one recipient profile.
- **Access permissions:**
  - No anonymous access and no client insert. Security-definer functions and trusted server jobs create notifications.
  - A recipient reads, marks read, or deletes only their own notifications. Other columns are not editable. Platform administrators do not get blanket read access; a documented support workflow is required if this changes.
- **Sensitive information:** Notification content can reveal claim or case activity. Never include verification answers, exact hand-over locations, raw tokens, full email addresses, or reviewer identity unless necessary. `link_to` must point to an authenticated page and must not contain secret parameters.
- **Validation rules:** title 1–120, body 1–500; `link_to` regex `^/[^/].*` or `/`; `read_at >= created_at`; insert only by trusted function/server; no client `UPDATE` except setting `read_at` when it was null; retention job deletes read notifications after 180 days and unread notifications after 365 days, unless an account deletion removes them earlier.
- **Indexes:** `(recipient_id, read_at, created_at DESC)`; partial `(recipient_id, created_at DESC) WHERE read_at IS NULL`; `(created_at)` for retention.

### 5.14 `report_flags`

- **Purpose:** Abuse, privacy, or policy reports about exactly one platform target: a lost report, found report, organization, or profile.
- **Primary key:** `id uuid DEFAULT gen_random_uuid()`.
- **Foreign keys:** `reporter_id → profiles(id) ON DELETE SET NULL` (optional at DB level; required by RPC); `lost_report_id → lost_reports(id) ON DELETE CASCADE`; `found_report_id → found_reports(id) ON DELETE CASCADE`; `organization_id → organizations(id) ON DELETE CASCADE`; `profile_id → profiles(id) ON DELETE CASCADE`; `reviewed_by → profiles(id) ON DELETE SET NULL`.
- **Required columns:**
  - `id uuid` — PK.
  - `reason_code flag_reason NOT NULL`.
  - `status flag_status NOT NULL DEFAULT 'open'`.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
  - `updated_at timestamptz NOT NULL DEFAULT now()`.
  - One target must be present; enforced by check: `num_nonnulls(lost_report_id, found_report_id, organization_id, profile_id) = 1`.
- **Optional columns:**
  - `reporter_id uuid` — submitting user; RPC requires `auth.uid()` and sets this value. Nullable only so history survives reporter deletion.
  - `lost_report_id uuid`, `found_report_id uuid`, `organization_id uuid`, `profile_id uuid` — exactly one is set.
  - `details text` — reporter explanation, maximum 1,000 characters; confidential.
  - `reviewed_by uuid` — reviewing platform administrator.
  - `reviewed_at timestamptz` — required once status is no longer `open`.
  - `resolution_note text` — internal decision note, maximum 1,000 characters; required for `resolved` and `dismissed`.
- **Relationships:** Exactly one optional target relationship among lost report, found report, organization, or profile. Optional reporter and reviewer profiles.
- **Access permissions:**
  - No anonymous access.
  - Inserts happen through `submit_report_flag`; the caller must be authenticated and cannot flag their own content. A reporter can read their own flags through a safe view (status and general outcome, no reviewer identity or internal notes).
  - Platform administrators read all flags and resolve/dismiss through a restricted RPC. Organization administrators do not see reporter identities.
  - No client update or delete on the table.
- **Sensitive information:** Reporter identity must never be shown to the reported person or organization. `details` and `resolution_note` may contain personal data and are restricted to platform reviewers and the reporter's own safe view.
- **Validation rules:** Exactly one target; target must exist; reporter cannot flag their own content; details ≤1,000 characters; duplicate open/reviewing flag by the same reporter on the same target is rejected by an RPC check (and a unique index using `COALESCE` over the four target columns plus `reporter_id` with a partial predicate). Status transitions: `open → reviewing | resolved | dismissed`; `reviewing → resolved | dismissed`; terminal: `resolved`, `dismissed`. `reviewed_by` and `reviewed_at` are required when status is `reviewing`, `resolved`, or `dismissed`; `resolution_note` is required for `resolved` and `dismissed`. `updated_at` trigger.
- **Indexes:** `(status, created_at)`; `(reporter_id, created_at DESC)`; indexes on each target foreign key; partial `(status) WHERE status IN ('open', 'reviewing')`.

### 5.15 `audit_logs`

- **Purpose:** Append-only, restricted history of sensitive or administrative actions for accountability and investigation.
- **Primary key:** `id bigint GENERATED ALWAYS AS IDENTITY`.
- **Foreign keys:** `actor_id → profiles(id) ON DELETE SET NULL` (optional); `organization_id → organizations(id) ON DELETE SET NULL` (optional).
- **Required columns:**
  - `id bigint` — PK, identity.
  - `action text NOT NULL` — stable domain action, for example `organization.verified`, `claim.reviewed`, `turnover.completed`, `member.role_changed`, `platform_role.changed`; regex `^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$`.
  - `entity_type text NOT NULL` — stable entity name, for example `recovery_claim`, `organization_member`, `profile`; regex `^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)*$`.
  - `metadata jsonb NOT NULL DEFAULT '{}'::jsonb` — object, maximum 2,048 bytes; changed field names and non-sensitive values only.
  - `created_at timestamptz NOT NULL DEFAULT now()`.
- **Optional columns:**
  - `actor_id uuid` — actor profile; null for trusted system actions.
  - `actor_role text` — role snapshot at the time of the action (`citizen`, `organization_manager`, `platform_administrator`, `super_administrator`, `system`), maximum 40 characters. Snapshot avoids losing context when roles change.
  - `entity_id uuid` — target entity ID; no foreign key because the target type is polymorphic.
  - `organization_id uuid` — organization scope when applicable.
- **Relationships:** Optional actor profile and optional organization scope. `entity_id` is a logical reference, not a foreign key.
- **Access permissions:**
  - No anonymous access. No `INSERT`, `UPDATE`, or `DELETE` privileges for `anon` or `authenticated`.
  - Security-definer functions/triggers owned by the migration role write logs. `service_role` is used only by audited server maintenance and never in the browser.
  - Platform administrators and super administrators read through a restricted read-only view/policy. No API path can update or delete logs. Organization-scoped audit views are deferred until a concrete need is reviewed.
- **Sensitive information:** Actor identity, organization scope, and metadata. Never write passwords, tokens or hashes, verification answers, exact hand-over locations, raw IP addresses, or full request bodies. Metadata should contain field names and previous/new status values, not private content.
- **Validation rules:** Action/entity regex; `metadata` JSON object ≤2,048 bytes; append-only trigger blocks `UPDATE` and `DELETE`; `created_at` server-set; `actor_role` snapshot; transactions that perform high-risk actions must insert the audit row in the same transaction so a failed audit write rolls back the action. Audited action list for Phase 2–4: role changes, organization create/verify/suspend/archive, invitation create/accept/revoke, member role/status changes, claim verification viewed, claim review, case create/schedule/cancel/complete, turnover completed, report flag resolution, platform user suspension, category changes, and account deletion requests.
- **Indexes:** `(created_at DESC)`; `(actor_id, created_at DESC)`; `(entity_type, entity_id, created_at DESC)`; `(organization_id, created_at DESC)`.

## 6. RLS and privilege model

RLS is enabled on every table. Default posture: deny. Migrations must explicitly revoke broad default privileges from `anon` and `authenticated` before granting the narrow access below.

### 6.1 Helper functions (`private` schema, not exposed through PostgREST)

| Function | Returns | Purpose |
| --- | --- | --- |
| `private.current_profile_id()` | `uuid` | `auth.uid()` with an active profile check where needed |
| `private.is_active_profile()` | `boolean` | Profile exists and `account_status = 'active'` |
| `private.current_platform_role()` | `platform_role` | Reads role from `profiles` for the authenticated user, never from JWT metadata |
| `private.is_platform_admin()` | `boolean` | Active profile with `platform_administrator` or `super_administrator` |
| `private.is_super_admin()` | `boolean` | Active profile with `super_administrator` |
| `private.current_org_ids()` | `setof uuid` | Organization IDs with `membership.status = 'active'` for the caller |
| `private.has_org_role(org_id uuid, min_role organization_role)` | `boolean` | Checks active membership in a verified or pending organization with rank ≥ min role |
| `private.is_org_member(org_id uuid)` | `boolean` | Active membership check for read policies |
| `private.owns_lost_report(report_id uuid)` | `boolean` | Ownership check for lost report policies |
| `private.owns_found_report(report_id uuid)` | `boolean` | Finder check for found report policies |
| `private.can_review_claim(claim_id uuid)` | `boolean` | Manager/administrator of the custodian organization, or authorized platform operator, and not the claimant |
| `private.write_audit(...)` | `void` | Restricted insert helper used by RPCs/triggers |

Rules for helpers:

- `SECURITY DEFINER`, `SET search_path = ''`, schema-qualified object names.
- Revoke `EXECUTE` from `PUBLIC`, `anon`; grant only to the roles that need it (`authenticated` where policies call it). Never expose the `private` schema through PostgREST.
- Policies that need to read `organization_members` call a security-definer helper to avoid recursive RLS evaluation.
- Helper results must not be accepted from client parameters except the target resource ID.

### 6.2 Public views

| View | Exposes | Row filter |
| --- | --- | --- |
| `public_lost_reports` | Safe lost report columns and active category name | `visibility = 'public'` and `status IN ('open', 'matched', 'claim_pending')` |
| `public_found_reports` | Safe found report columns, active category name, and verified custodian organization name | `visibility = 'public'` and `status IN ('open', 'in_custody', 'claim_pending')` and custodian is null or verified |
| `public_organizations` | Verified organization public profile fields | `status = 'verified'` |
| `public_item_categories` | Active category fields | `is_active = true` |

View rules:

- Owned by the migration role, read-only, with explicit column lists. Do not use `SELECT *`.
- Grant `SELECT` on views to `anon` and `authenticated`.
- Revoke all direct privileges on base `lost_reports`, `found_reports`, `organizations`, and `item_categories` from `anon`.
- Views that expose public data run with the view owner's privileges so anonymous callers never need base table access. Keep each view narrow, set `security_barrier = true` where supported, and review it whenever an underlying table changes. If a view is later switched to `security_invoker = true`, base RLS and column grants must be re-verified first.
- Public views omit owner/finder IDs, private notes, exact locations, verification answers, contact details, and internal reviewer fields.

### 6.3 Table privilege summary

| Table | `anon` | `authenticated` read scope | Write path |
| --- | --- | --- | --- |
| `profiles` | None | Own row; organization directory view; admin view for platform roles | Column-limited self-update; restricted RPC for role/status |
| `organizations` | Public verified view only | Own organization; admin view | Restricted RPCs; org admin profile update via RPC |
| `organization_members` | None | Own memberships; own organization directory view | Invitation and membership RPCs only |
| `organization_invitations` | None | Safe org-admin or platform view for own/oversight scope | Invitation RPCs only |
| `item_categories` | Public active view only | Public active view | Platform RPC only |
| `lost_reports` | Public view only | Own reports; linked org reports; admin moderation view | Owner/org content update via service/RPC; status RPCs |
| `found_reports` | Public view only | Own reports; custodian org reports; admin moderation view | Finder/org content update via service/RPC; status RPCs |
| `item_matches` | None | Own lost-report matches; custodian org matches; admin view | Matching function; reviewer/dismiss RPCs |
| `recovery_claims` | None | Claimant safe view; org queue safe view; platform view | `submit_claim`, `review_claim`, `withdraw_claim` |
| `recovery_cases` | None | Claimant safe view; org cases; admin view | Case action RPCs only |
| `recovery_events` | None | Filtered by case participation and `visibility` | Append-only through case RPCs/triggers |
| `turnover_records` | None | Claimant safe view; org view; admin view | `complete_turnover` only; immutable |
| `notifications` | None | Own rows | Backend insert; recipient marks read or deletes own |
| `report_flags` | None | Reporter safe view of own flags; platform admin view | `submit_report_flag`, `resolve_report_flag` |
| `audit_logs` | None | Platform admin and super admin read-only view | Security-definer functions and trusted server only; no API mutation |

### 6.4 Restricted RPC catalog (planned)

| RPC | Caller | Writes | Audit |
| --- | --- | --- | --- |
| `submit_claim(p_found_report_id, p_lost_report_id, p_answers, p_note)` | Authenticated citizen/org member | Inserts `recovery_claims`; validates answers, conflict, and rate limit | `claim.submitted` |
| `get_claim_verification(p_claim_id)` | Claimant, authorized reviewer, authorized platform operator | None (read), writes audit | `claim.verification_viewed` |
| `review_claim(p_claim_id, p_decision, p_reason)` | Org manager/admin of custodian org; platform operator with reason | Updates claim, creates case/event on approval, updates reports, notifies claimant | `claim.reviewed`, `recovery_case.opened` |
| `withdraw_claim(p_claim_id)` | Claimant | Updates claim status | `claim.withdrawn` |
| `schedule_handover(p_case_id, p_scheduled_for)` | Org manager/admin; platform operator | Updates case schedule, appends event, notifies | `recovery_case.scheduled` |
| `complete_turnover(p_case_id, p_location, p_notes, p_witness_id)` | Assigned handler/org manager/platform operator | Inserts turnover, closes case/reports, appends event, notifies | `turnover.completed` |
| `cancel_case(p_case_id, p_reason)` | Org manager/admin; platform operator | Updates case, reports, event, notification | `recovery_case.cancelled` |
| `accept_organization_invitation(p_token)` | Authenticated user with matching verified email | Inserts membership, updates invitation | `invitation.accepted`, `member.joined` |
| `create_organization_invitation(p_org_id, p_email, p_role)` | Active org administrator | Inserts invitation with hashed token; returns one-time raw link | `invitation.created` |
| `revoke_organization_invitation(p_invitation_id)` | Active org administrator | Updates invitation | `invitation.revoked` |
| `change_member_role(p_member_id, p_role)` | Active org administrator; super admin break-glass | Updates membership with last-admin guard | `member.role_changed` |
| `submit_report_flag(p_target_type, p_target_id, p_reason, p_details)` | Authenticated user, not owner of target | Inserts flag | `report_flag.submitted` |
| `resolve_report_flag(p_flag_id, p_status, p_resolution_note)` | Platform administrator | Updates flag | `report_flag.resolved` |
| `verify_organization(p_org_id, p_decision, p_note)` | Platform administrator | Updates org status/verifier | `organization.verified` / `organization.suspended` |
| `set_platform_role(p_profile_id, p_role)` | Super administrator | Updates profile role with last-super-admin guard | `platform_role.changed` |
| `update_lost_report_status(...)`, `update_found_report_status(...)` | Owner/finder; org manager+; platform operator | Validates transition, sets closure fields, events | `lost_report.status_changed` / `found_report.status_changed` |
| `create_organization(...)` | Platform administrator | Inserts organization and founding admin invitation | `organization.created` |

All RPCs are `SECURITY DEFINER`, `SET search_path = ''`, validate `auth.uid()` and account status, reject unknown parameters, use row locks where state transitions could race, and raise safe error messages without leaking other users' data. `EXECUTE` is revoked from `PUBLIC` and granted explicitly. None of these functions exists in Phase 1.

## 7. Validation and data-quality rules across tables

- **Email and phone:** Basic format checks in the database; verification of email ownership happens through Supabase Auth. Phone verification, if added, is a later feature.
- **No HTML storage:** Plain text is stored as entered after trimming. React escapes text on output. No `dangerouslySetInnerHTML` is used for user content.
- **No array or JSON bloat:** JSONB is limited to verification answers, event metadata, and audit metadata. Do not place report lists, notifications, or memberships in JSON.
- **Reference code collisions:** Generator retries on unique violation up to five times, then fails the transaction.
- **Case consistency:** Copied case fields are checked against the approved claim; updates to `claim_id`, `found_report_id`, or `claimant_id` are blocked.
- **Race conditions:** `review_claim` locks the claim and found report rows; `complete_turnover` locks the case and claim rows. Partial unique indexes enforce one approved claim and one case per claim even under concurrency.
- **Rate limits:** Report creation, claim submission, invitations, flags, and verification-answer reads can be throttled in RPCs using a small counter table only if abuse data shows the need. Do not add a counter table pre-emptively; use Supabase and function-level limits first.
- **Soft deletion and retention:** Archive organizations and close reports; do not hard-delete history with audit value. Retention jobs run server-side with defined cutoff rules from the security plan.
- **Test data:** Never seed fake citizen identities, fake reports, or fake turnover records into a shared or production project. Use synthetic fixtures only in local tests and label them clearly.

## 8. Proposed migration order for Phase 2

1. Create enums and utility functions (`set_updated_at`, `generate_reference_code`, private helpers).
2. Create `profiles`, `organizations`, `organization_members`, `organization_invitations`, `item_categories` with constraints and indexes.
3. Create `lost_reports`, `found_reports`, `item_matches`.
4. Create `recovery_claims`, `recovery_cases`, `recovery_events`, `turnover_records`.
5. Create `notifications`, `report_flags`, `audit_logs`.
6. Add triggers for timestamps, immutable columns, status transitions, last-admin guards, append-only tables, and profile bootstrap.
7. Enable RLS on all tables and add policies and helper functions.
8. Create public and scoped views; set view ownership and `security_barrier`.
9. Revoke default privileges and grant narrow table, column, view, and function privileges.
10. Add RPCs in dependency order: invitations/membership, reports, matching helpers, claims, cases/turnover, flags, admin actions.
11. Seed only reviewed category rows and a synthetic local test fixture set.
12. Run negative RLS tests before connecting a production project.

No migration in this order has been run in Phase 1.

## 9. Open database decisions for Phase 2

| Decision | Why it matters | Recommended default |
| --- | --- | --- |
| PSGC reference data | Location filters and reporting need consistent codes | Start with nullable, validated free-text codes; import only an official reviewed dataset |
| Category seed list | Sensitive categories must default to private | Review with the project owner before the first migration is applied |
| Retention durations | Legal and operational policy | Use the draft schedule in the security plan until approved |
| Claim verification prompt templates | Answer keys must be stable for validation | Store templates in an admin-managed configuration table only if needed; otherwise keep them in a signed server-side config and a version column on claims if prompts change |
| Matching algorithm | Fairness, explainability, free-tier compute | Use deterministic rule-based scoring first; no AI dependency |
| Audit trigger coverage | Triggers can be bypassed by table owners; RPC-only covers normal API use | Write audit inside every security-definer action plus selected table triggers for defense-in-depth |
| Phone verification | Not required for core recovery | Deferred; email is the identity channel |

## 10. Phase 1 confirmation

- No Supabase project is linked.
- `supabase/migrations/` contains only a README.
- No SQL, migration, seed, or database command has been executed.
- The 12 UI categories exist only as static presentation constants in `src/constants/item-categories.ts`; they are not database rows.
- `.env.example` contains names only; no credentials exist in the repository.
