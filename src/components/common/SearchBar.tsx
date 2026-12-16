import { useId } from 'react';
import { Search, X } from 'lucide-react';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  label?: string;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  onClear,
  label = 'Search items',
  placeholder = 'Search by item, description, or area',
}: SearchBarProps) {
  const inputId = useId();

  return (
    <form role="search" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label}
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-500"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="text"
          inputMode="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="block h-12 w-full rounded-2xl border border-navy-200 bg-white pl-12 pr-12 text-sm text-navy-950 shadow-xs transition-colors placeholder:text-slate-500 hover:border-navy-300 focus:border-trust-500 focus:outline-none focus:ring-2 focus:ring-trust-500/20"
        />
        {value && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-navy-50 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </form>
  );
}
