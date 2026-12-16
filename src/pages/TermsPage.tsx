import { Link } from 'react-router-dom';
import { TriangleAlert } from 'lucide-react';
import { LegalPageLayout, LegalSection, PageIntro, type LegalTocItem } from '@/components/common';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { usePageTitle } from '@/hooks/usePageTitle';

const toc: LegalTocItem[] = [
  { id: 'acceptance', label: 'About these draft terms' },
  { id: 'about', label: 'About RECOVPH' },
  { id: 'phase-1', label: 'Phase 1 scope and sample content' },
  { id: 'acceptable-use', label: 'Acceptable use' },
  { id: 'reports', label: 'Reports, claims, and evidence' },
  { id: 'recovery', label: 'Recovery and hand-overs' },
  { id: 'availability', label: 'No guarantee of recovery' },
  { id: 'liability', label: 'Limitation of liability' },
  { id: 'intellectual-property', label: 'Intellectual property' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'changes', label: 'Changes and termination' },
  { id: 'law', label: 'Governing law' },
  { id: 'contact', label: 'Contact' },
];

export function TermsPage() {
  usePageTitle('Terms of Service (Draft)');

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
          eyebrow="Draft · Terms of Service"
          title="Terms of Service (Draft)"
          description="These draft terms describe the intended rules for using RECOVPH once its services are built. In Phase 1, this website is an informational public preview with no accounts, reporting, claims, or recovery actions."
        />

        <div className="border-b border-line bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-start gap-3.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 sm:p-5">
              <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">Draft notice — not a final legal agreement.</p>
                <p className="mt-0.5">
                  These terms are draft content prepared for Phase 1. They have not been independently certified or
                  legally reviewed, and they do not create an enforceable agreement yet. Final terms will be reviewed
                  and published before accounts, reporting, claims, or recovery services open.
                </p>
                <p className="mt-1.5 text-xs leading-5 text-amber-800">
                  Draft status: Phase 1 public preview · Last updated: December 2026
                </p>
              </div>
            </div>
          </div>
        </div>

        <LegalPageLayout toc={toc}>
          <LegalSection id="acceptance" title="1. About these draft terms">
            <p>
              These draft terms describe the rules RECOVPH intends to apply when people use its website and future
              services. They are provided for transparency during Phase 1. By using the current public website, you
              acknowledge that it is a preview and that no live lost-and-found service is operating yet.
            </p>
          </LegalSection>

          <LegalSection id="about" title="2. About RECOVPH">
            <p>
              RECOVPH (Recovery All-in-One Lost &amp; Found App) is an independent civic technology project. It is not
              government-owned, government-approved, or officially partnered with any agency, school, transport
              operator, or company. Descriptions of participating organization types on this website are proposals and
              do not mean that any organization has joined, endorsed, or been verified.
            </p>
          </LegalSection>

          <LegalSection id="phase-1" title="3. Phase 1 scope and sample content">
            <ul className="list-disc space-y-2 pl-5 marker:text-trust-600">
              <li>No account can be created, and no one can sign in.</li>
              <li>No lost-item report, found-item report, ownership claim, or recovery confirmation can be submitted.</li>
              <li>
                The Browse Items page shows sample cards only when you turn them on. They are clearly labeled as UI
                previews, are generated locally, and are not real citizen reports or stored records.
              </li>
              <li>The contact form checks entries locally and does not send, deliver, or store a message.</li>
              <li>
                The organization portal layout is a static illustration of a planned workspace and is not an active
                feature.
              </li>
            </ul>
            <p>
              You may use the sample preview to evaluate the interface, but you must not present sample cards as real
              reports, use them to claim an item, or rely on them as evidence that an item was lost or found.
            </p>
          </LegalSection>

          <LegalSection id="acceptable-use" title="4. Acceptable use">
            <p>When using this website and future RECOVPH services, you agree not to:</p>
            <ul className="list-disc space-y-2 pl-5 marker:text-trust-600">
              <li>Submit false, misleading, or fraudulent reports, claims, or ownership evidence.</li>
              <li>Impersonate another person, organization, or official.</li>
              <li>Post private information about another person without lawful authority.</li>
              <li>Attempt to access accounts, organizations, or data you are not authorized to use.</li>
              <li>Interfere with the security, availability, or integrity of the platform.</li>
              <li>Use the platform for unlawful, harassing, or exploitative purposes, including item theft or extortion.</li>
              <li>Scrape, copy, or resell platform content or personal data without permission.</li>
            </ul>
            <p>
              RECOVPH plans to review reports and restrict or close accounts that break these rules. Because no live
              reports or accounts exist yet, there is no moderation or enforcement process in Phase 1.
            </p>
          </LegalSection>

          <LegalSection id="reports" title="5. Reports, claims, and evidence">
            <p>
              In later phases, people who submit reports or claims will be expected to provide accurate information
              and only evidence they are lawfully allowed to share. Sensitive ownership evidence is intended to be
              submitted privately and reviewed only by authorized reviewers.
            </p>
            <p>
              Submitting a claim will not guarantee that an item will be released. A claim may be declined or sent
              back for more information, and a claimant must be able to prove ownership through the planned review
              process.
            </p>
            <p>
              The planned ownership and license terms for user-submitted content will be defined in the final terms
              before submissions open. RECOVPH does not claim any rights over content submitted in Phase 1 because no
              content can be submitted.
            </p>
          </LegalSection>

          <LegalSection id="recovery" title="6. Recovery and hand-overs">
            <p>
              RECOVPH is planned as a coordination platform. Items that are found will generally be held by a
              participating organization or an authorized custodian. RECOVPH itself does not intend to take physical
              custody of items, act as a common carrier, or provide insurance for them.
            </p>
            <p>
              Hand-over arrangements will be handled by the organization or custodian responsible for the item, using
              the planned documented turnover process. Both parties should follow reasonable safety practices when
              meeting to return or collect an item.
            </p>
          </LegalSection>

          <LegalSection id="availability" title="7. No guarantee of recovery">
            <p>
              RECOVPH does not guarantee that any lost item will be found, matched, verified, or returned. Recovery
              depends on whether an item is turned in, whether a possible match exists, and whether ownership can be
              confirmed. No success rate, recovery time, or outcome is promised.
            </p>
            <p>
              The website is also provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. Features,
              content, and availability may change or be interrupted during development.
            </p>
          </LegalSection>

          <LegalSection id="liability" title="8. Limitation of liability">
            <p>
              This section is draft language for discussion and has not been legally reviewed. To the fullest extent
              permitted by applicable law, RECOVPH and its contributors intend not to be liable for indirect,
              incidental, or consequential losses arising from use of the website, reliance on sample content, or
              the actions of third parties, including organizations or individuals involved in a hand-over.
            </p>
            <p>
              Nothing in these draft terms is intended to exclude liability that cannot be excluded under Philippine
              law.
            </p>
          </LegalSection>

          <LegalSection id="intellectual-property" title="9. Intellectual property">
            <p>
              The RECOVPH name, brand identity, interface design, written content, and original illustrations belong to
              the project, unless otherwise stated. No government logos, agency seals, or third-party marks are used
              to imply endorsement or partnership.
            </p>
            <p>
              Third-party names or marks that may appear in the future remain the property of their respective owners.
              You may not use the RECOVPH name or brand in a way that suggests official affiliation or approval without
              prior written permission.
            </p>
          </LegalSection>

          <LegalSection id="privacy" title="10. Privacy">
            <p>
              The draft{' '}
              <Link
                to="/privacy"
                className="font-semibold text-trust-700 underline underline-offset-4 hover:text-trust-800"
              >
                Privacy Policy
              </Link>{' '}
              explains the information RECOVPH plans to collect and how it intends to protect it. In Phase 1, the
              website does not collect personal information from visitors, and the contact form does not transmit
              messages.
            </p>
          </LegalSection>

          <LegalSection id="changes" title="11. Changes and termination">
            <p>
              These terms may change as the project develops. Final terms will be published before live services open,
              and material changes will be explained clearly. RECOVPH plans to be able to restrict or close accounts
              that violate the final terms, with appropriate notice and a way to raise concerns unless urgent action
              is required for safety or security.
            </p>
          </LegalSection>

          <LegalSection id="law" title="12. Governing law">
            <p>
              These draft terms are intended to be governed by the laws of the Republic of the Philippines. Any final
              dispute-resolution process has not been decided and will be stated in the final terms.
            </p>
          </LegalSection>

          <LegalSection id="contact" title="13. Contact">
            <p>
              RECOVPH has not yet announced an email address, phone number, or physical office. A contact channel will
              be published before accounts and reporting open. The Phase 1 contact form does not deliver messages and
              cannot be used for legal notices.
            </p>
            <p>
              You can read more on the{' '}
              <Link
                to="/about"
                className="font-semibold text-trust-700 underline underline-offset-4 hover:text-trust-800"
              >
                About RECOVPH
              </Link>{' '}
              page or review the{' '}
              <Link
                to="/privacy"
                className="font-semibold text-trust-700 underline underline-offset-4 hover:text-trust-800"
              >
                Privacy Policy draft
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
