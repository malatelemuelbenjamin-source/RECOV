import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, Info, LockKeyhole, Tags } from 'lucide-react';
import { CallToAction } from '@/components/common/CallToAction';
import { CategoryCard } from '@/components/common/CategoryCard';
import { PageIntro } from '@/components/common/PageIntro';
import { SectionHeading } from '@/components/common/SectionHeading';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { itemCategories } from '@/constants/item-categories';
import { getPreviewTypeForCategory } from '@/constants/browse-preview';
import { usePageTitle } from '@/hooks/usePageTitle';

const categoryPrinciples = [
  {
    icon: Tags,
    title: 'One clear category per item',
    description:
      'Every report will use one best-fit category, which keeps search results consistent and makes matching easier to understand.',
  },
  {
    icon: LockKeyhole,
    title: 'Sensitive items stay private',
    description:
      'Reports for identification cards, documents, and wallets will default to non-public visibility so personal details are never exposed in a public listing.',
  },
  {
    icon: ClipboardList,
    title: 'Built for consistent reporting',
    description:
      'The same 12 categories will be used in lost reports, found reports, search filters, and organization intake so everyone speaks the same language.',
  },
];

export function CategoriesPage() {
  usePageTitle('Item Categories');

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
          eyebrow="Item Categories"
          title="A clear category system for every kind of report."
          description="RECOVPH starts with 12 standard item categories. They give citizens a simple way to describe what was lost or found, and they give the platform a consistent foundation for search and matching."
        />

        <section className="py-16 sm:py-20" aria-labelledby="all-categories-heading">
          <PageContainer>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 id="all-categories-heading" className="text-2xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-3xl">
                  The 12 initial categories
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">
                  Each category includes a description and examples to help people choose consistently.
                </p>
              </div>
              <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 shadow-xs sm:self-auto">
                <span className="size-2 rounded-full bg-trust-500" aria-hidden="true" />
                12 of 12 categories shown
              </p>
            </div>

            <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-line bg-white px-4 py-3.5 text-sm leading-6 text-slate-600">
              <Info className="mt-0.5 size-4 shrink-0 text-trust-700" aria-hidden="true" />
              <span>
                The category examples below are illustrative only. They are not real reports. Each category link opens
                the sample item browser with a clearly labeled preview.
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {itemCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  to={`/browse-items?preview=1&type=${getPreviewTypeForCategory(category.id)}&category=${category.id}`}
                  linkLabel="Preview sample items"
                />
              ))}
            </div>
          </PageContainer>
        </section>

        <section className="border-y border-line bg-white py-16 sm:py-20" aria-labelledby="category-principles-heading">
          <PageContainer>
            <SectionHeading
              id="category-principles-heading"
              eyebrow="How categories are planned to work"
              title="Consistent categories make recovery easier to navigate."
              description="The category system is more than a label. It shapes how reports are written, how people search, and how potential matches are suggested."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {categoryPrinciples.map((principle) => {
                const Icon = principle.icon;
                return (
                  <article key={principle.title} className="rounded-2xl border border-line bg-canvas/60 p-5 sm:p-6">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-trust-50 text-trust-700">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-navy-950">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{principle.description}</p>
                  </article>
                );
              })}
            </div>
            <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-sm leading-6 text-amber-900">
              <LockKeyhole className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                Category visibility rules are planned for the reporting and matching phases. In this preview, sample
                items never include identification numbers, contact details, or exact locations.
              </span>
            </p>
          </PageContainer>
        </section>

        <CallToAction
          eyebrow="Try the preview"
          title="Not sure which category fits an item?"
          description="Open the sample item browser to see how categories, search, and filters work together. For a real report in a later phase, choose the closest category or Other Items and describe the item clearly."
          primaryAction={
            <Button
              to="/browse-items"
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Browse Sample Items
            </Button>
          }
          secondaryAction={
            <Link
              to="/contact"
              className="inline-flex h-12 items-center justify-center rounded-xl px-6 text-base font-semibold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              Contact RECOVPH
            </Link>
          }
        />
      </main>

      <MainFooter />
    </div>
  );
}
