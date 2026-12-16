import { useEffect } from 'react';
import { siteConfig } from '@/config/site';

/** Set the document title for the active public page. */
export function usePageTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.tagline}`;
  }, [title]);
}
