import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  Clock3,
  Compass,
  Handshake,
  Info,
  Laptop,
  ShieldCheck,
  Split,
  Target,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { CallToAction } from '@/components/common/CallToAction';
import { PageIntro } from '@/components/common/PageIntro';
import { SectionHeading } from '@/components/common/SectionHeading';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { usePageTitle } from '@/hooks/usePageTitle';

interface ProblemPoint {
  icon: LucideIcon;
  title: string;
  description: string;
}

const problemPoints: ProblemPoint[] = [
  {
    icon: Split,
    title: 'Fragmented reporting',
    description:
      'Lost items are reported separately to barangays, schools, transport offices, establishments, and social media groups. Each keeps its own list, so a found item and its owner may never meet.',
  },
  {
    icon: ShieldCheck,
    title: 'Unclear verification',
    description:
      'Handling a claim can be difficult without a consistent way to ask private ownership questions, review evidence, and record who approved the return.',
  },
  {
    icon: Clock3,
    title: 'Time and trust lost',
    description:
      'Delays make it harder for owners to recover important belongings and put pressure on the offices and staff already holding found items.',
  },
];

interface ApproachPillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

const approachPillars: ApproachPillar[] = [
  {
    icon: UsersRound,
    title: 'Community participation',
    description:
      'Citizens are the first and most important part of recovery. RECOVPH makes it simple to report accurate details and help neighbors find what they lost.',
  },
  {
    icon: Building2,
    title: 'Institutional coordination',
    description:
      'Barangays, LGUs, schools, transport operators, terminals, and businesses gain a shared process for receiving, holding, and releasing found items.',
  },
  {
    icon: Laptop,
    title: 'Responsible digital innovation',
    description:
      'Technology should make recovery clearer, not more complicated. RECOVPH is designed around privacy, accessible design, and accountable records.',
  },
];

const civicObjectives = [
  'Accessible to people with different devices and levels of digital confidence.',
  'Mobile-first, with clear language, readable text, and touch-friendly controls.',
  'Private by default, so sensitive evidence and personal details are never public.',
  'Accountable, with every planned hand-over leaving a clear and reviewable record.',
  'Inclusive, designed to work for communities with different local processes and needs.',
];

const successOutcomes = [
  {
    title: 'For a resident',
    description: 'A person can report a lost item in minutes from a phone and check for possible matches without sharing private details publicly.',
  },
  {
    title: 'For an organization',
    description: 'A barangay, school, or transport office can review possible matches and manage hand-overs through a clear, fair process.',
  },
  {
    title: 'For a community',
    description: 'Citizens and local institutions can collaborate on recovery with transparency and a shared record of what happened.',
  },
];

const phases = [
  {
    label: 'Phase 1',
    title: 'Public website and UI/UX',
    description: 'Public information pages, component system, and a clearly labeled preview of the item browser. This is the current phase.',
    current: true,
  },
  {
    label: 'Phase 2',
    title: 'Accounts, authentication, and reporting',
    description: 'Registration, login, and real lost-item and found-item reporting with private-by-default data handling.',
    current: false,
  },
  {
    label: 'Phase 3',
    title: 'Matching, claims, and recovery',
    description: 'Possible match suggestions, private ownership verification, and documented item turnover.',
    current: false,
  },
  {
    label: 'Phase 4',
    title: 'Organization portals, administration, and pilot',
    description: 'Workspaces for participating organizations, platform administration, and preparation for a limited pilot.',
    current: false,
  },
];

