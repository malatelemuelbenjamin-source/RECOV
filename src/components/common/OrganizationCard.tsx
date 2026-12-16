import { Check } from 'lucide-react';
import type { OrganizationTypeInfo } from '@/constants/organization-types';

export interface OrganizationCardProps {
  organization: OrganizationTypeInfo;
}

export function OrganizationCard({ organization }: OrganizationCardProps) {
  const Icon = organization.icon;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-trust-50 text-trust-700">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-bold leading-snug tracking-[-0.01em] text-navy-950">{organization.name}</h3>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-600">{organization.summary}</p>

      <div className="mt-5">
        <h4 className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-slate-500">Proposed benefits</h4>
        <ul className="mt-3 space-y-2.5">
          {organization.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
              <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-recovery-100 text-recovery-700">
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 rounded-xl bg-canvas p-4">
        <h4 className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-trust-700">Proposed participation model</h4>
        <p className="mt-2 text-sm leading-6 text-slate-600">{organization.participation}</p>
      </div>
    </article>
  );
}
