import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  ClipboardList,
  FilePlus2,
  Handshake,
  Info,
  PackageSearch,
  Route,
  ScanSearch,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import {
  CallToAction,
  CategoryCard,
  FeatureCard,
  HeroSection,
  HowItWorksStep,
  SectionHeading,
} from '@/components/common';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { featuredCategoryIds, itemCategories, type ItemCategory } from '@/constants/item-categories';
import { organizationTypes } from '@/constants/organization-types';
import { usePageTitle } from '@/hooks/usePageTitle';

interface RecoveryStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

const recoverySteps: RecoveryStep[] = [
  {
    icon: FilePlus2,
    title: 'Report',
    description: 'A citizen reports a lost or found item with clear, safe details.',
  },
  {
    icon: ScanSearch,
    title: 'Discover',
    description: 'The platform helps identify possible matches using category, place, and time.',
  },
  {
    icon: ShieldCheck,
    title: 'Verify',
    description: 'The rightful owner provides private ownership evidence for review.',
  },
  {
    icon: Handshake,
    title: 'Recover',
    description: 'The item is returned through an appropriate and documented recovery process.',
  },
];

interface FeatureHighlight {
  icon: LucideIcon;
  title: string;
  description: string;
}

const featureHighlights: FeatureHighlight[] = [
  {
    icon: FilePlus2,
    title: 'Lost Item Reporting',
    description: 'A guided report for what was lost, where it was last seen, and when.',
  },
  {
    icon: PackageSearch,
    title: 'Found Item Reporting',
    description: 'A clear record of what was found and who is safely holding it.',
  },
  {
    icon: ScanSearch,
    title: 'Smart Item Matching',
    description: 'Suggested links between lost and found reports using safe, explainable details.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Recovery Claims',
    description: 'Private ownership questions and reviewer checks before any item is released.',
  },
  {
    icon: UsersRound,
    title: 'Community Participation',
    description: 'Citizens help by reporting items and sharing accurate, safe information.',
  },
  {
    icon: Building2,
    title: 'Institutional Coordination',
    description: 'Barangays, schools, transport staff, and establishments work from one shared process.',
  },
  {
    icon: Route,
    title: 'Recovery Tracking',
    description: 'Clear status updates from report to match, verification, and hand-over.',
  },
  {
    icon: ClipboardList,
    title: 'Transparent Documentation',
    description: 'Digital turnover records that show what happened, who handled it, and when.',
  },
];

const featuredCategories = featuredCategoryIds
  .map((id) => itemCategories.find((category) => category.id === id))
  .filter((category): category is ItemCategory => Boolean(category));

const communityImpacts: FeatureHighlight[] = [
  {
    icon: UsersRound,
    title: 'Citizens help citizens',
    description:
      'A single place to report a lost item or turn in something found makes it easier for neighbors to help.',
  },
  {
    icon: Building2,
    title: 'Institutions coordinate locally',
    description:
      'Barangays, LGUs, schools, transport operators, and businesses can follow one shared recovery process.',
  },
  {
    icon: ClipboardCheck,
    title: 'Every hand-over leaves a record',
    description:
      'Documented turnover steps build trust and help institutions stay accountable for items in their care.',
  },
];

