import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ItemCategory } from '@/constants/item-categories';

export interface CategoryCardProps {
  category: ItemCategory;
  to?: string;
  linkLabel?: string;
  showExamples?: boolean;
}

export function CategoryCard({ category, to, linkLabel = 'Explore sample items', showExamples = true }: CategoryCardProps) {
  const Icon = category.icon;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-trust-200 hover:shadow-float sm:p-6">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-trust-50 text-trust-700">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-base font-bold leading-snug tracking-[-0.01em] text-navy-950">{category.name}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{category.description}</p>

      {showExamples && (
        <p className="mt-3 text-xs leading-5 text-slate-500">
          <span className="font-semibold text-slate-600">Examples:</span> {category.examples.join(' · ')}
        </p>
      )}

      {to && (
        <Link
          to={to}
          className="mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-sm font-semibold text-trust-700 underline-offset-4 transition-colors hover:text-trust-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
        >
          {linkLabel}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
