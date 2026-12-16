import type { ReactNode } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';

export interface LegalTocItem {
  id: string;
  label: string;
}

export interface LegalPageLayoutProps {
  toc: LegalTocItem[];
  children: ReactNode;
}

/** Two-column layout for long-form draft policy pages, with an on-page contents list. */
export function LegalPageLayout({ toc, children }: LegalPageLayoutProps) {
  return (
    <section className="py-12 sm:py-16">
      <PageContainer className="grid gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden lg:block">
          <nav
            aria-label="On this page"
            className="lg:sticky lg:top-24 rounded-2xl border border-line bg-white p-5 shadow-card"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">On this page</p>
            <ol className="mt-3 space-y-1.5">
              {toc.map((item, index) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex gap-2 rounded-lg px-2 py-1.5 text-sm leading-5 text-slate-600 transition-colors hover:bg-navy-50 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
                  >
                    <span className="w-4 shrink-0 text-right text-xs font-bold text-slate-400" aria-hidden="true">
                      {index + 1}.
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 space-y-8">{children}</article>
      </PageContainer>
    </section>
  );
}

export interface LegalSectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function LegalSection({ id, title, children }: LegalSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28">
      <h2 id={`${id}-heading`} className="text-xl font-extrabold tracking-[-0.02em] text-navy-950 sm:text-2xl">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">{children}</div>
    </section>
  );
}
