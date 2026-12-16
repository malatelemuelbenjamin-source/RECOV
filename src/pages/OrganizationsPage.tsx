import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ClipboardList,
  Info,
  LayoutDashboard,
  LockKeyhole,
  MessageCircle,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { CallToAction } from '@/components/common/CallToAction';
import { OrganizationCard } from '@/components/common/OrganizationCard';
import { PageIntro } from '@/components/common/PageIntro';
import { SectionHeading } from '@/components/common/SectionHeading';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { PageContainer } from '@/components/layout/PageContainer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { organizationTypes } from '@/constants/organization-types';
import { usePageTitle } from '@/hooks/usePageTitle';

interface ParticipationStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

const participationSteps: ParticipationStep[] = [
  {
    icon: MessageCircle,
    title: 'Inquiry',
    description:
      'Share your interest through the Contact page and tell us which type of organization you represent and where you operate.',
  },
  {
    icon: ClipboardList,
    title: 'Review',
    description:
      'The RECOVPH team reviews the inquiry and explains the proposed participation model, roles, and responsibilities.',
  },
  {
    icon: ShieldCheck,
    title: 'Verification',
    description:
      'Before any account is created, the organization and its authorized contacts will be verified through an approved process.',
  },
  {
    icon: UsersRound,
    title: 'Onboarding',
    description:
      'Authorized staff receive role-based access under one organization account. Shared logins will never be used.',
  },
  {
    icon: LayoutDashboard,
    title: 'Pilot participation',
    description:
      'Organizations join a limited pilot with clear procedures for holding, reviewing, and releasing items before any wider rollout.',
  },
];

const portalNavItems: Array<{ label: string; icon: LucideIcon; active?: boolean }> = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Reports', icon: ClipboardList },
  { label: 'Recovery queue', icon: ShieldCheck },
  { label: 'Members', icon: UsersRound },
];

const portalMetrics = [
  { label: 'Open found items', value: '—' },
  { label: 'Claims awaiting review', value: '—' },
  { label: 'Hand-overs this month', value: '—' },
];

