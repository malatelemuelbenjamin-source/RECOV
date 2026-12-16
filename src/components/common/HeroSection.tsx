import type { ReactNode } from 'react';
import { FilePlus2, Handshake, ScanSearch, ShieldCheck, type LucideIcon } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';

export interface HeroSectionProps {
  eyebrow: ReactNode;
  title: ReactNode;
  description: string;
  primaryActions: ReactNode;
  secondaryAction?: ReactNode;
  note?: ReactNode;
}

interface IllustrationStep {
  icon: LucideIcon;
  title: string;
  description: string;
  highlighted?: boolean;
}

const illustrationSteps: IllustrationStep[] = [
  {
    icon: FilePlus2,
    title: 'Lost item reported',
    description: 'Safe public details are shared without private information.',
  },
  {
    icon: ScanSearch,
    title: 'Possible match found',
    description: 'Category, place, and time help surface a possible match.',
  },
  {
    icon: Handshake,
    title: 'Returned through a safe hand-over',
    description: 'A documented turnover closes the recovery.',
    highlighted: true,
  },
];

function HeroIllustration() {
  return (
    <div
      className="relative mx-auto w-full max-w-xl"
      role="img"
      aria-label="Illustration of a lost item being reported, matched through RECOVPH, and returned through a safe hand-over."
    >
      <div
        aria-hidden="true"
        className="absolute -right-5 -top-6 size-28 rounded-full border-[18px] border-trust-100"
      />
      <div aria-hidden="true" className="absolute -bottom-6 -left-5 hidden size-24 rounded-[1.75rem] bg-recovery-100 sm:block" />

      <div className="relative rounded-[2rem] border border-line bg-white p-4 shadow-float sm:p-5">
        <div className="flex items-start justify-between gap-4 rounded-[1.5rem] bg-navy-950 px-5 py-4 text-white sm:px-6 sm:py-5">
          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-trust-300">Recovery journey</p>
            <p className="mt-1.5 text-lg font-bold leading-snug sm:text-xl">A clear path back to the owner</p>
          </div>
          <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-[0.65rem] font-semibold text-trust-100 ring-1 ring-inset ring-white/15">
            Illustration
          </span>
        </div>

        <ol className="relative mt-4 space-y-2.5 before:absolute before:bottom-8 before:left-[2.25rem] before:top-8 before:border-l before:border-dashed before:border-navy-200">
          {illustrationSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className={
                  step.highlighted
                    ? 'relative z-10 flex items-start gap-3.5 rounded-2xl border border-recovery-200 bg-recovery-50 px-4 py-3.5'
                    : 'relative z-10 flex items-start gap-3.5 rounded-2xl border border-line bg-white px-4 py-3.5'
                }
              >
                <span
                  className={
                    step.highlighted
                      ? 'flex size-10 shrink-0 items-center justify-center rounded-xl bg-recovery-600 text-white'
                      : 'flex size-10 shrink-0 items-center justify-center rounded-xl bg-trust-50 text-trust-700'
                  }
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-sm font-bold leading-5 text-navy-950">{step.title}</span>
                    <span className="shrink-0 text-xs font-bold text-navy-300" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-600">{step.description}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 flex items-start gap-3 rounded-2xl bg-trust-50 px-4 py-3.5 ring-1 ring-inset ring-trust-600/10">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-trust-700" aria-hidden="true" />
          <p className="text-xs leading-5 text-trust-800">
            <span className="font-bold">Private by design:</span> ownership evidence and exact hand-over places will
            never be displayed publicly.
          </p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({
  eyebrow,
  title,
  description,
  primaryActions,
  secondaryAction,
  note,
}: HeroSectionProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-white">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-50" />
      <div aria-hidden="true" className="absolute -right-32 -top-28 -z-10 size-[30rem] rounded-full bg-trust-50" />
      <div aria-hidden="true" className="absolute -bottom-36 -left-24 -z-10 size-80 rounded-full bg-recovery-50" />

      <PageContainer className="relative grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10 lg:py-20 xl:py-24">
        <div>
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-trust-200 bg-trust-50 px-3.5 py-1.5 text-xs font-bold text-trust-800">
            {eyebrow}
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-navy-950 sm:text-5xl lg:text-[3.25rem] xl:text-[3.8rem]">
            {title}
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            {description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{primaryActions}</div>

          {secondaryAction && <div className="mt-5">{secondaryAction}</div>}

          {note && <div className="mt-6">{note}</div>}
        </div>

        <HeroIllustration />
      </PageContainer>
    </section>
  );
}
