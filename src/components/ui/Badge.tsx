import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'navy' | 'onDark';

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-slate-100 text-slate-700 ring-slate-500/10',
  info: 'bg-trust-50 text-trust-700 ring-trust-600/15',
  success: 'bg-recovery-50 text-recovery-700 ring-recovery-600/15',
  warning: 'bg-amber-50 text-amber-800 ring-amber-600/20',
  danger: 'bg-red-50 text-red-700 ring-red-600/15',
  navy: 'bg-navy-50 text-navy-800 ring-navy-600/10',
  onDark: 'bg-white/10 text-trust-100 ring-white/15',
};

const dotClasses: Record<BadgeTone, string> = {
  neutral: 'bg-slate-500',
  info: 'bg-trust-500',
  success: 'bg-recovery-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
  navy: 'bg-navy-700',
  onDark: 'bg-recovery-200',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  dot?: boolean;
}

export function Badge({ tone = 'neutral', dot = false, className, children, ...badgeProps }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset',
        toneClasses[tone],
        className,
      )}
      {...badgeProps}
    >
      {dot && <span className={cn('size-1.5 rounded-full', dotClasses[tone])} aria-hidden="true" />}
      {children}
    </span>
  );
}
