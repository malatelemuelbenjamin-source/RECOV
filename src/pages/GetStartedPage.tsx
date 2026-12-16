import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Camera,
  Check,
  Clock3,
  FilePlus2,
  Info,
  LockKeyhole,
  MapPin,
  PackageSearch,
  Tags,
  type LucideIcon,
} from 'lucide-react';
import { PageIntro } from '@/components/common/PageIntro';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { usePageTitle } from '@/hooks/usePageTitle';
import { cn } from '@/lib/cn';
import type { ItemReportType } from '@/types';

interface PreparationItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const lostPreparation: PreparationItem[] = [
  {
    icon: Clock3,
    title: 'When it was lost',
    description: 'An approximate date and time window helps narrow possible matches.',
  },
  {
    icon: MapPin,
    title: 'General area',
    description: 'A barangay, landmark, school, terminal, or street area — not your exact home address.',
  },
  {
    icon: Tags,
    title: 'Category and description',
    description: 'Choose the closest category and note the color, brand, and general condition.',
  },
  {
    icon: Camera,
    title: 'A safe photo',
    description: 'If you have one, use a photo that does not show IDs, documents, or private addresses.',
  },
];

const foundPreparation: PreparationItem[] = [
  {
    icon: Clock3,
    title: 'When it was found',
    description: 'An approximate date and time window helps connect the item with a lost report.',
  },
  {
    icon: MapPin,
    title: 'General area',
    description: 'Share a general area or landmark. The exact storage place will stay private.',
  },
  {
    icon: Tags,
    title: 'Category and safe details',
    description: 'Describe what the item looks like without revealing private marks or contents.',
  },
  {
    icon: Building2,
    title: 'Who is holding it',
    description: 'In the live system, found items are turned over through a participating organization or verified drop-off point.',
  },
];

const unavailableFeatures = [
  'Creating an account or signing in',
  'Submitting a lost-item or found-item report',
  'Uploading photos or ownership evidence',
  'Matching, claims, and claim review',
  'Coordinating a hand-over or recovery confirmation',
];

const laterPhases = [
  {
    label: 'Phase 2',
    title: 'Accounts, sign-in, and reporting',
    description: 'Registration, login, and real lost-and-found reporting with private-by-default details.',
  },
  {
    label: 'Phase 3',
    title: 'Matching, claims, and recovery',
    description: 'Possible match suggestions, private ownership verification, and documented hand-overs.',
  },
  {
    label: 'Phase 4',
    title: 'Organization portals and pilot',
    description: 'Verified organization workspaces, platform administration, and preparation for a limited pilot.',
  },
];

