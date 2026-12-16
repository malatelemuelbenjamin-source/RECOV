export type RouteArea = 'public' | 'authentication' | 'citizen' | 'organization' | 'administration';

export type RouteStatus = 'implemented' | 'preview' | 'planned';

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
 * Route specification for RECOVPH.
 *
 * Phase 1 renders the public routes marked "implemented" or "preview".
 * "preview" means the page or UI exists but has no live data or backend
 * process behind it. "planned" routes must not be turned into placeholder
 * portals or fake records before their phase starts.
 */
export const routePlan: RoutePlanGroup[] = [
  {
    area: 'public',
    title: 'Public pages',
    summary: 'Open information, previews, and (from Phase 2) public discovery of lost and found items.',
    routes: [
      {
        path: '/',
        label: 'Home',
        description: 'Project identity, recovery model, planned capabilities, categories, and community impact.',
        status: 'implemented',
        phase: 'Phase 1',
      },
      {
        path: '/how-it-works',
        label: 'How It Works',
        description: 'Proposed journey for reporting, discovery, verification, and recovery, plus privacy guidance.',
        status: 'implemented',
        phase: 'Phase 1',
      },
      {
        path: '/browse-items',
        label: 'Browse Items',
        description:
          'Public discovery interface with Lost/Found tabs, search, filters, and empty/loading states. Shows clearly labeled sample cards only; no live reports are connected.',
        status: 'preview',
        phase: 'Phase 1',
      },
      {
        path: '/lost-items',
        label: 'Lost items (redirect)',
        description: 'Redirects to the Lost Items tab of Browse Items.',
        status: 'implemented',
        phase: 'Phase 1',
      },
      {
        path: '/found-items',
        label: 'Found items (redirect)',
        description: 'Redirects to the Found Items tab of Browse Items.',
        status: 'implemented',
        phase: 'Phase 1',
      },
      {
        path: '/categories',
        label: 'Item Categories',
        description: 'The 12 standard item categories with descriptions, examples, and planned visibility principles.',
        status: 'implemented',
        phase: 'Phase 1',
      },
      {
        path: '/about',
        label: 'About RECOVPH',
        description: 'Mission, vision, the problem being addressed, civic objectives, and project independence.',
        status: 'implemented',
        phase: 'Phase 1',
      },
      {
        path: '/organizations',
        label: 'Organizations',
        description:
          'Proposed benefits and participation model for the eight organization types, plus a static preview of the planned organization portal.',
        status: 'implemented',
        phase: 'Phase 1',
      },
      {
        path: '/contact',
        label: 'Contact',
        description:
          'Contact inquiry form with local validation only. Messages are not delivered or stored; delivery is planned for a later phase.',
        status: 'implemented',
        phase: 'Phase 1',
      },
      {
        path: '/get-started',
        label: 'Get Started',
        description:
          'Informational preparation page for lost-item and found-item reporting. No account or report is created.',
        status: 'preview',
        phase: 'Phase 1',
      },
      {
        path: '/privacy',
        label: 'Privacy Policy (draft)',
        description: 'Draft privacy policy describing planned collection, public-display limits, retention, and rights.',
        status: 'implemented',
        phase: 'Phase 1',
      },
      {
        path: '/terms',
        label: 'Terms of Service (draft)',
        description: 'Draft terms describing Phase 1 scope, acceptable use, and intended rules for later phases.',
        status: 'implemented',
        phase: 'Phase 1',
      },
    ],
  },
  {
    area: 'authentication',
    title: 'Authentication',
    summary: 'Supabase Auth flows for citizens, organization members, and platform staff. The informational /login page exists in Phase 1; no authentication is active.',
    routes: [
      {
        path: '/login',
        label: 'Login (preparation page)',
        description:
          'Informational page explaining the planned sign-in and access model. No login form, password, or session exists yet.',
        status: 'preview',
        phase: 'Phase 1',
      },
      {
        path: '/register',
        label: 'Create account',
        description: 'Citizen registration. Organization accounts are created only through verification and invitation.',
        status: 'planned',
        phase: 'Phase 2',
      },
      {
        path: '/forgot-password',
        label: 'Forgot password',
        description: 'Password reset request and recovery callback.',
        status: 'planned',
        phase: 'Phase 2',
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
        phase: 'Phase 2',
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
