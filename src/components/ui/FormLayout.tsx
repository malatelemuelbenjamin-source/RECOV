import type { FormHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function FormLayout({ className, children, ...formProps }: FormHTMLAttributes<HTMLFormElement>) {
  return (
    <form className={cn('space-y-8', className)} {...formProps}>
      {children}
    </form>
  );
}

export interface FormSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function FormSection({ title, description, children, className }: FormSectionProps) {
  return (
    <section className={cn('grid gap-5 border-b border-line pb-8 last:border-b-0 last:pb-0 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-8', className)}>
      <div>
        <h2 className="text-base font-bold tracking-[-0.01em] text-navy-950">{title}</h2>
        {description && <p className="mt-1.5 text-sm leading-6 text-slate-600">{description}</p>}
      </div>
      <div className="grid gap-5">{children}</div>
    </section>
  );
}

export interface FormActionsProps {
  children: ReactNode;
  className?: string;
}

export function FormActions({ children, className }: FormActionsProps) {
  return (
    <div className={cn('flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end', className)}>
      {children}
    </div>
  );
}
