export interface NavigationItem {
  label: string;
  href: string;
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';
