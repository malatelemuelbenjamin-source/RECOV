import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  FilePlus2,
  Handshake,
  Info,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
  TriangleAlert,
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

interface StageDetail {
  title: string;
  description: string;
}

interface JourneyStage {
  letter: 'A' | 'B' | 'C' | 'D';
  title: string;
  subtitle: string;
  icon: LucideIcon;
  details: StageDetail[];
  note?: string;
}

const journeyStages: JourneyStage[] = [
  {
    letter: 'A',
    title: 'Reporting',
    subtitle: 'A citizen starts the journey with a clear, structured report for a lost or found item.',
    icon: FilePlus2,
    details: [
      {
        title: 'Lost-item report',
        description: 'The owner or a helper records what was lost, when, and the general area where it was last seen.',
      },
      {
        title: 'Found-item report',
        description: 'A finder records what was found and which participating office or establishment is safely holding it.',
      },
      {
        title: 'Item description',
        description: 'A category, short title, color, brand, and other helpful details make the item easier to recognize.',
      },
      {
        title: 'Photo',
        description: 'A clear photo helps with identification. Photos must not show private documents, IDs, or home addresses.',
      },
      {
        title: 'Approximate location and date',
        description: 'A general area such as a barangay, terminal, school, or landmark — never an exact private address.',
      },
    ],
    note: 'Found reports will only be accepted through participating organizations or verified drop-off points in the live system.',
  },
  {
    letter: 'B',
    title: 'Discovery',
    subtitle: 'The platform and the community help surface possible matches using safe, limited details.',
    icon: ScanSearch,
    details: [
      {
        title: 'Search by item category',
        description: 'Browse or filter by one of the 12 standard item categories to narrow the list quickly.',
      },
      {
        title: 'Search by location',
        description: 'Filter by municipality or city and compare general areas where items were lost or turned in.',
      },
      {
        title: 'Search by date',
        description: 'A date range helps connect a lost report with a found report from the same period.',
      },
      {
        title: 'Potential matching',
        description: 'Planned matching will suggest possible pairs using category, place, and time, leaving final judgment to a person.',
      },
    ],
    note: 'Matching suggestions are planned for Phase 3. They are not active in the current public preview.',
  },
  {
    letter: 'C',
    title: 'Verification',
    subtitle: 'Before an item is released, ownership is checked privately and fairly.',
    icon: ShieldCheck,
    details: [
      {
        title: 'Private ownership questions',
        description: 'The claimant answers details that only the true owner would know, such as a hidden mark or lock-screen detail.',
      },
      {
        title: 'Supporting evidence',
        description: 'Receipts, photos, or other proof are uploaded privately for an authorized reviewer to examine.',
      },
      {
        title: 'Claim review',
        description: 'A reviewer checks the answers and evidence against the report and approves, asks for more detail, or declines the claim.',
      },
    ],
    note: 'Claim features are planned for Phase 3. RECOVPH does not accept claims or evidence in the current preview.',
  },
  {
    letter: 'D',
    title: 'Recovery',
    subtitle: 'The item is returned through a coordinated, documented hand-over.',
    icon: Handshake,
    details: [
      {
        title: 'Coordinated item turnover',
        description: 'The holding organization and the verified owner agree on a safe time and place for the hand-over.',
      },
      {
        title: 'Recovery confirmation',
        description: 'Both sides confirm that the item was returned, closing the case with a clear status.',
      },
      {
        title: 'Documentation',
        description: 'A digital record notes the hand-over date, the organization involved, and the case outcome for accountability.',
      },
    ],
    note: 'Recovery tracking and turnover records are planned for Phase 3. No item can be recovered through this website yet.',
  },
];

const publicDetails = [
  'Item category and a general description',
  'Approximate area, such as a barangay or landmark',
  'Date range when the item was lost or found',
  'A public reference code for follow-up',
];

const privateDetails = [
  'Full name and contact information of the reporter',
  'Ownership evidence, answers, and uploaded proof',
  'Exact hand-over location and meeting details',
  'Reviewer notes and internal case history',
];

const faqs = [
  {
    question: 'Can I report a lost or found item right now?',
    answer:
      'No. Reporting is planned for Phase 2. The report buttons on this website open an informational preparation page that explains what will be possible once reporting opens. No report is created or saved in the current phase.',
  },
  {
    question: 'Will my contact information be visible to everyone?',
    answer:
      'No. Public listings are designed to hide personal contact information, exact addresses, and ownership evidence. If a possible match is confirmed in the live system, coordination will happen through protected channels.',
  },
  {
    question: 'Who will be able to see ownership evidence?',
    answer:
      'Sensitive ownership evidence will never be displayed publicly. In the planned process, only the claimant who submitted it and authorized reviewers handling the claim will be able to view it.',
  },
  {
    question: 'Will RECOVPH replace barangay, school, or transport office procedures?',
    answer:
      'No. RECOVPH is meant to complement existing practices, not replace them. Participating organizations will keep responsibility for items in their care while using a shared process for reports and turnover records.',
  },
  {
    question: 'Is RECOVPH an official government service?',
    answer:
      'No. RECOVPH is an independent civic technology project. It is not government-owned, government-approved, or officially partnered with any agency, school, or company.',
  },
  {
    question: 'When will the later phases be available?',
    answer:
      'Later phases will begin only after the current phase is reviewed and approved. The project does not promise completion dates in advance.',
  },
];

