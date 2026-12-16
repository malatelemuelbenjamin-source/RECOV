import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Button } from './Button';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';
import { LoadingState } from './LoadingState';

export interface DataTableColumn<T> {
  id: string;
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
  headerClassName?: string;
}

export interface DataTableProps<T> {
  columns: ReadonlyArray<DataTableColumn<T>>;
  rows: ReadonlyArray<T>;
  getRowKey: (row: T, index: number) => string;
  caption: string;
  isLoading?: boolean;
  loadingLabel?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  error?: string | null;
  onRetry?: () => void;
  className?: string;
}

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  caption,
  isLoading = false,
  loadingLabel = 'Loading data…',
  emptyTitle = 'Nothing here yet',
  emptyDescription,
  error = null,
  onRetry,
  className,
}: DataTableProps<T>) {
  if (isLoading) {
    return (
      <div className={cn('overflow-hidden rounded-2xl border border-line bg-white', className)}>
        <LoadingState label={loadingLabel} />
      </div>
    );
  }

  if (error) {
    return (
      <div className={cn('overflow-hidden rounded-2xl border border-line bg-white', className)}>
        <ErrorState
          title="Data could not be loaded"
          description={error}
          action={
            onRetry ? (
              <Button variant="outline" size="sm" onClick={onRetry}>
                Try again
              </Button>
            ) : undefined
          }
        />
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className={cn('overflow-hidden rounded-2xl border border-line bg-white', className)}>
        <EmptyState title={emptyTitle} description={emptyDescription} className="py-12" />
      </div>
    );
  }

  return (
    <div className={cn('overflow-hidden rounded-2xl border border-line bg-white shadow-card', className)}>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-line text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-navy-50/70">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  className={cn(
                    'whitespace-nowrap px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-slate-500',
                    column.headerClassName,
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row, index) => (
              <tr key={getRowKey(row, index)} className="transition-colors hover:bg-navy-50/40">
                {columns.map((column) => (
                  <td key={column.id} className={cn('px-5 py-4 align-top text-sm text-slate-600', column.className)}>
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