export function HomePage() {
  usePageTitle();

  return (
    <div className="min-h-screen bg-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-navy-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <MainHeader />

      <main id="main-content">
        <HeroSection
          eyebrow={
            <>
              <span className="size-2 rounded-full bg-recovery-500" aria-hidden="true" />
              Community-powered lost and found
            </>
          }
          title={
            <>
              Lost Something? Let&apos;s Help You <span className="whitespace-nowrap text-trust-600">Find It.</span>
            </>
          }
          description="A centralized community-powered platform that connects people, institutions, and organizations to help reunite lost belongings with their rightful owners."
          primaryActions={
            <>
              <Button
                to="/get-started?intent=lost"
                size="lg"
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
              >
                Report Lost Item
              </Button>
              <Button
                to="/get-started?intent=found"
                size="lg"
                variant="outline"
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
              >
                Report Found Item
              </Button>
            </>
          }
          secondaryAction={
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <Link
                to="/browse-items"
                className="inline-flex items-center gap-1.5 rounded-lg text-sm font-bold text-navy-950 underline decoration-trust-500 decoration-2 underline-offset-4 transition-colors hover:text-trust-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
              >
                Browse Reported Items
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <span className="text-xs font-medium text-slate-500">UI preview only — live reports are not available yet.</span>
            </p>
          }
          note={
            <p className="flex max-w-xl items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-bold">Coming soon:</span> reporting opens in a later phase. Both report buttons
                open a preparation page; no report is created or saved.
              </span>
            </p>
          }
        />

        <section className="py-20 sm:py-24" aria-labelledby="how-it-works-heading">
          <PageContainer>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="How it works"
                title="From lost to found, in four clear steps."
                description="RECOVPH is designed around a simple recovery journey. Each step is planned to keep private information safe while helping the right item reach the right person."
              />
              <Link
                to="/how-it-works"
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg text-sm font-bold text-trust-700 underline-offset-4 transition-colors hover:text-trust-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 lg:self-auto"
              >
                See the full recovery journey
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <h2 id="how-it-works-heading" className="sr-only">
              How RECOVPH works
            </h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {recoverySteps.map((step, index) => (
                <HowItWorksStep
                  key={step.title}
                  step={index + 1}
                  title={step.title}
                  description={step.description}
                  icon={step.icon}
                />
              ))}
            </ol>
            <p className="mt-5 text-xs leading-5 text-slate-500">
              This is the proposed journey. Reporting, matching, claims, and turnover are not active in Phase 1.
            </p>
          </PageContainer>
        </section>

        <section className="border-y border-line bg-white py-20 sm:py-24" aria-labelledby="features-heading">
          <PageContainer>
            <SectionHeading
              eyebrow="Proposed capabilities"
              title="Built to make recovery simpler, safer, and more coordinated."
              description="These capabilities are planned for later phases. They show the direction of RECOVPH and are not live features yet."
            />
            <h2 id="features-heading" className="sr-only">
              Proposed RECOVPH capabilities
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {featureHighlights.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  badge="Planned"
                />
              ))}
            </div>
          </PageContainer>
        </section>

        <section className="py-20 sm:py-24" aria-labelledby="categories-heading">
          <PageContainer>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Item categories"
                title="A consistent way to describe what was lost or found."
                description="Clear categories help people search faster and help RECOVPH suggest better matches. Sensitive categories such as identification cards will default to private visibility in live use."
              />
              <Button to="/categories" variant="outline" className="self-start lg:self-auto">
                View all 12 categories
              </Button>
            </div>
            <h2 id="categories-heading" className="sr-only">
              Featured item categories
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  to={`/browse-items?preview=1&type=lost&category=${category.id}`}
                  linkLabel="Preview in item browser"
                />
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-slate-500">
              Category links open the item browser with clearly labeled sample cards. They are not real reports.
            </p>
          </PageContainer>
        </section>

        <section className="bg-navy-950 py-20 text-white sm:py-24" aria-labelledby="impact-heading">
          <PageContainer className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-14">
            <div>
              <SectionHeading
                tone="dark"
                eyebrow="Community impact"
                title="Recovery works better when a whole community takes part."
                description="A lost wallet, phone, or school bag is more than an inconvenience. It can hold money, identity, schoolwork, and memories. RECOVPH aims to make recovery more coordinated, transparent, and accessible by connecting the people and institutions already trusted in a community."
              />
              <Link
                to="/organizations"
                className="mt-6 inline-flex items-center gap-1.5 rounded-lg text-sm font-bold text-trust-300 underline-offset-4 transition-colors hover:text-trust-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-300"
              >
                See how organizations can participate
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <h2 id="impact-heading" className="sr-only">
              Community impact
            </h2>
            <ul className="space-y-4">
              {communityImpacts.map((impact) => {
                const Icon = impact.icon;
                return (
                  <li
                    key={impact.title}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 sm:p-6"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/[0.08] text-trust-300 ring-1 ring-inset ring-white/10">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-white">{impact.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-navy-100">{impact.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </PageContainer>
        </section>

        <section className="bg-white py-20 sm:py-24" aria-labelledby="organizations-heading">
          <PageContainer>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="For organizations"
                title="Made for the places where lost items turn up."
                description="Barangays, LGUs, schools, transport operators, terminals, and businesses can all play a role. RECOVPH is designed to give each one a clear, limited, and accountable workspace."
              />
              <Button to="/organizations" variant="outline" className="self-start lg:self-auto">
                Explore organization participation
              </Button>
            </div>
            <h2 id="organizations-heading" className="sr-only">
              Organizations that may participate
            </h2>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {organizationTypes.map((organization) => {
                const Icon = organization.icon;
                return (
                  <li
                    key={organization.id}
                    className="flex items-center gap-3 rounded-2xl border border-line bg-canvas/70 px-4 py-4"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-trust-50 text-trust-700">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold leading-5 text-navy-950">{organization.name}</span>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-line bg-canvas px-4 py-3.5 text-sm leading-6 text-slate-600">
              <Info className="mt-0.5 size-4 shrink-0 text-trust-700" aria-hidden="true" />
              <span>
                No organization has joined, verified, or endorsed RECOVPH yet. Organization accounts and the
                organization portal are planned for a later phase. RECOVPH is not government-owned or officially
                affiliated with any agency.
              </span>
            </p>
          </PageContainer>
        </section>

        <CallToAction
          eyebrow="Phase 1 · Public preview"
          title="Be Part of a More Connected Recovery Community."
          description="RECOVPH is being built step by step. Explore the planned journey today, and prepare to join when accounts and reporting open."
          primaryAction={
            <Button
              to="/get-started"
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Get Started
            </Button>
          }
          secondaryAction={
            <Link
              to="/how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-xl px-6 text-base font-semibold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              How It Works
            </Link>
          }
        />
      </main>

      <MainFooter />
    </div>
  );
}
