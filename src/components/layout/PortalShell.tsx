import { useCallback, useState, type ReactNode } from 'react';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { AppHeader } from './AppHeader';
import { AppSidebar, type SidebarNavGroup } from './AppSidebar';

export interface PortalShellProps {
  title: string;
  subtitle?: string;
  groups: SidebarNavGroup[];
  headerActions?: ReactNode;
  sidebarFooter?: ReactNode;
  children: ReactNode;
}

/**
 * Layout shell for future citizen, organization, and admin portals.
 * Not mounted in Phase 0; available for phases that add real portal routes.
 */
export function PortalShell({ title, subtitle, groups, headerActions, sidebarFooter, children }: PortalShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useBodyScrollLock(isSidebarOpen);

  const openSidebar = useCallback(() => setIsSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);

  return (
    <div className="min-h-screen bg-canvas">
      <AppSidebar groups={groups} open={isSidebarOpen} onClose={closeSidebar} footer={sidebarFooter} />

      <div className="flex min-h-screen flex-col lg:pl-72">
        <AppHeader title={title} subtitle={subtitle} onMenuClick={openSidebar} actions={headerActions} />
        <main id="portal-content" className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