function StageCard({ stage }: { stage: JourneyStage }) {
  const Icon = stage.icon;

  return (
    <li className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-7 lg:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:gap-9">
        <div className="flex items-center gap-3.5 lg:w-44 lg:shrink-0 lg:flex-col lg:items-start">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-navy-950 text-white">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-trust-700">Stage {stage.letter}</p>
            <h3 className="mt-1 text-xl font-extrabold tracking-[-0.02em] text-navy-950 sm:text-2xl">{stage.title}</h3>
          </div>
        </div>

        <div className="min-w-0 flex-1 lg:border-l lg:border-line lg:pl-9">
          <p className="text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">{stage.subtitle}</p>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {stage.details.map((detail) => (
              <li key={detail.title} className="rounded-2xl bg-canvas p-4">
                <h4 className="flex items-start gap-2 text-sm font-bold text-navy-950">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-trust-500" aria-hidden="true" />
                  {detail.title}
                </h4>
                <p className="mt-1.5 pl-3.5 text-sm leading-6 text-slate-600">{detail.description}</p>
              </li>
            ))}
          </ul>

          {stage.note && (
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-white px-3.5 py-3 text-xs leading-5 text-slate-600">
              <Info className="mt-0.5 size-3.5 shrink-0 text-trust-700" aria-hidden="true" />
              <span>{stage.note}</span>
            </p>
          )}
        </div>
      </div>
    </li>
  );
}

export function HowItWorksPage() {
  usePageTitle('How It Works');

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
          eyebrow="How It Works"
          title="A clear, safer path from lost to recovered."
          description="RECOVPH is designed as a coordinated recovery journey for citizens and participating organizations. Follow the four stages below to see what is planned, what stays private, and what is not yet active."
        />

        <section className="py-16 sm:py-20" aria-labelledby="journey-heading">
          <PageContainer>
            <div className="max-w-3xl">
              <h2 id="journey-heading" className="text-2xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-3xl">
                The proposed recovery journey
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Each stage has a clear purpose and a limited set of actions. The entire journey is a plan for future
                phases. In the current preview, you can read about it, but you cannot submit reports, claims, or
                recovery confirmations.
              </p>
            </div>

            <ol className="mt-8 space-y-5">
              {journeyStages.map((stage) => (
                <StageCard key={stage.letter} stage={stage} />
              ))}
            </ol>
          </PageContainer>
        </section>

        <section className="border-y border-line bg-white py-16 sm:py-20" aria-labelledby="privacy-heading">
          <PageContainer>
            <SectionHeading
              eyebrow="Privacy first"
              title="Sensitive ownership evidence must never be public."
              description="Lost-and-found recovery depends on trust. RECOVPH is designed so that the public can search for an item without exposing the person who reported it or the proof that confirms ownership."
            />

            <div className="mt-8 flex items-start gap-3.5 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900 sm:p-6">
              <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <p>
                <span className="font-bold">Important privacy rule:</span> public listings will never display private
                contact information, claimant evidence, identity documents, or exact private locations. Ownership
                evidence belongs in a protected claim review, not on a public page.
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-line bg-canvas/60 p-5 sm:p-6">
                <h3 id="privacy-heading" className="flex items-center gap-2.5 text-base font-bold text-navy-950">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-trust-50 text-trust-700">
                    <Eye className="size-4.5" aria-hidden="true" />
                  </span>
                  Planned public listing details
                </h3>
                <ul className="mt-4 space-y-3">
                  {publicDetails.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                      <Check className="mt-1 size-4 shrink-0 text-trust-600" aria-hidden="true" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-canvas/60 p-5 sm:p-6">
                <h3 className="flex items-center gap-2.5 text-base font-bold text-navy-950">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-navy-950 text-white">
                    <LockKeyhole className="size-4.5" aria-hidden="true" />
                  </span>
                  Details kept private by design
                </h3>
                <ul className="mt-4 space-y-3">
                  {privateDetails.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                      <LockKeyhole className="mt-1 size-4 shrink-0 text-navy-400" aria-hidden="true" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </PageContainer>
        </section>

        <section className="py-16 sm:py-20" aria-labelledby="faq-heading">
          <PageContainer className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="Common questions about RECOVPH."
              description="Clear answers about what is being planned, what exists today, and how privacy is handled."
            />

            <div>
              <h2 id="faq-heading" className="sr-only">
                Frequently asked questions
              </h2>
              <div className="space-y-3">
                {faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-line bg-white px-5 py-4 shadow-card open:border-trust-200 sm:px-6"
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-lg text-left text-base font-bold text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <ChevronDown
                        className="mt-0.5 size-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 border-t border-line pt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </PageContainer>
        </section>

        <CallToAction
          eyebrow="Explore the preview"
          title="See what the planned experience looks like."
          description="Open the sample item browser to try the discovery layout, or read how organizations could take part when accounts open."
          primaryAction={
            <Button
              to="/browse-items"
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Open Browse Items
            </Button>
          }
          secondaryAction={
            <Link
              to="/organizations"
              className="inline-flex h-12 items-center justify-center rounded-xl px-6 text-base font-semibold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              For Organizations
            </Link>
          }
        />
      </main>

      <MainFooter />
    </div>
  );
}
