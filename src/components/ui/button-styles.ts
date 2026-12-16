import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const baseClasses =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-55';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-navy-950 text-white shadow-sm hover:bg-navy-900 active:bg-navy-800',
  secondary: 'bg-trust-50 text-trust-700 ring-1 ring-inset ring-trust-600/15 hover:bg-trust-100 active:bg-trust-200',
  outline: 'bg-white text-navy-900 ring-1 ring-inset ring-navy-200 hover:bg-navy-50 active:bg-navy-100',
  ghost: 'text-navy-800 hover:bg-navy-50 active:bg-navy-100',
  danger: 'bg-red-600 text-white shadow-sm hover:bg-red-700 active:bg-red-800',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

export function buttonClassName({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonStyleOptions = {}): string {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}
