import { Link } from 'react-router-dom';
import { Info, TriangleAlert } from 'lucide-react';
import { LegalPageLayout, LegalSection, PageIntro, type LegalTocItem } from '@/components/common';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { usePageTitle } from '@/hooks/usePageTitle';

const toc: LegalTocItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'phase-1', label: 'Privacy in Phase 1' },
  { id: 'information', label: 'Information we plan to collect' },
  { id: 'public-display', label: 'What is never shown publicly' },
  { id: 'use', label: 'How information is planned to be used' },
  { id: 'legal-basis', label: 'Legal basis and Philippine law' },
  { id: 'sharing', label: 'Sharing with organizations' },
  { id: 'retention', label: 'Retention' },
  { id: 'security', label: 'Security' },
  { id: 'rights', label: 'Your rights' },
  { id: 'cookies', label: 'Cookies and local storage' },
  { id: 'minors', label: 'Children and minors' },
  { id: 'changes', label: 'Changes to this policy' },
  { id: 'contact', label: 'Privacy questions' },
];

export function PrivacyPage() {
  usePageTitle('Privacy Policy (Draft)');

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
          eyebrow="Draft · Privacy Policy"
          title="Privacy Policy (Draft)"
          description="This draft explains how RECOVPH plans to handle personal information when reporting, matching, and recovery are built. It describes a platform that is still being developed and is not yet collecting live reports."
        />

        <div className="border-b border-line bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-start gap-3.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 sm:p-5">
              <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">Draft notice — not a final legal document.</p>
                <p className="mt-0.5">
                  This policy is draft content prepared for Phase 1. It has not been independently certified, legally
                  reviewed, or approved by any regulator. It does not claim proven compliance with the Data Privacy Act
                  of 2012 (Republic Act No. 10173) or any other law. A final version should be reviewed by a qualified
                  professional before RECOVPH collects personal data from the public.
                </p>
                <p className="mt-1.5 text-xs leading-5 text-amber-800">
                  Draft status: Phase 1 public preview · Last updated: December 2026
                </p>
              </div>
            </div>
          </div>
        </div>

        <LegalPageLayout toc={toc}>
          <LegalSection id="overview" title="1. Overview">
            <p>
              RECOVPH (Recovery All-in-One Lost &amp; Found App) is a planned centralized lost-and-found recovery
              platform for the Philippines. This draft describes the privacy practices RECOVPH intends to follow when
              it begins collecting information through accounts, item reports, ownership claims, and organization
              portals.
            </p>
            <p>
              This draft applies to the public website and to future RECOVPH features. It does not apply to third-party
              websites, social media pages, or organizations that operate their own services.
            </p>
          </LegalSection>

          <LegalSection id="phase-1" title="2. Privacy in Phase 1">
            <p>
              Phase 1 is a public information website and interface preview. In this phase:
            </p>
            <ul className="list-disc space-y-2 pl-5 marker:text-trust-600">
              <li>No account can be created, and no password is collected or stored.</li>
              <li>No lost-item or found-item report can be submitted.</li>
              <li>
                The item browser uses local sample cards that are clearly labeled as previews. They are not personal
                data and are not stored on a server.
              </li>
              <li>
                The contact form validates entries in the browser only. Entries are not sent, stored, or shared by
                RECOVPH, and they remain in the form until you leave or reload the page.
              </li>
              <li>No analytics, advertising trackers, or third-party tracking cookies are used by RECOVPH.</li>
            </ul>
            <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4 text-sm leading-6">
              <Info className="mt-0.5 size-4 shrink-0 text-trust-700" aria-hidden="true" />
              <p>Nothing on this public website currently collects or transmits personal information to RECOVPH.</p>
            </div>
          </LegalSection>

          <LegalSection id="information" title="3. Information we plan to collect">
            <p>
              When later phases are implemented, RECOVPH expects to collect only the information needed to operate the
              recovery process:
            </p>
            <ul className="list-disc space-y-2 pl-5 marker:text-trust-600">
              <li>
                <span className="font-semibold text-navy-950">Account details:</span> name, email address, and
                authentication information managed through the planned account system. Passwords will not be stored
                directly by RECOVPH.
              </li>
              <li>
                <span className="font-semibold text-navy-950">Report details:</span> item category, description, photo,
                approximate area, date range, and the reporter&apos;s relationship to the item.
              </li>
              <li>
                <span className="font-semibold text-navy-950">Claim details:</span> private ownership answers,
                supporting evidence such as receipts or photos, and claim status.
              </li>
              <li>
                <span className="font-semibold text-navy-950">Organization member details:</span> name, role, and
                authorized contact information for staff of participating organizations.
              </li>
              <li>
                <span className="font-semibold text-navy-950">Technical and security data:</span> limited logs needed
                to protect accounts, prevent abuse, and keep reliable audit records.
              </li>
            </ul>
            <p>
              RECOVPH does not plan to collect government ID numbers, financial account numbers, or sensitive identity
              documents as part of ordinary reporting. Users will be asked not to upload such information unless a
              specific, reviewed process requires it.
            </p>
          </LegalSection>

          <LegalSection id="public-display" title="4. What is never shown publicly">
            <p>Some information must stay private for recovery to be fair and safe. In the planned system:</p>
            <ul className="list-disc space-y-2 pl-5 marker:text-trust-600">
              <li>Personal contact information of reporters and claimants will never appear in public listings.</li>
              <li>Ownership evidence, private answers, and uploaded proof will never be displayed publicly.</li>
              <li>Exact hand-over locations and meeting details will be shared only with the involved parties.</li>
              <li>Reviewer notes, internal case history, and audit records will be restricted to authorized staff.</li>
            </ul>
            <p>
              Sensitive categories, such as identification cards and documents, are planned to default to non-public
              visibility so that personal details are not exposed through search.
            </p>
          </LegalSection>

          <LegalSection id="use" title="5. How information is planned to be used">
            <ul className="list-disc space-y-2 pl-5 marker:text-trust-600">
              <li>To create and manage accounts and keep sign-in secure.</li>
              <li>To publish safe, limited details of lost and found reports.</li>
              <li>To suggest possible matches between lost and found reports.</li>
              <li>To review ownership claims, coordinate hand-overs, and keep turnover records.</li>
              <li>To help participating organizations manage items in their custody.</li>
              <li>To prevent fraud, abuse, and misuse of the platform, and to maintain audit logs.</li>
              <li>To communicate service updates related to a user&apos;s reports, claims, or account.</li>
            </ul>
            <p>
              RECOVPH does not plan to sell personal information or use it for advertising. It does not plan to use
              public report content for any purpose unrelated to lost-and-found recovery.
            </p>
          </LegalSection>

          <LegalSection id="legal-basis" title="6. Legal basis and Philippine law">
            <p>
              RECOVPH intends to design its data practices around the Data Privacy Act of 2012 (Republic Act No. 10173),
              its implementing rules and regulations, and guidance from the National Privacy Commission (NPC). This is
              a design goal, not a certification or guarantee of compliance.
            </p>
            <p>
              Before live data collection begins, the project plans to define and document the lawful basis for each
              type of processing, appoint a data protection contact where required, and publish a final privacy notice.
              The final notice may differ from this draft.
            </p>
          </LegalSection>

          <LegalSection id="sharing" title="7. Sharing with organizations">
            <p>
              When a case involves an item held by a participating organization, limited case information will be
              shared with authorized members of that organization so they can review claims, verify ownership, and
              coordinate the hand-over. Access will be limited to the organization connected to that case.
            </p>
            <p>
              RECOVPH does not plan to share personal information with advertisers or data brokers. Information may be
              disclosed to authorities only when required by law or valid legal process, or to protect the safety and
              rights of users. No government agency is currently a partner or recipient of RECOVPH data because the
              platform does not collect live data in Phase 1.
            </p>
          </LegalSection>

          <LegalSection id="retention" title="8. Retention">
            <p>
              RECOVPH plans to keep personal information only as long as needed for the recovery purpose or as required
              by law. Retention periods will be defined before live reporting opens. Planned examples include removing
              public listings after a case closes and limiting access to claim evidence to the review and appeal period.
            </p>
            <p>
              This draft does not set final retention periods. The final privacy policy will state them clearly.
            </p>
          </LegalSection>

          <LegalSection id="security" title="9. Security">
            <p>
              RECOVPH plans to use appropriate technical and organizational safeguards, including role-based access
              controls, encryption in transit, restricted access to claim evidence, and audit logs for sensitive
              actions. Public preview pages are designed to avoid exposing private information at all.
            </p>
            <p>
              No method of storage or transmission is completely secure. RECOVPH will not promise that a security
              incident can never happen, and it will define an incident response process before live data collection
              begins.
            </p>
          </LegalSection>

          <LegalSection id="rights" title="10. Your rights">
            <p>
              Under the Data Privacy Act of 2012, individuals have rights including the right to be informed, to
              access personal information, to correct inaccurate information, to object to certain processing, to
              request erasure or blocking, to claim damages for violations, and to lodge a complaint with the National
              Privacy Commission.
            </p>
            <p>
              When live accounts and data exist, RECOVPH plans to provide clear ways to exercise these rights through
              the platform and a published privacy contact channel. No privacy contact channel is published yet. The
              Phase 1 contact form does not deliver messages and cannot be used for privacy requests.
            </p>
          </LegalSection>

          <LegalSection id="cookies" title="11. Cookies and local storage">
            <p>
              The Phase 1 website does not use analytics, advertising pixels, or tracking cookies.               The contact form keeps entries only in page memory and does not save them to local storage or a server. The sample item
              browser keeps search text and some filters in page memory, and stores the selected tab and category in the page URL so a
              preview link can be shared. No filter state is saved to local storage or a server.
            </p>
            <p>
              Future phases may need essential cookies or secure session storage for sign-in. Any non-essential
              tracking, if ever proposed, would require clear notice and appropriate consent.
            </p>
          </LegalSection>

          <LegalSection id="minors" title="12. Children and minors">
            <p>
              RECOVPH is intended for general community use and is not directed at children. Because students and
              minors may lose or find items, the platform plans to provide safeguards such as non-public handling of
              student identification documents and coordination through schools or guardians. A parent or guardian
              should assist a minor who uses future account features.
            </p>
          </LegalSection>

          <LegalSection id="changes" title="13. Changes to this policy">
            <p>
              This is a draft. RECOVPH expects to update it before each phase that introduces new data collection or
              new features. Material changes will be explained clearly, and the final version will show a status and
              update date. Continuing to use the platform after a final policy takes effect will be subject to that
              policy.
            </p>
          </LegalSection>

          <LegalSection id="contact" title="14. Privacy questions">
            <p>
              A privacy contact channel will be published before any live personal data is collected. RECOVPH has not
              yet announced an email address, phone number, or physical office, and this draft does not invent one.
            </p>
            <p>
              You can read more about the project on the{' '}
              <Link
                to="/about"
                className="font-semibold text-trust-700 underline underline-offset-4 hover:text-trust-800"
              >
                About RECOVPH
              </Link>{' '}
              page or review the{' '}
              <Link
                to="/terms"
                className="font-semibold text-trust-700 underline underline-offset-4 hover:text-trust-800"
              >
                Terms of Service draft
              </Link>
              .
            </p>
          </LegalSection>
        </LegalPageLayout>
      </main>

      <MainFooter />
    </div>
  );
}
