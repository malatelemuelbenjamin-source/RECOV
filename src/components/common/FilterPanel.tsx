import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { FilterOption } from '@/constants/browse-preview';
import { Select, type SelectOption } from '@/components/ui/Select';

export interface FilterPanelProps {
  categories: ReadonlyArray<FilterOption>;
  municipalities: ReadonlyArray<SelectOption>;
  dateRanges: ReadonlyArray<SelectOption>;
  category: string;
  municipality: string;
  dateRange: string;
  onCategoryChange: (value: string) => void;
  onMunicipalityChange: (value: string) => void;
  onDateRangeChange: (value: string) => void;
  onReset: () => void;
  isFiltered: boolean;
}

export function FilterPanel({
  categories,
  municipalities,
  dateRanges,
  category,
  municipality,
  dateRange,
  onCategoryChange,
  onMunicipalityChange,
  onDateRangeChange,
  onReset,
  isFiltered,
}: FilterPanelProps) {
  return (
    <section aria-label="Item filters" className="rounded-2xl border border-line bg-white p-4 shadow-card sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-sm font-bold text-navy-950">
          <SlidersHorizontal className="size-4 text-trust-700" aria-hidden="true" />
          Filters
        </h2>
        {isFiltered && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold text-trust-700 underline-offset-4 transition-colors hover:text-trust-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Reset all
          </button>
        )}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Select
          label="Category"
          value={category}
          options={categories}
          onChange={(event) => onCategoryChange(event.target.value)}
        />
        <Select
          label="Municipality or city"
          value={municipality}
          options={municipalities}
          onChange={(event) => onMunicipalityChange(event.target.value)}
        />
        <Select
          label="Date reported"
          value={dateRange}
          options={dateRanges}
          onChange={(event) => onDateRangeChange(event.target.value)}
        />
      </div>
    </section>
  );
}
