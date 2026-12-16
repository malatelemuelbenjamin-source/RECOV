import { useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

const baseTextareaClasses =
  'block min-h-28 w-full resize-y rounded-xl border bg-white px-3.5 py-3 text-sm leading-6 text-navy-950 shadow-xs transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:border-navy-200 disabled:bg-slate-50 disabled:text-slate-500';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className'> {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
  textareaClassName?: string;
}

export function Textarea({
  id,
  label,
  hint,
  error,
  required,
  containerClassName,
  textareaClassName,
  ...textareaProps
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? `${generatedId}-textarea`;
  const hintId = hint ? `${textareaId}-hint` : undefined;
  const errorId = error ? `${textareaId}-error` : undefined;
  const describedBy = errorId ?? hintId;

  return (
    <div className={cn('w-full', containerClassName)}>
      <label htmlFor={textareaId} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label}
        {required && (
          <span className="ml-0.5 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <textarea
        {...textareaProps}
        id={textareaId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          baseTextareaClasses,
          error
            ? 'border-red-400 hover:border-red-500 focus:border-red-500 focus:ring-red-500/20'
            : 'border-navy-200 hover:border-navy-300 focus:border-trust-500 focus:ring-trust-500/20',
          textareaClassName,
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
