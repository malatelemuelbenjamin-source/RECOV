import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { siteConfig } from '@/config/site';
import { footerNavigation } from '@/constants/navigation';
import { PageContainer } from './PageContainer';

export function MainFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-white">
      <PageContainer className="py-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.9fr)] lg:gap-14">
          <div className="max-w-sm">
            <Link
              to="/"
              aria-label="RECOVPH home"
              className="inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 focus-visible:ring-offset-2"
            >
              <BrandLogo />
            </Link>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {siteConfig.description}
            </p>
            <p className="mt-3 text-sm font-semibold text-trust-700">{siteConfig.tagline}</p>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              RECOVPH is an independent civic technology project. It is not government-owned or officially endorsed.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerNavigation.map((group) => (
              <div key={group.heading}>
                <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">{group.heading}</h2>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={`${group.heading}-${link.label}-${link.to}`}>
                      <Link
                        to={link.to}
                        className="rounded-sm text-sm font-medium text-slate-600 transition-colors hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs leading-5 text-slate-500 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p>© {year} RECOVPH. Phase 1 public website and UI preview.</p>
            <p>Reporting, accounts, claims, and recovery workflows are not active yet.</p>
          </div>
          <p className="max-w-sm sm:text-right">
            Official social media channels will be listed here when available. No social accounts are claimed yet.
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
