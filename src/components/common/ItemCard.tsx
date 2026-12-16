import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import type { PreviewItem } from '@/constants/browse-preview';
import type { ItemCategory } from '@/constants/item-categories';
import { cn } from '@/lib/cn';
import { formatDate } from '@/utils/format';

export interface ItemCardProps {
  item: PreviewItem;
  category: ItemCategory;
  onView: (item: PreviewItem) => void;
}

export function ItemCard({ item, category, onView }: ItemCardProps) {
  const Icon = category.icon;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={cn(
            'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold text-white',
            item.type === 'lost' ? 'bg-navy-950' : 'bg-trust-600',
          )}
        >
          {item.type === 'lost' ? 'Lost item' : 'Found item'}
        </span>
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-amber-700">Sample preview</span>
      </div>

      <div className="mt-4 flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-trust-50 text-trust-700">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold leading-snug tracking-[-0.01em] text-navy-950">{item.title}</h3>
          <p className="mt-1 text-xs font-semibold text-slate-500">{category.name}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-600">{item.description}</p>

      <div className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-slate-600">
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
          <span>
            {item.municipality} <span className="text-slate-400">·</span> {item.publicArea}
          </span>
        </p>
        <p className="flex items-center gap-2">
          <CalendarDays className="size-4 shrink-0 text-slate-400" aria-hidden="true" />
          <span>Reported {formatDate(item.reportedAt)}</span>
        </p>
      </div>

      <button
        type="button"
        onClick={() => onView(item)}
        className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-semibold text-trust-700 underline-offset-4 transition-colors hover:text-trust-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
        aria-label={`View preview details for ${item.title}`}
      >
        View preview details
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </article>
  );
}
