import { BrandLogo } from '@/components/common/BrandLogo';
import { siteConfig } from '@/config/site';
import { publicNavigation } from '@/constants/navigation';

export interface PublicFooterProps {
  onOpenStatus: () => void;
}

export function PublicFooter({ onOpenStatus }: PublicFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_0.7fr_1fr] lg:gap-12 lg:px-8 lg:py-14">
        <div className="max-w-sm">
          <BrandLogo />
          <p className="mt-4 text-sm leading-6 text-slate-600">
            A unified lost-and-found platform for citizens and institutions across the Philippines.
          </p>
          <p className="mt-3 text-sm font-semibold text-trust-700">{siteConfig.tagline}</p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {publicNavigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Foundation</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-2.5">
              <dt className="text-slate-500">Stage</dt>
              <dd className="font-semibold text-navy-950">Phase 0</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-2.5">
              <dt className="text-slate-500">Frontend</dt>
              <dd className="text-right font-semibold text-navy-950">React + Vite + TypeScript</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-2.5">
              <dt className="text-slate-500">Backend</dt>
              <dd className="text-right font-semibold text-navy-950">Prepared, not connected</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={onOpenStatus}
            className="mt-4 rounded-lg text-sm font-semibold text-trust-700 underline-offset-4 transition-colors hover:text-trust-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
          >
            Foundation status
          </button>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs leading-5 text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} RECOVPH. Phase 0 foundation.</p>
          <p>Accounts, reports, and recovery workflows are not active yet.</p>
        </div>
      </div>
    </footer>
  );
}
