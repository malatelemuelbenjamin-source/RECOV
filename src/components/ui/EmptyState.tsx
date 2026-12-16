import type { ReactNode } from 'react';
import type { ElementType } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  titleAs?: 'h2' | 'h3' | 'h4';
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
  titleAs = 'h3',
}: EmptyStateProps) {
  const Heading = titleAs as ElementType;

  return (
    <div className={cn('flex flex-col items-center justify-center px-6 py-12 text-center', className)}>
      {Icon && (
        <span className="flex size-12 items-center justify-center rounded-2xl bg-navy-50 text-navy-500">
          <Icon className="size-6" aria-hidden="true" />
        </span>
      )}
      <Heading className="mt-4 text-base font-bold text-navy-950">{title}</Heading>
      {description && <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
