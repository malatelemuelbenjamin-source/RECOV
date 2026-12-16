import type { ReactNode } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';

export interface CallToActionProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction: ReactNode;
  secondaryAction?: ReactNode;
}

export function CallToAction({ eyebrow, title, description, primaryAction, secondaryAction }: CallToActionProps) {
  return (
    <section className="pb-20 sm:pb-24">
      <PageContainer>
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-12 text-white shadow-float sm:px-10 sm:py-14 lg:px-14">
          <div aria-hidden="true" className="absolute -right-20 -top-24 size-72 rounded-full bg-trust-600/25" />
          <div aria-hidden="true" className="absolute -bottom-28 left-1/3 size-64 rounded-full bg-recovery-500/10" />
          <div aria-hidden="true" className="absolute right-10 top-10 hidden h-24 w-24 rounded-3xl border border-white/10 lg:block" />

          <div className="relative max-w-3xl">
            {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.18em] text-trust-300">{eyebrow}</p>}
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-navy-100">{description}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {primaryAction}
              {secondaryAction}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
