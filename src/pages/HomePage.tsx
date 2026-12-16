import { useCallback, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Bus,
  Check,
  ChevronRight,
  ClipboardList,
  FilePlus2,
  GraduationCap,
  Handshake,
  Landmark,
  LockKeyhole,
  Route,
  ScanSearch,
  ShieldCheck,
  Store,
  UserRound,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { DataTable, type DataTableColumn } from '@/components/ui/DataTable';
import { Dialog } from '@/components/ui/Dialog';
import { StatusBadge, type StatusKind } from '@/components/ui/StatusBadge';
import { siteConfig } from '@/config/site';
import { accountTypeGroups } from '@/constants/account-types';
import type { AccountType } from '@/features/authentication/types';

const stakeholders = [
  'Citizens',
  'Barangays',
  'Municipal LGUs',
  'Provincial LGUs',
  'Schools',
  'Transport operators',
  'Businesses',
  'Platform administrators',
];

interface Objective {
  icon: LucideIcon;
  title: string;
  description: string;
}

const objectives: Objective[] = [
  {
    icon: FilePlus2,
    title: 'Fast, simple reports',
    description:
      'Citizens record a lost or found item in clear steps, with the details that matter for a match: category, place, time, and photos.',
  },
  {
    icon: ScanSearch,
    title: 'Thoughtful matching',
    description:
      'The platform compares category, place, time, and description to surface likely matches without exposing private answers.',
  },
  {
    icon: LockKeyhole,
    title: 'Secure ownership checks',
    description:
      'Claimants answer private verification questions. Only authorized reviewers can see the evidence.',
  },
  {
    icon: Route,
    title: 'Visible recovery progress',
    description:
      'Reports, claims, and recovery cases move through clear statuses, so both sides know the next step.',
  },
  {
    icon: UsersRound,
    title: 'One shared workspace',
    description:
      'Barangays, LGUs, schools, transport operators, and businesses coordinate hand-overs in one place.',
  },
  {
    icon: ClipboardList,
    title: 'Accountable records',
    description:
      'Digital turnover records and recovery statistics show what happened, who handled it, and when.',
  },
];

interface RecoveryStep {
  icon: LucideIcon;
  title: string;
  preview: string;
  description: string;
}

const recoverySteps: RecoveryStep[] = [
  {
    icon: FilePlus2,
    title: 'Report',
    preview: 'Capture clear lost or found item details.',
    description:
      'A citizen or participating institution records what was lost or found, with category, place, time, and photos.',
  },
  {
    icon: ScanSearch,
    title: 'Match',
    preview: 'Surface likely matches for review.',
    description:
      'The platform compares category, place, time, and description to surface likely matches for review.',
  },
  {
    icon: ShieldCheck,
    title: 'Verify',
    preview: 'Check ownership through private answers.',
    description:
      'Claimants answer private questions. Authorized reviewers check the evidence before a claim is approved.',
  },
  {
    icon: Handshake,
    title: 'Recover',
    preview: 'Record the hand-over and close the case.',
    description:
      'The item is returned at a safe hand-over point. A turnover record closes the recovery trail.',
  },
];

const accountTypeIcons: Record<AccountType, LucideIcon> = {
  citizen: UserRound,
  barangay_administrator: Building2,
  lgu_administrator: Landmark,
  school_administrator: GraduationCap,
  transport_operator: Bus,
  business_administrator: Store,
  organization_staff: UsersRound,
  platform_administrator: ShieldCheck,
  super_administrator: LockKeyhole,
};

interface FoundationRow {
  id: string;
  area: string;
  status: StatusKind;
  meaning: string;
}

const foundationRows: FoundationRow[] = [
  {
    id: 'app-shell',
    area: 'Application shell and public home',
    status: 'ready',
    meaning: 'Responsive React, Vite, and TypeScript build with a real public landing page.',
  },
  {
    id: 'design-system',
    area: 'Design system and shared components',
    status: 'ready',
    meaning: 'Brand tokens plus buttons, fields, cards, tables, dialogs, navigation, and state components.',
  },
  {
    id: 'plans',
    area: 'Architecture, data, and security plans',
    status: 'ready',
    meaning: 'System design, 15-table database blueprint, RLS model, and security plan in /docs.',
  },
  {
    id: 'supabase',
    area: 'Supabase integration layer',
    status: 'prepared',
    meaning: 'Client wrapper and environment template are ready. No project is connected and no migration is applied.',
  },
  {
    id: 'future-features',
    area: 'Accounts, reporting, and recovery',
    status: 'planned',
    meaning: 'Starts only after Phase 0 approval. No placeholder portals or fake records are included.',
  },
];

const foundationColumns: DataTableColumn<FoundationRow>[] = [
  {
    id: 'area',
    header: 'Foundation area',
    cell: (row) => <span className="font-semibold text-navy-950">{row.area}</span>,
    className: 'min-w-52',
  },
  {
    id: 'status',
    header: 'Status',
    cell: (row) => <StatusBadge status={row.status} />,
    className: 'whitespace-nowrap',
  },
  {
    id: 'meaning',
    header: 'What it means',
    cell: (row) => <span className="leading-6">{row.meaning}</span>,
    className: 'min-w-72',
  },
];

interface PhaseOverview {
  phase: string;
  title: string;
  note: string;
  current?: boolean;
}

const phases: PhaseOverview[] = [
  {
    phase: 'Phase 0',
    title: 'Foundation',
    note: 'You are here. Ready for review.',
    current: true,
  },
  {
    phase: 'Phase 1',
    title: 'Identity and access',
    note: 'Next, after approval.',
  },
  {
    phase: 'Phase 2',
    title: 'Reporting and discovery',
    note: 'Lost and found reports.',
  },
  {
    phase: 'Phase 3',
    title: 'Matching and recovery',
    note: 'Claims and turnover records.',
  },
  {
    phase: 'Phase 4',
    title: 'Institutional operations',
    note: 'Portals, analytics, and admin.',
  },
];

const foundationHighlights = [
  'Responsive application shell and public home',
  'Reusable design system and project tokens',
  'Architecture, database, and security documentation',
  'Supabase client wrapper with no live connection',
  'TypeScript, lint, and production build checks',
];

const notActiveYet = [
  'Citizen registration and sign-in',
  'Lost and found report forms',
  'Public item search and matching',
  'Claims, recovery cases, and turnover records',
  'Organization and admin portals',
];

export function HomePage() {
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  const openStatus = useCallback(() => setIsStatusOpen(true), []);
  const closeStatus = useCallback(() => setIsStatusOpen(false), []);

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-navy-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <PublicHeader onOpenStatus={openStatus} />

      <main id="main-content">
        <section className="relative isolate overflow-hidden border-b border-line">
          <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-b from-trust-50 via-canvas to-canvas" />
          <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-60" />
          <div aria-hidden="true" className="absolute -left-32 top-10 -z-10 size-96 rounded-full bg-trust-200/40 blur-3xl" />
          <div aria-hidden="true" className="absolute -right-24 top-24 -z-10 size-[28rem] rounded-full bg-recovery-100/60 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12 lg:px-8 lg:pb-28 lg:pt-24">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white/85 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-navy-700 shadow-xs backdrop-blur">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-recovery-500 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-recovery-500" />
                </span>
                {siteConfig.phaseLabel}
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-trust-700 sm:text-sm">
                {siteConfig.fullName}
              </p>

              <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-navy-950 sm:text-5xl lg:text-[3.25rem] xl:text-[3.55rem]">
                <span className="block">Lost today. Found tomorrow.</span>
                <span className="mt-1 block sm:mt-1.5">
                  <span className="relative inline-block text-trust-600">
                    Recovered together.
                    <svg
                      viewBox="0 0 420 14"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute -bottom-2 left-0 h-2.5 w-full text-recovery-500/70 sm:-bottom-3 sm:h-3"
                    >
                      <path d="M4 9.5C80 3.5 168 2.5 240 6.5C310 10.4 374 7.7 416 5" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                    </svg>
                  </span>
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {siteConfig.name} is a planned unified platform for lost-and-found reporting, item discovery, ownership
                verification, and recovery coordination. One secure place for citizens and institutions to work
                together.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#how-it-works" size="lg" rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}>
                  See how recovery will work
                </Button>
                <Button href="#account-types" variant="outline" size="lg">
                  Who it is built for
                </Button>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-slate-600">
                {['Free-tier first', 'Private by design', 'Institution-ready'].map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <span className="flex size-5 items-center justify-center rounded-full bg-recovery-100 text-recovery-700">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-5 -z-10 rounded-[2.75rem] bg-gradient-to-br from-trust-100/80 via-white to-recovery-100/70 blur-2xl"
              />

              <div className="relative rounded-[2rem] border border-white bg-white/95 p-4 shadow-float backdrop-blur sm:p-5">
                <div className="flex items-start justify-between gap-4 rounded-[1.5rem] bg-navy-950 p-5 text-white sm:p-6">
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-trust-300">
                      Recovery journey
                    </p>
                    <h2 className="mt-2 text-balance text-xl font-bold leading-snug sm:text-2xl">
                      A clear path from report to return.
                    </h2>
                  </div>
                  <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-[0.68rem] font-semibold text-trust-100 ring-1 ring-inset ring-white/15">
                    Preview
                  </span>
                </div>

                <ol className="mt-4 space-y-2.5">
                  {recoverySteps.map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <li
                        key={step.title}
                        className="flex items-center gap-3.5 rounded-2xl border border-line/80 bg-white px-4 py-3.5"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-trust-50 text-trust-700">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-navy-950">
                            {index + 1}. {step.title}
                          </span>
                          <span className="block text-xs leading-5 text-slate-500">{step.preview}</span>
                        </span>
                        {index < recoverySteps.length - 1 ? (
                          <ChevronRight className="size-4 shrink-0 text-slate-300" aria-hidden="true" />
                        ) : (
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-recovery-100 text-recovery-700">
                            <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-4 flex items-start gap-3 rounded-2xl bg-recovery-50 px-4 py-3.5 ring-1 ring-inset ring-recovery-600/10">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-recovery-700" aria-hidden="true" />
                  <p className="text-xs leading-5 text-recovery-700">
                    <span className="font-bold">Privacy rule:</span> Ownership answers and exact hand-over places stay
                    private to authorized people.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-3 hidden items-center gap-2.5 rounded-2xl border border-line bg-white px-4 py-3 shadow-card sm:flex lg:-left-6">
                <Handshake className="size-5 shrink-0 text-trust-600" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-navy-950">Built for shared responsibility</p>
                  <p className="text-[0.68rem] text-slate-500">Citizens, institutions, and accountable records</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Who RECOVPH connects" className="border-b border-line bg-white/80">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-7 sm:px-6 lg:flex-row lg:gap-8 lg:px-8">
            <p className="shrink-0 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Built to connect</p>
            <ul className="flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {stakeholders.map((stakeholder) => (
                <li
                  key={stakeholder}
                  className="rounded-full border border-line bg-canvas/70 px-3.5 py-1.5 text-sm font-semibold text-navy-800"
                >
                  {stakeholder}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="why-recovph" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <Badge tone="info">Why RECOVPH</Badge>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-[-0.03em] text-navy-950 sm:text-4xl">
                Less lost. Less guesswork. More returns.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                RECOVPH brings scattered lost-and-found efforts into one secure workflow, so a found wallet, phone, or
                bag has a clear path back to its owner.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {objectives.map((objective) => {
                const Icon = objective.icon;
                return (
                  <Card
                    key={objective.title}
                    className="h-full transition duration-200 hover:-translate-y-0.5 hover:shadow-float"
                  >
                    <CardHeader className="pb-6">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-trust-50 text-trust-700">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <CardTitle className="mt-5 text-lg">{objective.title}</CardTitle>
                      <CardDescription>{objective.description}</CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-24 border-y border-line bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Badge tone="warning" dot>
                  Planned workflow
                </Badge>
                <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-[-0.03em] text-navy-950 sm:text-4xl">
                  Four clear steps from lost to recovered.
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  This is the workflow RECOVPH is designed around. It is not active in the Phase 0 foundation.
                </p>
              </div>
              <p className="max-w-xs text-sm leading-6 text-slate-500 lg:text-right">
                Ownership evidence stays private. Only authorized reviewers and the right institution see the details
                they need.
              </p>
            </div>

            <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {recoverySteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.title}
                    className="flex h-full flex-col rounded-2xl border border-line bg-canvas/60 p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-navy-950 text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="text-4xl font-extrabold tracking-[-0.05em] text-navy-100" aria-hidden="true">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold tracking-[-0.01em] text-navy-950">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section id="account-types" className="scroll-mt-24 bg-navy-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <Badge tone="onDark" dot>
                Role-based access
              </Badge>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
                Nine account types. One clear permission model.
              </h2>
              <p className="mt-4 text-base leading-7 text-navy-100">
                Access will come from a platform role plus organization membership. The institution type sets the
                label: barangay, LGU, school, transport, or business.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {accountTypeGroups.map((group) => (
                <article
                  key={group.id}
                  className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.045] p-5 sm:p-6"
                >
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-trust-300">{group.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-navy-100">{group.description}</p>
                  <ul className="mt-5 space-y-4 border-t border-white/10 pt-5">
                    {group.types.map((type) => {
                      const Icon = accountTypeIcons[type.id];
                      return (
                        <li key={type.id} className="flex gap-3">
                          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-trust-200 ring-1 ring-inset ring-white/10">
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-sm font-bold text-white">{type.label}</p>
                            <p className="mt-1 text-xs leading-5 text-navy-200">{type.summary}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:items-center sm:p-5">
              <LockKeyhole className="mt-0.5 size-5 shrink-0 text-trust-300 sm:mt-0" aria-hidden="true" />
              <p className="text-sm leading-6 text-navy-100">
                <span className="font-bold text-white">Enforced in the backend.</span> Row Level Security policies
                decide what each user can load or change. Menus only reflect those rules; they never grant access.
              </p>
            </div>
          </div>
        </section>

        <section id="roadmap" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <Badge tone="success" dot>
                Phase 0 status
              </Badge>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-[-0.03em] text-navy-950 sm:text-4xl">
                A foundation built for review, not shortcuts.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Phase 0 delivers the structure, plans, and shared UI. It does not open accounts or live recovery
                workflows.
              </p>
            </div>

            <DataTable
              className="mt-10"
              columns={foundationColumns}
              rows={foundationRows}
              getRowKey={(row) => row.id}
              caption="Phase 0 foundation status"
            />

            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {phases.map((phase) => (
                <li
                  key={phase.phase}
                  aria-current={phase.current ? 'step' : undefined}
                  className={
                    phase.current
                      ? 'rounded-2xl bg-navy-950 p-5 text-white shadow-float'
                      : 'rounded-2xl border border-line bg-white p-5'
                  }
                >
                  <p
                    className={
                      phase.current
                        ? 'text-[0.68rem] font-bold uppercase tracking-[0.16em] text-trust-300'
                        : 'text-[0.68rem] font-bold uppercase tracking-[0.16em] text-trust-700'
                    }
                  >
                    {phase.phase}
                  </p>
                  <h3 className={phase.current ? 'mt-2 text-sm font-bold text-white' : 'mt-2 text-sm font-bold text-navy-950'}>
                    {phase.title}
                  </h3>
                  <p className={phase.current ? 'mt-1.5 text-xs leading-5 text-navy-100' : 'mt-1.5 text-xs leading-5 text-slate-500'}>
                    {phase.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pb-20 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-12 text-white shadow-float sm:px-10 sm:py-14 lg:px-14">
              <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full bg-trust-500/25 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-28 left-1/3 size-64 rounded-full bg-recovery-500/15 blur-3xl" />

              <div className="relative max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-trust-300">Phase 0 · Foundation</p>
                <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                  Trust starts before the first report.
                </h2>
                <p className="mt-4 text-base leading-7 text-navy-100">
                  The foundation is ready for review. Accounts, reporting, and recovery workflows stay closed until
                  Phase 0 is approved and Phase 1 begins.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    variant="secondary"
                    onClick={openStatus}
                    rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                  >
                    Review foundation status
                  </Button>
                  <a
                    href="#top"
                    className="inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                  >
                    Back to top
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter onOpenStatus={openStatus} />

      <Dialog
        open={isStatusOpen}
        onClose={closeStatus}
        title="Phase 0 foundation status"
        description="What is ready now, what is prepared, and what stays closed until approval."
        footer={
          <Button variant="primary" onClick={closeStatus}>
            Close
          </Button>
        }
      >
        <div className="space-y-5">
          <div className="rounded-2xl bg-recovery-50 p-4 ring-1 ring-inset ring-recovery-600/15 sm:p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-recovery-700">
              <ShieldCheck className="size-4" aria-hidden="true" />
              Ready in this foundation
            </h3>
            <ul className="mt-3 space-y-2.5">
              {foundationHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-recovery-700">
                  <Check className="mt-1 size-4 shrink-0" strokeWidth={3} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-navy-950">Not active in this build</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {notActiveYet.join(', ')}. These belong to later phases and are listed in the route and phase plans.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-canvas p-4 text-sm leading-6 text-slate-600">
            <span className="font-bold text-navy-950">Next step:</span> connect a Supabase project, review the database
            blueprint, then begin Phase 1 with schema, Row Level Security, and authentication.
          </div>
        </div>
      </Dialog>
    </div>
  );
}
