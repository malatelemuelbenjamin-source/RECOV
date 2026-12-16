export interface NavigationItem {
  label: string;
  to: string;
  end?: boolean;
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export type ItemReportType = 'lost' | 'found';
