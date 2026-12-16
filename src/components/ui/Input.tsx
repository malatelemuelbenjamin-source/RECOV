import { useId, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

const baseInputClasses =
  'block h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-navy-950 shadow-xs transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:border-navy-200 disabled:bg-slate-50 disabled:text-slate-500';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
  inputClassName?: string;
}

export function Input({
  id,
  label,
  hint,
  error,
  required,
  containerClassName,
  inputClassName,
  ...inputProps
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? `${generatedId}-input`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = errorId ?? hintId;

  return (
    <div className={cn('w-full', containerClassName)}>
      <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label}
        {required && (
          <span className="ml-0.5 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        {...inputProps}
        id={inputId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          baseInputClasses,
          error
            ? 'border-red-400 hover:border-red-500 focus:border-red-500 focus:ring-red-500/20'
            : 'border-navy-200 hover:border-navy-300 focus:border-trust-500 focus:ring-trust-500/20',
          inputClassName,
        )}
      />
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1.5 text-sm text-slate-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
