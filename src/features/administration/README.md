# Administration (planned — Phase 4)

Owns future platform administration views for users, organizations, reports, report flags, and audit logs.

Not implemented in Phase 1. The data contracts include `report_flags` and `audit_logs`. Platform roles are separate from organization roles. Every privileged action must be authorized by backend policy or a restricted function and recorded in the audit trail. No admin route exists and no client-side administrator privilege is created in Phase 1.
