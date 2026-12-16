import type { AccountType } from '@/features/authentication/types';

export interface AccountTypeSummary {
  id: AccountType;
  label: string;
  summary: string;
}

export interface AccountTypeGroup {
  id: string;
  title: string;
  description: string;
  types: AccountTypeSummary[];
}

export const accountTypeGroups: AccountTypeGroup[] = [
  {
    id: 'public',
    title: 'Citizens',
    description: 'Public accounts for people who use RECOVPH without belonging to an institution.',
    types: [
      {
        id: 'citizen',
        label: 'Citizen',
        summary: 'Report lost or found items, respond to claims, and track recoveries.',
      },
    ],
  },
  {
    id: 'local-institutions',
    title: 'Local government and education',
    description: 'Institution accounts for barangays, municipal and provincial LGUs, and schools.',
    types: [
      {
        id: 'barangay_administrator',
        label: 'Barangay Administrator',
        summary: 'Coordinate reports and turn-overs at the barangay level.',
      },
      {
        id: 'lgu_administrator',
        label: 'LGU Administrator',
        summary: 'Oversee municipal or provincial recovery operations and insights.',
      },
      {
        id: 'school_administrator',
        label: 'School Administrator',
        summary: 'Manage items reported on campus and student turn-overs.',
      },
    ],
  },
  {
    id: 'services',
    title: 'Services and establishments',
    description: 'Organizations that hold found items and need clear hand-over records.',
    types: [
      {
        id: 'transport_operator',
        label: 'Transport Operator',
        summary: 'Record items left on vehicles, routes, or terminals.',
      },
      {
        id: 'business_administrator',
        label: 'Business Administrator',
        summary: 'Handle found items and claims for an establishment.',
      },
      {
        id: 'organization_staff',
        label: 'Organization Staff',
        summary: 'Process reports and recovery tasks for an assigned organization.',
      },
    ],
  },
  {
    id: 'governance',
    title: 'Platform governance',
    description: 'Separate platform-level roles with privileged, audited access.',
    types: [
      {
        id: 'platform_administrator',
        label: 'Platform Administrator',
        summary: 'Review reports, organizations, and platform-wide activity.',
      },
      {
        id: 'super_administrator',
        label: 'Super Administrator',
        summary: 'Govern platform access, policies, and high-risk actions.',
      },
    ],
  },
];