function PrepCard({
  intent,
  title,
  description,
  items,
  selected,
}: {
  intent: ItemReportType;
  title: string;
  description: string;
  items: PreparationItem[];
  selected: boolean;
}) {
  const Icon = intent === 'lost' ? FilePlus2 : PackageSearch;

  return (
    <article
      className={cn(
        'flex h-full flex-col rounded-3xl border bg-white p-5 shadow-card sm:p-6',
        selected ? 'border-trust-500 ring-2 ring-trust-500/15' : 'border-line',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-trust-50 text-trust-700">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        {selected && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-trust-700 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.08em] text-white">
            <Check className="size-3" strokeWidth={3} aria-hidden="true" />
            You selected this
          </span>
        )}
      </div>
      <h2 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-navy-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <ul className="mt-5 space-y-3">
        {items.map((item) => {
          const ItemIcon = item.icon;
          return (
            <li key={item.title} className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-canvas text-trust-700">
                <ItemIcon className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm leading-6 text-slate-600">
                <span className="block font-bold text-navy-950">{item.title}</span>
                {item.description}
              </span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export function GetStartedPage() {
  usePageTitle('Get Started');
  const [searchParams] = useSearchParams();
  const intentParam = searchParams.get('intent');
  const intent: ItemReportType | null = intentParam === 'lost' || intentParam === 'found' ? intentParam : null;

  const pageTitle =
    intent === 'lost'
      ? 'Reporting a lost item is coming soon.'
      : intent === 'found'
        ? 'Reporting a found item is coming soon.'
        : 'Get started with RECOVPH.';

  const pageDescription =
    intent === 'lost'
      ? 'You are in the right place for a lost-item report. Reporting opens in a later phase. This preparation page explains what to gather and what is not available yet.'
      : intent === 'found'
        ? 'You are in the right place for a found-item report. Reporting opens in a later phase. This preparation page explains what to gather and what is not available yet.'
        : 'Accounts and reporting are not open yet. This preparation page explains how RECOVPH will work, what you can prepare, and which features are planned for later phases.';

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
        <PageIntro eyebrow="Get Started · Preparation page" title={pageTitle} description={pageDescription} />

        <section className="py-12 sm:py-16" aria-labelledby="preparation-heading">
          <PageContainer>
            <div className="flex items-start gap-3.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 sm:p-5">
              <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <p>
                <span className="font-bold">No report has started and nothing has been saved.</span> This page is
                informational. Reporting and account features belong to Phase 2 and will open only after Phase 1 is
                reviewed and approved.
              </p>
            </div>

            <div className="mt-12">
              <h2 id="preparation-heading" className="text-2xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-3xl">
                What you can prepare
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
                When reporting opens, a clear report with safe details will be easier to match. Here is what you can
                gather now — without sending it to RECOVPH yet.
              </p>
            </div>

            <div className="mt-7 grid gap-5 lg:grid-cols-2">
              <PrepCard
                intent="lost"
                title="If you lost an item"
                description="A lost-item report will describe what is missing so the platform can look for possible matches."
                items={lostPreparation}
                selected={intent === 'lost'}
              />
              <PrepCard
                intent="found"
                title="If you found an item"
                description="A found-item report will record what was turned in and where it is being kept safely."
                items={foundPreparation}
                selected={intent === 'found'}
              />
            </div>

            <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-line bg-white px-4 py-3.5 text-sm leading-6 text-slate-600">
              <LockKeyhole className="mt-0.5 size-4 shrink-0 text-trust-700" aria-hidden="true" />
              <span>
                Keep private details private. Never post or send passwords, ID numbers, or ownership evidence through a
                public page. In the live system, evidence will go through a protected claim review.
              </span>
            </p>
          </PageContainer>
        </section>

        <section className="border-y border-line bg-white py-16 sm:py-20" aria-labelledby="not-available-heading">
          <PageContainer className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-trust-700">Current limits</p>
              <h2 id="not-available-heading" className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.03em] text-navy-950">
                What is not available yet
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Phase 1 builds the public website and interface preview. These actions are intentionally switched off so
                nothing pretends to work before its phase begins.
              </p>
              <ul className="mt-6 space-y-2.5">
                {unavailableFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                      <span className="h-0.5 w-2 rounded-full bg-slate-400" aria-hidden="true" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl bg-canvas p-5">
                <h3 className="text-sm font-bold text-navy-950">What you can do right now</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Explore the interface preview, try the sample item browser, and read how organizations may take part
                  in later phases.
                </p>
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <Button to="/browse-items" rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}>
                    Browse sample items
                  </Button>
                  <Button to="/how-it-works" variant="outline">
                    Read How It Works
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-trust-700">What comes next</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.03em] text-navy-950">
                Planned in later phases
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Features will open in stages, and each stage will be reviewed before the next begins. No completion
                dates are promised.
              </p>
              <ol className="mt-6 space-y-4">
                {laterPhases.map((phase) => (
                  <li key={phase.label} className="rounded-2xl border border-line bg-canvas/60 p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-trust-700">{phase.label}</p>
                    <h3 className="mt-1.5 text-base font-bold text-navy-950">{phase.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-600">{phase.description}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-sm leading-6 text-slate-600">
                Have a question in the meantime? The{' '}
                <Link
                  to="/contact"
                  className="font-bold text-trust-700 underline underline-offset-4 hover:text-trust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
                >
                  Contact page
                </Link>{' '}
                explains the current limits and validates messages locally.
              </p>
            </div>
          </PageContainer>
        </section>

        <section className="py-14 sm:py-16">
          <PageContainer>
            <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-line bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-7">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-trust-700">Meanwhile</p>
                <h2 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-navy-950 sm:text-2xl">
                  See the item browser before live reports open.
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  The Browse Items preview uses clearly labeled sample cards so you can try tabs, search, and filters
                  today. Sample cards are not real reports.
                </p>
              </div>
              <Button
                to="/browse-items"
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                className="w-full sm:w-auto"
              >
                Open Browse Items
              </Button>
            </div>
          </PageContainer>
        </section>
      </main>

      <MainFooter />
    </div>
  );
}
