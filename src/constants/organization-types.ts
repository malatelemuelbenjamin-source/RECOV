import {
  Building,
  Building2,
  Bus,
  HeartHandshake,
  Landmark,
  MapPin,
  School,
  Store,
  type LucideIcon,
} from 'lucide-react';

export interface OrganizationTypeInfo {
  id: string;
  name: string;
  summary: string;
  icon: LucideIcon;
  benefits: string[];
  participation: string;
}

/**
 * Proposed participating organization types. No organization is enrolled,
 * verified, or officially partnered with RECOVPH in Phase 1.
 */
export const organizationTypes: OrganizationTypeInfo[] = [
  {
    id: 'provincial-government',
    name: 'Provincial Government',
    summary: 'A provincial office that can help coordinate recovery work across municipalities and component localities.',
    icon: Landmark,
    benefits: [
      'A wider view of recovery activity across participating localities.',
      'Clearer coordination between provincial, municipal, and barangay offices.',
      'Accountable records for items turned over through provincial offices.',
    ],
    participation:
      'Provincial offices may help set local policy, identify participating local governments, and designate authorized coordinators. Access will be limited to approved organization members.',
  },
  {
    id: 'municipal-government',
    name: 'Municipal Government',
    summary: 'A municipal or city office that can connect citizens with barangays and local custody points.',
    icon: Building2,
    benefits: [
      'One shared queue for recovery concerns inside the locality.',
      'Better hand-over coordination with barangays and local establishments.',
      'Recovery summaries that can support local planning and reporting.',
    ],
    participation:
      'A municipal office can nominate a coordinator and authorized staff. Participation will use an organization account with role-based access, not shared logins.',
  },
  {
    id: 'barangay',
    name: 'Barangay',
    summary: 'The front-line local unit that often receives lost-item inquiries and found-item turn-overs.',
    icon: Building,
    benefits: [
      'A simple way to record found items turned over at the barangay hall.',
      'Safer coordination with owners before an item is released.',
      'Clear digital turnover records for accountability.',
    ],
    participation:
      'Barangay staff and administrators will be invited under one barangay organization. Sensitive claim answers and exact hand-over instructions will stay restricted to authorized reviewers.',
  },
  {
    id: 'schools',
    name: 'Public and Private Schools',
    summary: 'Schools, colleges, and universities that manage items left in classrooms, libraries, and campuses.',
    icon: School,
    benefits: [
      'A campus-focused way to list found items without exposing student information.',
      'A controlled process for student and staff ownership claims.',
      'Clear records for items returned through the student affairs or security office.',
    ],
    participation:
      'A school can designate an office and authorized staff. Student IDs and similar sensitive categories will default to private visibility.',
  },
  {
    id: 'transport-operators',
    name: 'Transportation Operators',
    summary: 'Bus, jeepney, ferry, rail, and other operators that receive items left on vehicles or routes.',
    icon: Bus,
    benefits: [
      'A faster way to connect found items with route and time details.',
      'Less guesswork when an owner describes where an item may have been left.',
      'Documented turnover when an item is released at a terminal or office.',
    ],
    participation:
      'Operators can assign staff to record found items by route, vehicle type, or terminal. Exact custody points remain private until a claim is approved.',
  },
  {
    id: 'terminals',
    name: 'Terminals',
    summary: 'Bus terminals, ferry ports, and transfer points that hold items left by passengers.',
    icon: MapPin,
    benefits: [
      'A shared place to record items held at a terminal office.',
      'Clearer coordination with operators and arriving passengers.',
      'A turnover record for every item released.',
    ],
    participation:
      'Terminal management can join as its own organization or as part of a transport operator, depending on how custody is handled locally.',
  },
  {
    id: 'businesses',
    name: 'Businesses and Establishments',
    summary: 'Stores, restaurants, hotels, offices, and venues that receive found items from customers.',
    icon: Store,
    benefits: [
      'A safe way to publish basic found-item details without giving out a private address.',
      'A simple claim-review queue for managers or front-desk staff.',
      'Clear records that protect both customers and staff.',
    ],
    participation:
      'An establishment can invite a small set of staff. Found items will be linked to the establishment as custodian, with hand-over details kept private.',
  },
  {
    id: 'community-institutions',
    name: 'Other Community Institutions',
    summary: 'Libraries, community centers, civil society groups, and other trusted local organizations.',
    icon: HeartHandshake,
    benefits: [
      'A shared recovery workflow for community programs and events.',
      'A way to help residents who may not know where to report a lost item.',
      'Accountable records for items entrusted to the organization.',
    ],
    participation:
      'Community institutions may request review after describing their custody process. Approval will require verifying the organization and its authorized contacts.',
  },
];