export function AboutPage() {
  usePageTitle('About');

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
        <PageIntro
          eyebrow="About RECOVPH"
          title="A community-powered approach to lost and found."
          description="RECOVPH is a proposed centralized lost-and-found recovery platform for the Philippines. It is being designed to connect citizens with the institutions already trusted in their communities."
        />

        <section className="py-16 sm:py-20" aria-labelledby="what-is-heading">
          <PageContainer className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-trust-700">What RECOVPH is</p>
              <h2 id="what-is-heading" className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.03em] text-navy-950">
                One shared place to report, search, and recover.
              </h2>
              <div className="mt-5 space-y-4 text-base leading-7 text-slate-600">
                <p>
                  Today, a lost wallet might be reported to a barangay, a school office, a transport terminal, and a
                  social media group — all separately. Even when someone turns the item in, the owner may never learn
                  where it is.
                </p>
                <p>
                  RECOVPH is being designed as a centralized platform where citizens can report lost or found items,
                  search for possible matches, and follow a clear recovery process. It does not replace the people and
                  institutions that safely hold items. It gives them a shared way to coordinate.
                </p>
                <p>
                  The project is being built in phases, starting with a public information website and interface
                  design. Reporting, accounts, matching, and claims will only become available after later phases are
                  reviewed and approved.
                </p>
              </div>

              <div className="mt-7 rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6">
                <h3 className="flex items-center gap-2.5 text-base font-bold text-navy-950">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-trust-50 text-trust-700">
                    <Info className="size-4.5" aria-hidden="true" />
                  </span>
                  Project independence
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  RECOVPH is an independent civic technology project. It is not government-owned, government-approved,
                  or officially partnered with any agency, school, or company. Any future participation will be
                  announced only after it is confirmed.
                </p>
              </div>
            </div>

            <aside className="h-fit rounded-3xl border border-trust-200 bg-white p-6 shadow-card sm:p-7" aria-labelledby="project-status-heading">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-trust-700">Project status</p>
              <h2 id="project-status-heading" className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-navy-950">
                Where RECOVPH is now
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Phase 1 builds the public website and interface preview. Accounts, reporting, matching, and recovery
                workflows are not active.
              </p>
              <ol className="mt-6 space-y-3">
                {phases.map((phase) => (
                  <li
                    key={phase.label}
                    className={
                      phase.current
                        ? 'rounded-2xl border border-trust-200 bg-trust-50/70 p-4'
                        : 'rounded-2xl border border-line bg-canvas/60 p-4'
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={
                          phase.current
                            ? 'text-xs font-bold uppercase tracking-[0.12em] text-trust-700'
                            : 'text-xs font-bold uppercase tracking-[0.12em] text-slate-500'
                        }
                      >
                        {phase.label}
                      </p>
                      {phase.current && (
                        <span className="rounded-full bg-trust-600 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.08em] text-white">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold leading-5 text-navy-950">{phase.title}</h3>
                    <p className="mt-1.5 text-xs leading-5 text-slate-600">{phase.description}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-xs leading-5 text-slate-500">
                Phases follow the project roadmap. No completion dates are promised.
              </p>
            </aside>
          </PageContainer>
        </section>

        <section className="border-y border-line bg-white py-16 sm:py-20" aria-labelledby="mission-vision-heading">
          <PageContainer>
            <h2 id="mission-vision-heading" className="sr-only">
              Mission and vision
            </h2>
            <div className="grid gap-5 lg:grid-cols-2">
              <article className="relative overflow-hidden rounded-3xl border border-line bg-canvas/60 p-6 sm:p-8">
                <div aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full bg-trust-100/70" />
                <div className="relative">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-trust-600 text-white">
                    <Target className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-trust-700">Our mission</p>
                  <p className="mt-3 text-balance text-xl font-bold leading-8 tracking-[-0.015em] text-navy-950 sm:text-2xl sm:leading-9">
                    To build a connected, accessible, and accountable lost-and-found recovery ecosystem that helps
                    communities reunite people with their belongings.
                  </p>
                </div>
              </article>

              <article className="relative overflow-hidden rounded-3xl border border-line bg-canvas/60 p-6 sm:p-8">
                <div aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full bg-recovery-100/70" />
                <div className="relative">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-navy-950 text-white">
                    <Compass className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-trust-700">Our vision</p>
                  <p className="mt-3 text-balance text-xl font-bold leading-8 tracking-[-0.015em] text-navy-950 sm:text-2xl sm:leading-9">
                    A Philippines where lost-and-found recovery is more coordinated, transparent, and accessible
                    through community participation and responsible digital innovation.
                  </p>
                </div>
              </article>
            </div>
          </PageContainer>
        </section>

        <section className="py-16 sm:py-20" aria-labelledby="problem-heading">
          <PageContainer>
            <SectionHeading
              eyebrow="Why it is being developed"
              title="Lost and found today is often fragmented and unclear."
              description="Communities already want to help. The missing piece is a shared, trustworthy way to connect the people who lose items, the people who find them, and the organizations that hold them safely."
            />
            <h2 id="problem-heading" className="sr-only">
              The problem RECOVPH aims to address
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {problemPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <article key={point.title} className="rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-trust-50 text-trust-700">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-navy-950">{point.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{point.description}</p>
                  </article>
                );
              })}
            </div>
          </PageContainer>
        </section>

        <section className="border-y border-line bg-white py-16 sm:py-20" aria-labelledby="approach-heading">
          <PageContainer>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
              <SectionHeading
                eyebrow="Proposed community-based approach"
                title="People, institutions, and responsible technology working together."
                description="RECOVPH is not designed as a standalone app that replaces local practice. It is designed as shared civic infrastructure that helps existing community networks cooperate."
              />
              <div>
                <h2 id="approach-heading" className="sr-only">
                  Proposed community-based approach
                </h2>
                <ul className="space-y-4">
                  {approachPillars.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <li
                        key={pillar.title}
                        className="flex items-start gap-4 rounded-2xl border border-line bg-canvas/60 p-5"
                      >
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-navy-950 text-white">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-base font-bold text-navy-950">{pillar.title}</h3>
                          <p className="mt-1.5 text-sm leading-6 text-slate-600">{pillar.description}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              <article className="rounded-3xl border border-line bg-canvas/60 p-6 sm:p-7">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-trust-50 text-trust-700">
                  <Handshake className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-navy-950">Civic technology objectives</h2>
                <ul className="mt-4 space-y-3">
                  {civicObjectives.map((objective) => (
                    <li key={objective} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                      <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-recovery-100 text-recovery-700">
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-3xl border border-line bg-canvas/60 p-6 sm:p-7">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-trust-50 text-trust-700">
                  <Compass className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-navy-950">What long-term success looks like</h2>
                <dl className="mt-4 space-y-4">
                  {successOutcomes.map((outcome) => (
                    <div key={outcome.title} className="border-l-2 border-trust-200 pl-4">
                      <dt className="text-sm font-bold text-navy-950">{outcome.title}</dt>
                      <dd className="mt-1 text-sm leading-6 text-slate-600">{outcome.description}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-xs leading-5 text-slate-500">
                  These are goals, not measured results. RECOVPH has no live users, reports, or recovery statistics yet.
                </p>
              </article>
            </div>
          </PageContainer>
        </section>

        <CallToAction
          eyebrow="Learn more"
          title="See how RECOVPH is meant to work."
          description="Follow a report from submission to recovery, or explore the public preview of the item browser."
          primaryAction={
            <Button
              to="/how-it-works"
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              How It Works
            </Button>
          }
          secondaryAction={
            <Link
              to="/browse-items"
              className="inline-flex h-12 items-center justify-center rounded-xl px-6 text-base font-semibold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              Browse Items
            </Link>
          }
        />
      </main>

      <MainFooter />
    </div>
  );
}
