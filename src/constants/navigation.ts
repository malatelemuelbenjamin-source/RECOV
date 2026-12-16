import type { NavigationItem } from '@/types';

export interface FooterNavGroup {
  heading: string;
  links: NavigationItem[];
}

export const mainNavigation: NavigationItem[] = [
  { label: 'Home', to: '/', end: true },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Browse Items', to: '/browse-items' },
  { label: 'About RECOVPH', to: '/about' },
  { label: 'Organizations', to: '/organizations' },
  { label: 'Contact', to: '/contact' },
];

export const footerNavigation: FooterNavGroup[] = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'How It Works', to: '/how-it-works' },
      { label: 'Browse Items', to: '/browse-items' },
      { label: 'Item Categories', to: '/categories' },
    ],
  },
  {
    heading: 'RECOVPH',
    links: [
      { label: 'About RECOVPH', to: '/about' },
      { label: 'Organizations', to: '/organizations' },
      { label: 'Contact', to: '/contact' },
      { label: 'Get Started', to: '/get-started' },
    ],
  },
  {
    heading: 'Privacy and access',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Login', to: '/login' },
    ],
  },
];
