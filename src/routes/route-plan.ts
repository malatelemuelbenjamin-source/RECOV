export type RouteArea = 'public' | 'authentication' | 'citizen' | 'organization' | 'administration';

export type RouteStatus = 'implemented' | 'planned';

export interface RoutePlanItem {
  path: string;
  label: string;
  description: string;
  status: RouteStatus;
  phase: string;
}

export interface RoutePlanGroup {
  area: RouteArea;
  title: string;
  summary: string;
  routes: RoutePlanItem[];
}

/**
 * Future route specification for RECOVPH.
 * Only the "/" route and the not-found fallback are rendered in Phase 0.
 * Planned entries must not be turned into placeholder portals or fake records.
 */
export const routePlan: RoutePlanGroup[] = [
  {
    area: 'public',
    title: 'Public pages',
    summary: 'Open information and, from Phase 2, public discovery of lost and found items.',
    routes: [
      {
        path: '/',
        label: 'Home',
        description: 'Project identity, recovery model, and Phase 0 foundation status.',
        status: 'implemented',
        phase: 'Phase 0',
      },
      {
        path: '/about',
        label: 'About',
        description: 'Mission, scope, and the institutions RECOVPH is designed to connect.',
        status: 'planned',
        phase: 'Phase 2',
      },
      {
        path: '/how-it-works',
        label: 'How it works',
        description: 'Public guide to reporting, matching, ownership checks, and turnover.',
        status: 'planned',
        phase: 'Phase 2',
      },
      {
        path: '/lost-items',
        label: 'Lost items',
        description: 'Search and filter published lost-item reports. Private fields stay hidden.',
        status: 'planned',
        phase: 'Phase 2',
      },
      {
        path: '/found-items',
        label: 'Found items',
        description: 'Search and filter published found-item reports. Exact private locations stay hidden.',
        status: 'planned',
        phase: 'Phase 2',
      },
      {
        path: '/contact',
        label: 'Contact',
        description: 'Public support and data-protection contact information.',
        status: 'planned',
        phase: 'Phase 2',
      },
      {
        path: '/privacy',
        label: 'Privacy notice',
        description: 'Data collected, lawful basis, retention, and citizen rights.',
        status: 'planned',
        phase: 'Phase 2',
      },
      {
        path: '/terms',
        label: 'Terms of use',
        description: 'Acceptable use, institutional responsibilities, and platform rules.',
        status: 'planned',
        phase: 'Phase 2',
      },
    ],
  },
  {
    area: 'authentication',
    title: 'Authentication',
    summary: 'Supabase Auth flows for citizens, organization members, and platform staff.',
    routes: [
      {
        path: '/login',
        label: 'Sign in',
        description: 'Email/password and supported recovery sign-in with safe redirect handling.',
        status: 'planned',
        phase: 'Phase 1',
      },
      {
        path: '/register',
        label: 'Create account',
        description: 'Citizen registration. Organization accounts are created only through invitation.',
        status: 'planned',
        phase: 'Phase 1',
      },
      {
        path: '/forgot-password',
        label: 'Forgot password',
        description: 'Password reset request and recovery callback.',
        status: 'planned',
        phase: 'Phase 1',
      },
    ],
  },
  {
    area: 'citizen',
    title: 'Citizen portal',
    summary: 'Authenticated workspace for reports, claims, notifications, and profile settings.',
    routes: [
      {
        path: '/dashboard',
        label: 'Dashboard',
        description: 'Citizen overview of active reports, claims, and recovery actions.',
        status: 'planned',
        phase: 'Phase 2',
      },
      {
        path: '/my-reports',
        label: 'My reports',
        description: 'Create and manage the signed-in citizen’s lost and found reports.',
        status: 'planned',
        phase: 'Phase 2',
      },
      {
        path: '/my-claims',
        label: 'My claims',
        description: 'Private ownership claims, verification progress, and scheduled turnover.',
        status: 'planned',
        phase: 'Phase 3',
      },
      {
        path: '/notifications',
        label: 'Notifications',
        description: 'In-app updates about matches, claims, and recovery events.',
        status: 'planned',
        phase: 'Phase 2',
      },
      {
        path: '/profile',
        label: 'Profile',
        description: 'Contact details, security settings, privacy choices, and account deletion.',
        status: 'planned',
        phase: 'Phase 1',
      },
    ],
  },
  {
    area: 'organization',
    title: 'Organization portal',
    summary: 'Isolated workspace for barangay, LGU, school, transport, and business members.',
    routes: [
      {
        path: '/organization',
        label: 'Organization overview',
        description: 'Summary of the active organization’s reports, recovery tasks, and activity.',
        status: 'planned',
        phase: 'Phase 4',
      },
      {
        path: '/organization/reports',
        label: 'Organization reports',
        description: 'Review and manage reports linked to the active organization.',
        status: 'planned',
        phase: 'Phase 4',
      },
      {
        path: '/organization/recovery',
        label: 'Recovery coordination',
        description: 'Claims queue, verification tasks, cases, and turnover records.',
        status: 'planned',
        phase: 'Phase 4',
      },
      {
        path: '/organization/members',
        label: 'Members',
        description: 'Invite staff and manage organization roles. Never self-assign an admin role.',
        status: 'planned',
        phase: 'Phase 4',
      },
      {
        path: '/organization/analytics',
        label: 'Analytics',
        description: 'Recovery outcomes and service statistics for the active organization.',
        status: 'planned',
        phase: 'Phase 4',
      },
    ],
  },
  {
    area: 'administration',
    title: 'Admin portal',
    summary: 'Platform-level governance with separately checked privileges and audit trails.',
    routes: [
      {
        path: '/admin',
        label: 'Admin overview',
        description: 'Platform-level queues for reports, organizations, flags, and exceptions.',
        status: 'planned',
        phase: 'Phase 4',
      },
      {
        path: '/admin/users',
        label: 'Users',
        description: 'Account lookup, suspension, and support actions with audit records.',
        status: 'planned',
        phase: 'Phase 4',
      },
      {
        path: '/admin/organizations',
        label: 'Organizations',
        description: 'Verify, approve, suspend, and review institution memberships.',
        status: 'planned',
        phase: 'Phase 4',
      },
      {
        path: '/admin/reports',
        label: 'Reports',
        description: 'Moderation queue, report flags, and policy enforcement.',
        status: 'planned',
        phase: 'Phase 4',
      },
      {
        path: '/admin/audit-logs',
        label: 'Audit logs',
        description: 'Read-only, access-controlled history of sensitive actions.',
        status: 'planned',
        phase: 'Phase 4',
      },
    ],
  },
];
