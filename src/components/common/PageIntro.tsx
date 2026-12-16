import type { ReactNode } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Badge } from '@/components/ui/Badge';

export interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

/** Shared page heading band for public interior pages. */
export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <div aria-hidden="true" className="bg-grid absolute inset-y-0 right-0 hidden w-1/2 opacity-50 lg:block" />
      <PageContainer className="relative py-12 sm:py-16">
        <div className="max-w-3xl">
          <Badge tone="info">{eyebrow}</Badge>
          <h1 className="mt-4 text-balance text-3xl font-extrabold tracking-[-0.035em] text-navy-950 sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
          {children && <div className="mt-6">{children}</div>}
        </div>
      </PageContainer>
    </section>
  );
}
