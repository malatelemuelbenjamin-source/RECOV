import {
  BookOpen,
  Car,
  Gem,
  IdCard,
  KeyRound,
  Luggage,
  Package,
  PawPrint,
  Shirt,
  Smartphone,
  Wallet,
  Shapes,
  type LucideIcon,
} from 'lucide-react';

export interface ItemCategory {
  id: string;
  name: string;
  description: string;
  examples: string[];
  icon: LucideIcon;
}

/**
 * Shared category system for the public UI and preview filters.
 * Live report counts and database records do not exist in Phase 1.
 */
export const itemCategories: ItemCategory[] = [
  {
    id: 'phones-electronics',
    name: 'Mobile Phones & Electronics',
    description: 'Phones, tablets, laptops, chargers, earphones, and small gadgets.',
    examples: ['Smartphone', 'Tablet', 'Laptop', 'Earphones'],
    icon: Smartphone,
  },
  {
    id: 'wallets-money',
    name: 'Wallets & Money',
    description: 'Wallets, coin purses, card holders, and other valuables kept with money.',
    examples: ['Wallet', 'Coin purse', 'Card holder'],
    icon: Wallet,
  },
  {
    id: 'bags-luggage',
    name: 'Bags & Luggage',
    description: 'Backpacks, handbags, tote bags, suitcases, and travel bags.',
    examples: ['Backpack', 'Handbag', 'Suitcase'],
    icon: Luggage,
  },
  {
    id: 'ids-documents',
    name: 'Identification Cards & Documents',
    description: 'School IDs, government IDs, certificates, and important papers.',
    examples: ['School ID', 'Certificate', 'Official receipt'],
    icon: IdCard,
  },
  {
    id: 'keys',
    name: 'Keys',
    description: 'House keys, car keys, locker keys, keychains, and access cards.',
    examples: ['House keys', 'Car key', 'Locker key'],
    icon: KeyRound,
  },
  {
    id: 'jewelry-accessories',
    name: 'Jewelry & Accessories',
    description: 'Rings, necklaces, bracelets, watches, and similar personal items.',
    examples: ['Watch', 'Bracelet', 'Necklace'],
    icon: Gem,
  },
  {
    id: 'clothing',
    name: 'Clothing',
    description: 'Jackets, uniforms, hats, shoes, and other wearable items.',
    examples: ['Jacket', 'Uniform', 'Cap'],
    icon: Shirt,
  },
  {
    id: 'books-school-supplies',
    name: 'Books & School Supplies',
    description: 'Textbooks, notebooks, pencil cases, calculators, and school materials.',
    examples: ['Textbook', 'Notebook', 'Calculator'],
    icon: BookOpen,
  },
  {
    id: 'vehicles-accessories',
    name: 'Vehicles & Accessories',
    description: 'Vehicle keys, helmets, mirrors, covers, and other accessories.',
    examples: ['Helmet', 'Vehicle key', 'Side mirror'],
    icon: Car,
  },
  {
    id: 'personal-belongings',
    name: 'Personal Belongings',
    description: 'Umbrellas, water bottles, tumblers, and everyday personal items.',
    examples: ['Umbrella', 'Tumbler', 'Water bottle'],
    icon: Package,
  },
  {
    id: 'pets-animals',
    name: 'Pets & Animals',
    description: 'Lost or found pets, pet tags, carriers, and animal-related items.',
    examples: ['Pet dog', 'Pet cat', 'Pet carrier'],
    icon: PawPrint,
  },
  {
    id: 'other-items',
    name: 'Other Items',
    description: 'Items that do not fit another category. Add clear details in the description.',
    examples: ['Tools', 'Musical instrument', 'Sports gear'],
    icon: Shapes,
  },
];

export function getCategoryById(id: string): ItemCategory | undefined {
  return itemCategories.find((category) => category.id === id);
}

export const featuredCategoryIds = [
  'phones-electronics',
  'wallets-money',
  'ids-documents',
  'keys',
  'bags-luggage',
  'pets-animals',
];
