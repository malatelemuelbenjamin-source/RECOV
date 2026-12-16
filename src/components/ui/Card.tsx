import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Card({ className, ...cardProps }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-2xl border border-line bg-white shadow-card', className)} {...cardProps} />;
}

export function CardHeader({ className, ...headerProps }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-5 pt-5 sm:px-6 sm:pt-6', className)} {...headerProps} />;
}

export function CardTitle({ className, ...titleProps }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('text-base font-bold tracking-[-0.01em] text-navy-950', className)}
      {...titleProps}
    />
  );
}

export function CardDescription({ className, ...descriptionProps }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('mt-1.5 text-sm leading-6 text-slate-600', className)} {...descriptionProps} />;
}

export function CardContent({ className, ...contentProps }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-5 py-5 sm:px-6', className)} {...contentProps} />;
}

export function CardFooter({ className, ...footerProps }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex flex-wrap items-center gap-3 border-t border-line px-5 py-4 sm:px-6', className)}
      {...footerProps}
    />
  );
}
