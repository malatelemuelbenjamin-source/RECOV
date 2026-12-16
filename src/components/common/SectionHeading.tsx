import { cn } from '@/lib/cn';

export interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'text-xs font-bold uppercase tracking-[0.18em]',
            tone === 'dark' ? 'text-trust-300' : 'text-trust-700',
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          'text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl',
          eyebrow && 'mt-3',
          tone === 'dark' ? 'text-white' : 'text-navy-950',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-pretty text-base leading-7',
            tone === 'dark' ? 'text-navy-100' : 'text-slate-600',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
