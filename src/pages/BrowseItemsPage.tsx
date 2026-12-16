import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Eye,
  Info,
  LockKeyhole,
  MapPin,
  PackageSearch,
  SearchX,
  Tag,
} from 'lucide-react';
import { FilterPanel } from '@/components/common/FilterPanel';
import { ItemCard } from '@/components/common/ItemCard';
import { PageIntro } from '@/components/common/PageIntro';
import { SearchBar } from '@/components/common/SearchBar';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingState } from '@/components/ui/LoadingState';
import {
  browseMunicipalities,
  dateRangeOptions,
  getPreviewTypeForCategory,
  sampleBrowseItems,
  type PreviewItem,
} from '@/constants/browse-preview';
import { getCategoryById, itemCategories } from '@/constants/item-categories';
import { usePageTitle } from '@/hooks/usePageTitle';
import { cn } from '@/lib/cn';
import type { ItemReportType } from '@/types';
import { formatDate } from '@/utils/format';

const tabOrder: ItemReportType[] = ['lost', 'found'];

const categoryOptions = [
  { value: 'all', label: 'All categories' },
  ...itemCategories.map((category) => ({ value: category.id, label: category.name })),
];

export function BrowseItemsPage() {
  usePageTitle('Browse Items');
  const [searchParams, setSearchParams] = useSearchParams();

  const typeParam = searchParams.get('type');
  const categoryParam = searchParams.get('category');
  const category = categoryParam && getCategoryById(categoryParam) ? categoryParam : 'all';
  const explicitType = typeParam === 'lost' || typeParam === 'found' ? typeParam : null;
  const reportType: ItemReportType =
    explicitType ?? (category !== 'all' ? getPreviewTypeForCategory(category) : 'lost');
  const showPreview = searchParams.get('preview') === '1';

  const [query, setQuery] = useState('');
  const [municipality, setMunicipality] = useState('all');
  const [dateRange, setDateRange] = useState('any');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PreviewItem | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function updateSearchParams(updates: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });

    setSearchParams(next, { replace: true });
  }

  // Brief, local-only loading state used to preview the planned loading UI.
  useEffect(() => {
    if (!isLoading) {
      return;
    }

    const timer = window.setTimeout(() => setIsLoading(false), 450);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  const visibleItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return sampleBrowseItems.filter((item) => {
      if (item.type !== reportType) {
        return false;
      }

      if (category !== 'all' && item.categoryId !== category) {
        return false;
      }

      if (municipality !== 'all' && item.municipality !== municipality) {
        return false;
      }

      if (dateRange !== 'any') {
        const windowDays = dateRange === '7d' ? 7 : 30;
        const cutoff = new Date();
        cutoff.setHours(0, 0, 0, 0);
        cutoff.setDate(cutoff.getDate() - (windowDays - 1));

        if (item.reportedAt < cutoff) {
          return false;
        }
      }

      if (normalizedQuery) {
        const itemCategory = getCategoryById(item.categoryId);
        const searchable = [
          item.title,
          item.description,
          item.municipality,
          item.publicArea,
          itemCategory?.name ?? '',
        ]
          .join(' ')
          .toLowerCase();

        if (!searchable.includes(normalizedQuery)) {
          return false;
        }
      }

      return true;
    });
  }, [reportType, query, category, municipality, dateRange]);

  const isFiltered = query.trim() !== '' || category !== 'all' || municipality !== 'all' || dateRange !== 'any';
  const alternateType: ItemReportType = reportType === 'lost' ? 'found' : 'lost';
  const hasAlternateCategorySamples =
    category !== 'all' &&
    query.trim() === '' &&
    municipality === 'all' &&
    dateRange === 'any' &&
    sampleBrowseItems.some((item) => item.type === alternateType && item.categoryId === category);
  const selectedCategory = selectedItem ? getCategoryById(selectedItem.categoryId) : undefined;
  const typeLabel = reportType === 'lost' ? 'lost' : 'found';

  function handleShowPreview() {
    updateSearchParams({ preview: '1' });
    setIsLoading(true);
  }

  function handleHidePreview() {
    updateSearchParams({ preview: null });
    setIsLoading(false);
    setSelectedItem(null);
  }

  function handleCategoryChange(value: string) {
    updateSearchParams({ category: value === 'all' ? null : value });
  }

  function resetAll() {
    setQuery('');
    setMunicipality('all');
    setDateRange('any');
    updateSearchParams({ category: null });
  }

  function selectReportType(nextType: ItemReportType, focusTab = false) {
    setSelectedItem(null);
    updateSearchParams({ type: nextType });

    if (focusTab) {
      const index = tabOrder.indexOf(nextType);
      tabRefs.current[index]?.focus();
    }
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
      return;
    }

    event.preventDefault();

    let nextIndex: number;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabOrder.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabOrder.length) % tabOrder.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else {
      nextIndex = tabOrder.length - 1;
    }

    selectReportType(tabOrder[nextIndex], true);
  }

  return (
    <div className="min-h-screen bg-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-navy-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <MainHeader />

      <main id="main-content" tabIndex={-1}>
        <PageIntro
          eyebrow="Browse Items"
          title="Public lost-and-found discovery."
          description="This is the planned public browser for lost and found items. It shows the interface only. There are no live reports yet, and any item cards you open here are clearly labeled sample previews."
        />

        <section className="py-10 sm:py-14" aria-labelledby="browse-heading">
          <PageContainer>
            <h2 id="browse-heading" className="sr-only">
              Browse sample lost and found items
            </h2>

            <div className="flex items-start gap-3.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 sm:p-5">
              <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">No live reports are connected yet.</p>
                <p className="mt-0.5">
                  Public item reports will become available in a later development phase. Until then, use the sample
                  preview to try the search, filters, tabs, and item cards. Sample cards are local-only and are not
                  real citizen reports.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Report type"
                className="inline-flex w-full rounded-2xl border border-line bg-white p-1.5 shadow-xs sm:w-auto"
              >
                {tabOrder.map((type, index) => {
                  const isActive = reportType === type;
                  return (
                    <button
                      key={type}
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      id={`browse-tab-${type}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="browse-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectReportType(type)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      className={cn(
                        'inline-flex h-10 flex-1 items-center justify-center rounded-xl px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 sm:flex-none',
                        isActive
                          ? 'bg-navy-950 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-navy-50 hover:text-navy-950',
                      )}
                    >
                      {type === 'lost' ? 'Lost Items' : 'Found Items'}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                {!showPreview ? (
                  <Button
                    onClick={handleShowPreview}
                    rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                    className="w-full sm:w-auto"
                  >
                    Show sample preview
                  </Button>
                ) : (
                  <Button variant="outline" onClick={handleHidePreview} className="w-full sm:w-auto">
                    Hide sample preview
                  </Button>
                )}
              </div>
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-600">
              The preview is off by default. Turning it on loads 16 sample cards from this page only — no database or
              network request is used.
            </p>

            <div className="mt-6 space-y-4">
              <SearchBar
                value={query}
                onChange={setQuery}
                onClear={() => setQuery('')}
                label="Search sample items"
                placeholder="Search by item, description, or area"
              />
              <FilterPanel
                categories={categoryOptions}
                municipalities={browseMunicipalities}
                dateRanges={dateRangeOptions}
                category={category}
                municipality={municipality}
                dateRange={dateRange}
                onCategoryChange={handleCategoryChange}
                onMunicipalityChange={setMunicipality}
                onDateRangeChange={setDateRange}
                onReset={resetAll}
                isFiltered={isFiltered}
              />
            </div>

            <div
              id="browse-panel"
              role="tabpanel"
              aria-labelledby={`browse-tab-${reportType}`}
              tabIndex={0}
              className="mt-6 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 focus-visible:ring-offset-2"
            >
              {!showPreview ? (
                <div className="rounded-3xl border border-dashed border-navy-200 bg-white">
                  <EmptyState
                    icon={PackageSearch}
                    title={`No live ${typeLabel} items to show yet.`}
                    description={`Public ${typeLabel}-item reports will appear here in a later development phase. To preview the search, filters, and item cards now, turn on the sample preview.`}
                    action={
                      <Button
                        onClick={handleShowPreview}
                        rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                      >
                        Show sample preview
                      </Button>
                    }
                    className="py-14"
                  />
                </div>
              ) : isLoading ? (
                <div className="rounded-3xl border border-line bg-white shadow-card">
                  <LoadingState label="Preparing sample preview cards…" className="py-20" />
                </div>
              ) : visibleItems.length === 0 ? (
                <div className="rounded-3xl border border-line bg-white shadow-card">
                  <EmptyState
                    icon={SearchX}
                    title={
                      hasAlternateCategorySamples
                        ? `No ${typeLabel} sample cards in this category.`
                        : 'No sample items match these filters.'
                    }
                    description={
                      hasAlternateCategorySamples
                        ? `This category has ${alternateType} sample cards. Switch tabs to view them.`
                        : 'Try a different search term or a wider date range. You can reset all filters and search text to see the full sample set again.'
                    }
                    action={
                      hasAlternateCategorySamples ? (
                        <Button variant="outline" onClick={() => selectReportType(alternateType, true)}>
                          View {alternateType} sample cards
                        </Button>
                      ) : (
                        <Button variant="outline" onClick={resetAll}>
                          Reset search and filters
                        </Button>
                      )
                    }
                    className="py-14"
                  />
                </div>
              ) : (
                <>
                  <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-slate-600" role="status" aria-live="polite">
                      Showing <span className="font-bold text-navy-950">{visibleItems.length}</span>{' '}
                      {visibleItems.length === 1 ? 'sample card' : 'sample cards'} for{' '}
                      <span className="font-semibold text-navy-950">
                        {reportType === 'lost' ? 'Lost Items' : 'Found Items'}
                      </span>
                      .
                    </p>
                    <p className="inline-flex items-center gap-1.5 self-start rounded-full bg-amber-50 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-amber-800 ring-1 ring-inset ring-amber-600/15 sm:self-auto">
                      <Eye className="size-3.5" aria-hidden="true" />
                      Sample preview only — not real reports
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {visibleItems.map((item) => {
                      const itemCategory = getCategoryById(item.categoryId);
                      if (!itemCategory) {
                        return null;
                      }

                      return (
                        <ItemCard key={item.id} item={item} category={itemCategory} onView={setSelectedItem} />
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-white p-4 text-sm leading-6 text-slate-600 sm:p-5">
              <LockKeyhole className="mt-0.5 size-5 shrink-0 text-trust-700" aria-hidden="true" />
              <p>
                <span className="font-bold text-navy-950">Privacy in the live browser:</span> public listings are
                planned to show only safe details such as category, general description, approximate area, and date.
                Private contact information, claimant evidence, and exact locations will never appear publicly.
              </p>
            </div>
          </PageContainer>
        </section>
      </main>

      <Dialog
        open={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={selectedItem ? selectedItem.title : 'Sample item preview'}
        description="UI preview only. This sample card is not a real citizen report."
        footer={
          <Button variant="outline" onClick={() => setSelectedItem(null)}>
            Close preview
          </Button>
        }
      >
        {selectedItem && (
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold text-white',
                  selectedItem.type === 'lost' ? 'bg-navy-950' : 'bg-trust-700',
                )}
              >
                {selectedItem.type === 'lost' ? 'Lost item preview' : 'Found item preview'}
              </span>
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-amber-800 ring-1 ring-inset ring-amber-600/15">
                Sample preview
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-canvas p-4">
              {selectedCategory && (
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-trust-700 ring-1 ring-inset ring-line">
                  <selectedCategory.icon className="size-5" aria-hidden="true" />
                </span>
              )}
              <div>
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-slate-600">Category</p>
                <p className="mt-0.5 text-sm font-bold text-navy-950">
                  {selectedCategory?.name ?? 'Other Items'}
                </p>
              </div>
            </div>

            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line p-4">
                <dt className="flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-slate-600">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  Municipality or city
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-navy-950">{selectedItem.municipality}</dd>
              </div>
              <div className="rounded-xl border border-line p-4">
                <dt className="flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-slate-600">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  Date reported
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-navy-950">{formatDate(selectedItem.reportedAt)}</dd>
              </div>
              <div className="rounded-xl border border-line p-4 sm:col-span-2">
                <dt className="flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-slate-600">
                  <Eye className="size-3.5" aria-hidden="true" />
                  General area
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-navy-950">{selectedItem.publicArea}</dd>
              </div>
              <div className="rounded-xl border border-line p-4 sm:col-span-2">
                <dt className="flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-slate-600">
                  <Tag className="size-3.5" aria-hidden="true" />
                  Sample reference
                </dt>
                <dd className="mt-1.5 font-mono text-xs font-semibold text-navy-950">{selectedItem.id}</dd>
              </div>
            </dl>

            <p className="mt-4 text-sm leading-6 text-slate-600">{selectedItem.description}</p>

            <div className="mt-4 flex items-start gap-3 rounded-2xl bg-trust-50 p-4 text-xs leading-5 text-trust-800">
              <LockKeyhole className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <p>
                <span className="font-bold">Private by design:</span> in a live listing, personal contact details,
                ownership evidence, and the exact hand-over location would stay private and never appear here. This
                preview card cannot be claimed.
              </p>
            </div>
          </div>
        )}
      </Dialog>

      <MainFooter />
    </div>
  );
}
