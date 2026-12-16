import type { ReactNode } from 'react';
import { Menu } from 'lucide-react';

export interface AppHeaderProps {
  title: string;
  subtitle?: string;
  onMenuClick?: () => void;
  actions?: ReactNode;
}

export function AppHeader({ title, subtitle, onMenuClick, actions }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex min-h-18 items-center gap-3 border-b border-line bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      {onMenuClick && (
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          aria-controls="portal-sidebar"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-navy-900 ring-1 ring-inset ring-navy-200 transition-colors hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 lg:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      )}

      <div className="min-w-0 flex-1 py-3">
        <h1 className="truncate text-base font-bold tracking-[-0.01em] text-navy-950 sm:text-lg">{title}</h1>
        {subtitle && <p className="truncate text-xs text-slate-500">{subtitle}</p>}
      </div>

      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}
