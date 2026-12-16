/**
 * Account types are the labels shown in the product.
 * Backend authorization must come from platform_role on profiles plus active
 * organization_members rows and the organization type. Never from client input.
 */
export type AccountType =
  | 'citizen'
  | 'barangay_administrator'
  | 'lgu_administrator'
  | 'school_administrator'
  | 'transport_operator'
  | 'business_administrator'
  | 'organization_staff'
  | 'platform_administrator'
  | 'super_administrator';

export type PlatformRole = 'citizen' | 'platform_administrator' | 'super_administrator';

export type OrganizationType =
  | 'barangay'
  | 'municipal_lgu'
  | 'provincial_lgu'
  | 'school'
  | 'transport_operator'
  | 'business';

export type OrganizationRole =
  | 'organization_staff'
  | 'organization_manager'
  | 'organization_administrator';