export function OrganizationsPage() {
  usePageTitle('Organizations');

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
          eyebrow="For Organizations"
          title="A shared recovery process for the institutions communities already trust."
          description="Barangays, LGUs, schools, transport operators, terminals, businesses, and community institutions can all help items find their way home. This page explains the proposed participation model for each type of organization."
        />

        <section className="py-12 sm:py-16" aria-labelledby="organization-types-heading">
          <PageContainer>
            <div className="flex items-start gap-3.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 sm:p-5">
              <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <p>
                <span className="font-bold">No organization has joined or been verified yet.</span> Everything on this
                page describes a proposed model. Organization accounts, verification, and the organization portal are
                planned for a later phase. RECOVPH is not government-owned or officially partnered with any agency.
              </p>
            </div>

            <div className="mt-12">
              <SectionHeading
                eyebrow="Who can participate"
                title="Eight organization types, one coordinated process."
                description="Each organization type has different responsibilities and custody practices. The proposed benefits and participation model below are starting points for discussion, not final agreements."
              />
            </div>
            <h2 id="organization-types-heading" className="sr-only">
              Organization types
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {organizationTypes.map((organization) => (
                <OrganizationCard key={organization.id} organization={organization} />
              ))}
            </div>
          </PageContainer>
        </section>

        <section className="border-y border-line bg-white py-16 sm:py-20" aria-labelledby="participation-heading">
          <PageContainer>
            <SectionHeading
              eyebrow="Proposed participation process"
              title="From inquiry to active participant, in five clear steps."
              description="Participation will be deliberate and verified. Organizations will not be able to create privileged accounts on their own."
            />
            <h2 id="participation-heading" className="sr-only">
              Proposed participation process
            </h2>

            <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              {participationSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={step.title} className="flex h-full flex-col rounded-2xl border border-line bg-canvas/60 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-navy-950 text-white">
                        <Icon className="size-4.5" aria-hidden="true" />
                      </span>
                      <span className="text-2xl font-extrabold tracking-[-0.04em] text-navy-200" aria-hidden="true">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-navy-950">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                  </li>
                );
              })}
            </ol>

            <p className="mt-5 text-xs leading-5 text-slate-500">
              Steps shown are a proposal. No inquiry creates an account, and no onboarding is available in Phase 1.
            </p>
          </PageContainer>
        </section>

        <section className="py-16 sm:py-20" aria-labelledby="portal-preview-heading">
          <PageContainer>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Future organization portal"
                title="A look at the planned workspace."
                description="The organization portal is planned for a later phase. The static preview below shows the intended layout only. It is not interactive, displays no live data, and no account can sign in."
              />
              <Badge tone="warning" dot className="self-start lg:self-auto">
                Planned for a later phase
              </Badge>
            </div>

            <h2 id="portal-preview-heading" className="sr-only">
              Organization portal preview
            </h2>

            <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-card">
              <div className="flex items-center justify-between gap-3 border-b border-line bg-navy-50/70 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-navy-200" />
                  <span className="size-2.5 rounded-full bg-navy-200" />
                  <span className="size-2.5 rounded-full bg-navy-200" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                  Static layout preview · no live data
                </p>
              </div>

              <div
                role="img"
                aria-label="Static preview of the planned organization portal. It shows a sidebar with Overview, Reports, Recovery queue, and Members, plus placeholder summary tiles with no data and an example activity panel."
                className="grid sm:grid-cols-[13rem_minmax(0,1fr)]"
              >
                <div className="hidden border-r border-line bg-navy-950 p-4 sm:block">
                  <div className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2.5">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-trust-500/20 text-trust-300">
                      <LayoutDashboard className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-trust-300">Planned</p>
                      <p className="text-xs font-bold text-white">Organization portal</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5">
                    {portalNavItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className={
                            item.active
                              ? 'flex items-center gap-2.5 rounded-xl bg-white/10 px-3 py-2.5 text-xs font-semibold text-white'
                              : 'flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium text-navy-100'
                          }
                        >
                          <Icon className="size-4" aria-hidden="true" />
                          {item.label}
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-6 rounded-xl border border-white/10 p-3">
                    <p className="flex items-center gap-1.5 text-[0.65rem] font-bold text-trust-300">
                      <LockKeyhole className="size-3" aria-hidden="true" />
                      Role-based access
                    </p>
                    <p className="mt-1.5 text-[0.68rem] leading-5 text-navy-100">
                      Access will be limited to verified members of one organization.
                    </p>
                  </div>
                </div>

                <div className="min-w-0 bg-canvas/60 p-4 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-trust-700">
                        Organization overview
                      </p>
                      <p className="mt-1 text-lg font-extrabold tracking-[-0.02em] text-navy-950">
                        Example workspace layout
                      </p>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.08em] text-slate-500 ring-1 ring-inset ring-line">
                      No live data
                    </span>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {portalMetrics.map((metric) => (
                      <div key={metric.label} className="rounded-2xl border border-line bg-white p-4">
                        <p className="text-[0.68rem] font-semibold text-slate-500">{metric.label}</p>
                        <p className="mt-2 text-2xl font-extrabold text-navy-200" aria-hidden="true">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-[0.65rem] text-slate-400">Placeholder — no data</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-2xl border border-line bg-white p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-bold text-navy-950">Recovery queue</p>
                      <span className="text-[0.65rem] font-semibold text-slate-400">Planned layout</span>
                    </div>
                    <div className="mt-4 space-y-2.5" aria-hidden="true">
                      {[0, 1, 2].map((row) => (
                        <div key={row} className="flex items-center gap-3 rounded-xl border border-line bg-canvas/60 p-3">
                          <span className="size-9 shrink-0 rounded-lg bg-navy-100" />
                          <div className="min-w-0 flex-1 space-y-1.5">
                            <div className="h-2.5 w-2/3 rounded-full bg-navy-100" />
                            <div className="h-2 w-2/5 rounded-full bg-navy-50" />
                          </div>
                          <span className="h-6 w-16 shrink-0 rounded-full bg-navy-50" />
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-xs leading-5 text-slate-500">
                      In the live portal, authorized staff will review reports, claims, and turnover tasks here.
                      Placeholder rows are not records.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                'Planned: one organization account with role-based access for authorized staff.',
                'Planned: private claim review and turnover tools for items held by the organization.',
                'Planned: clear activity records that support accountability and local reporting.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 rounded-2xl border border-line bg-white px-4 py-3.5 text-sm leading-6 text-slate-600">
                  <Check className="mt-1 size-4 shrink-0 text-trust-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </PageContainer>
        </section>

        <CallToAction
          eyebrow="Organization inquiries"
          title="Interested in participating when the portal opens?"
          description="Share your interest through the contact page. In Phase 1, the contact form validates your message locally but does not deliver or store it, and no account is created."
          primaryAction={
            <Button
              to="/contact?subject=organization"
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Start an Organization Inquiry
            </Button>
          }
          secondaryAction={
            <Link
              to="/how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-xl px-6 text-base font-semibold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              See the Recovery Journey
            </Link>
          }
        />
      </main>

      <MainFooter />
    </div>
  );
}
