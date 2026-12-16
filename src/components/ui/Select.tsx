import { useId, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

const baseSelectClasses =
  'block h-11 w-full appearance-none rounded-xl border bg-white px-3.5 pr-10 text-sm text-navy-950 shadow-xs transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:border-navy-200 disabled:bg-slate-50 disabled:text-slate-500';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'className' | 'children'> {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
  options: ReadonlyArray<SelectOption>;
  containerClassName?: string;
  selectClassName?: string;
}

export function Select({
  id,
  label,
  hint,
  error,
  options,
  required,
  containerClassName,
  selectClassName,
  ...selectProps
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? `${generatedId}-select`;
  const hintId = hint ? `${selectId}-hint` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;
  const describedBy = errorId ?? hintId;

  return (
    <div className={cn('w-full', containerClassName)}>
      <label htmlFor={selectId} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label}
        {required && (
          <span className="ml-0.5 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <div className="relative">
        <select
          {...selectProps}
          id={selectId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            baseSelectClasses,
            error
              ? 'border-red-400 hover:border-red-500 focus:border-red-500 focus:ring-red-500/20'
              : 'border-navy-200 hover:border-navy-300 focus:border-trust-500 focus:ring-trust-500/20',
            selectClassName,
          )}
        >
          {options.map((option) => (
            <option key={option.value || 'empty'} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500"
          aria-hidden="true"
        />
      </div>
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
