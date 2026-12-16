import type { ItemReportType } from '@/types';

export interface PreviewItem {
  id: string;
  type: ItemReportType;
  title: string;
  categoryId: string;
  municipality: string;
  publicArea: string;
  description: string;
  reportedAt: Date;
}

export interface FilterOption {
  value: string;
  label: string;
}

function daysAgo(days: number): Date {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - days);
  return date;
}

export const browseMunicipalities: FilterOption[] = [
  { value: 'all', label: 'All municipalities and cities' },
  { value: 'Quezon City', label: 'Quezon City' },
  { value: 'Manila', label: 'Manila' },
  { value: 'Cebu City', label: 'Cebu City' },
  { value: 'Davao City', label: 'Davao City' },
  { value: 'Iloilo City', label: 'Iloilo City' },
  { value: 'Baguio City', label: 'Baguio City' },
];

export const dateRangeOptions: FilterOption[] = [
  { value: 'any', label: 'Any date' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
];

/**
 * Local-only sample cards used to preview the Browse Items interface.
 * These are not citizen reports, are not stored in a database, and must never
 * be presented as real RECOVPH records.
 */
export const sampleBrowseItems: PreviewItem[] = [
  {
    id: 'preview-lost-01',
    type: 'lost',
    title: 'Black smartphone with clear case',
    categoryId: 'phones-electronics',
    municipality: 'Quezon City',
    publicArea: 'Near a covered court, Barangay San Antonio',
    description:
      'Sample card: a black phone in a clear protective case, last seen while walking home from a nearby sports court.',
    reportedAt: daysAgo(2),
  },
  {
    id: 'preview-lost-02',
    type: 'lost',
    title: 'Brown leather wallet',
    categoryId: 'wallets-money',
    municipality: 'Manila',
    publicArea: 'Near a university belt jeepney stop',
    description:
      'Sample card: a small brown folding wallet, possibly left during a short public commute in the afternoon.',
    reportedAt: daysAgo(4),
  },
  {
    id: 'preview-lost-03',
    type: 'lost',
    title: 'Blue backpack with school notebooks',
    categoryId: 'bags-luggage',
    municipality: 'Cebu City',
    publicArea: 'Near a public library',
    description:
      'Sample card: a blue backpack containing notebooks, a pencil case, and a small umbrella.',
    reportedAt: daysAgo(9),
  },
  {
    id: 'preview-lost-04',
    type: 'lost',
    title: 'Dormitory keys with blue keychain',
    categoryId: 'keys',
    municipality: 'Baguio City',
    publicArea: 'Near a university gate',
    description:
      'Sample card: two keys on a blue cord keychain, lost between a campus gate and a nearby boarding house.',
    reportedAt: daysAgo(16),
  },
  {
    id: 'preview-lost-05',
    type: 'lost',
    title: 'Mathematics textbook with handwritten notes',
    categoryId: 'books-school-supplies',
    municipality: 'Davao City',
    publicArea: 'Near a public high school',
    description:
      'Sample card: a blue mathematics textbook with notes and practice problems on the inside pages.',
    reportedAt: daysAgo(22),
  },
  {
    id: 'preview-lost-06',
    type: 'lost',
    title: 'Silver bracelet with engraved charm',
    categoryId: 'jewelry-accessories',
    municipality: 'Iloilo City',
    publicArea: 'Near a public plaza',
    description:
      'Sample card: a thin silver bracelet with a small round charm. Public posts will not show the full engraving.',
    reportedAt: daysAgo(45),
  },
  {
    id: 'preview-found-01',
    type: 'found',
    title: 'Navy blue folding umbrella',
    categoryId: 'personal-belongings',
    municipality: 'Quezon City',
    publicArea: 'Near a community hall entrance',
    description:
      'Sample card: a navy folding umbrella left near a waiting area. The exact storage place is private.',
    reportedAt: daysAgo(1),
  },
  {
    id: 'preview-found-02',
    type: 'found',
    title: 'Brown wallet with a coin pocket',
    categoryId: 'wallets-money',
    municipality: 'Cebu City',
    publicArea: 'Near a public market entrance',
    description:
      'Sample card: a brown wallet with a small coin pocket, turned over to staff. Contents are not shown publicly.',
    reportedAt: daysAgo(3),
  },
  {
    id: 'preview-found-03',
    type: 'found',
    title: 'Tablet in a dark folio case',
    categoryId: 'phones-electronics',
    municipality: 'Manila',
    publicArea: 'Near a public library reading room',
    description:
      'Sample card: a tablet inside a dark folding case. Public details hide the lock screen and markings.',
    reportedAt: daysAgo(6),
  },
  {
    id: 'preview-found-04',
    type: 'found',
    title: 'Black school bag with a red zipper',
    categoryId: 'bags-luggage',
    municipality: 'Davao City',
    publicArea: 'Near a public park',
    description:
      'Sample card: a black school bag with a red zipper pull, found on a bench area.',
    reportedAt: daysAgo(12),
  },
  {
    id: 'preview-found-05',
    type: 'found',
    title: 'Watch with a brown leather strap',
    categoryId: 'jewelry-accessories',
    municipality: 'Iloilo City',
    publicArea: 'Near a riverside promenade',
    description:
      'Sample card: an analog wristwatch with a brown leather strap. The back inscription is kept private.',
    reportedAt: daysAgo(20),
  },
  {
    id: 'preview-found-06',
    type: 'found',
    title: 'Folded yellow raincoat',
    categoryId: 'clothing',
    municipality: 'Baguio City',
    publicArea: 'Near a public transport waiting area',
    description:
      'Sample card: a folded yellow raincoat with a small tear on one sleeve, kept in a secure place.',
    reportedAt: daysAgo(40),
  },
  {
    id: 'preview-lost-07',
    type: 'lost',
    title: 'Student identification card in a clear sleeve',
    categoryId: 'ids-documents',
    municipality: 'Manila',
    publicArea: 'Near a university gate',
    description:
      'Sample card: a student ID in a clear sleeve, lost on the way to class. Public previews never show the name, ID number, or photo.',
    reportedAt: daysAgo(5),
  },
  {
    id: 'preview-lost-08',
    type: 'lost',
    title: 'Blue motorcycle helmet with a small scratch',
    categoryId: 'vehicles-accessories',
    municipality: 'Quezon City',
    publicArea: 'Near a parking area',
    description:
      'Sample card: a blue full-face helmet with a small scratch on the visor, left near a parking area.',
    reportedAt: daysAgo(7),
  },
  {
    id: 'preview-found-07',
    type: 'found',
    title: 'Small brown dog with a red collar',
    categoryId: 'pets-animals',
    municipality: 'Cebu City',
    publicArea: 'Near a barangay hall',
    description:
      'Sample card: a small brown dog with a red collar, found near a barangay hall. The exact holding location is private.',
    reportedAt: daysAgo(2),
  },
  {
    id: 'preview-found-08',
    type: 'found',
    title: 'Pair of blue badminton rackets in a carry bag',
    categoryId: 'other-items',
    municipality: 'Davao City',
    publicArea: 'Near a public sports complex',
    description:
      'Sample card: two blue badminton rackets in a black carry bag, turned over to staff. Contents are kept private.',
    reportedAt: daysAgo(11),
  },
];

export function getPreviewTypeForCategory(categoryId: string): ItemReportType {
  return sampleBrowseItems.some((item) => item.type === 'lost' && item.categoryId === categoryId)
    ? 'lost'
    : 'found';
}
