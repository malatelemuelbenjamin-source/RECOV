import { cn } from '@/lib/cn';

export interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn('size-10 shrink-0', className)}
    >
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="11.25" fill="#081A2F" stroke="#1D3B5C" strokeWidth="1.5" />
      <g transform="translate(8 8)" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M8 16H3v5" />
      </g>
      <circle cx="20" cy="20" r="2.6" fill="#5EE2A0" />
    </svg>
  );
}

export interface BrandLogoProps {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ inverted = false, compact = false, className }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <BrandMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-[1.05rem] font-extrabold tracking-[0.08em]',
            inverted ? 'text-white' : 'text-navy-950',
          )}
        >
          RECOV<span className={cn('text-trust-700', inverted && 'text-trust-300')}>PH</span>
        </span>
        {!compact && (
          <span
            className={cn(
              'mt-1 text-[0.64rem] font-semibold tracking-[0.02em]',
              inverted ? 'text-navy-100' : 'text-slate-600',
            )}
          >
            Lost &amp; Found Recovery
          </span>
        )}
      </span>
    </span>
  );
}
