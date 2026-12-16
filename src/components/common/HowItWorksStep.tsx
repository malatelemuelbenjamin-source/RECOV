import type { LucideIcon } from 'lucide-react';

export interface HowItWorksStepProps {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

/** A single step for an ordered "How it works" list. Renders an `<li>`. */
export function HowItWorksStep({ step, title, description, icon: Icon }: HowItWorksStepProps) {
  return (
    <li className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-navy-950 text-white">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="text-4xl font-extrabold tracking-[-0.05em] text-navy-100" aria-hidden="true">
          0{step}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-bold tracking-[-0.01em] text-navy-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </li>
  );
}
