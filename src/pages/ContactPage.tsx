import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Info, LockKeyhole, MessageCircle, ShieldCheck } from 'lucide-react';
import { PageIntro } from '@/components/common/PageIntro';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { FormActions, FormLayout } from '@/components/ui/FormLayout';
import { Input } from '@/components/ui/Input';
import { Select, type SelectOption } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { usePageTitle } from '@/hooks/usePageTitle';

interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

type ContactField = keyof ContactFormValues;
type ContactFormErrors = Partial<Record<ContactField, string>>;

const subjectOptions: SelectOption[] = [
  { value: 'general', label: 'General inquiry' },
  { value: 'organization', label: 'Organization participation' },
  { value: 'accessibility', label: 'Accessibility feedback' },
  { value: 'privacy', label: 'Privacy question' },
  { value: 'other', label: 'Other' },
];

const fieldOrder: ContactField[] = ['fullName', 'email', 'subject', 'message'];

const fieldIds: Record<ContactField, string> = {
  fullName: 'contact-full-name',
  email: 'contact-email',
  subject: 'contact-subject',
  message: 'contact-message',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Enter your full name using at least 2 characters.';
  } else if (fullName.length > 100) {
    errors.fullName = 'Keep your full name under 100 characters.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Enter your email address.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address, such as name@example.com.';
  }

  if (!values.subject) {
    errors.subject = 'Choose a subject.';
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = 'Enter your message.';
  } else if (message.length < 20) {
    errors.message = 'Add a little more detail so your message can be understood (at least 20 characters).';
  } else if (message.length > 2000) {
    errors.message = 'Keep your message under 2,000 characters.';
  }

  return errors;
}

export function ContactPage() {
  usePageTitle('Contact');
  const [searchParams] = useSearchParams();

  const [values, setValues] = useState<ContactFormValues>(() => ({
    fullName: '',
    email: '',
    subject: searchParams.get('subject') === 'organization' ? 'organization' : '',
    message: '',
  }));
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [localChecksPassed, setLocalChecksPassed] = useState(false);
  const errorCount = Object.values(errors).filter(Boolean).length;

  function updateField(field: ContactField, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    setLocalChecksPassed(false);

    if (hasAttemptedSubmit) {
      setErrors(validateContactForm(nextValues));
    } else if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    setHasAttemptedSubmit(true);

    const firstInvalidField = fieldOrder.find((field) => nextErrors[field]);

    if (firstInvalidField) {
      setLocalChecksPassed(false);
      document.getElementById(fieldIds[firstInvalidField])?.focus();
      return;
    }

    setLocalChecksPassed(true);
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
          eyebrow="Contact"
          title="Let's talk about RECOVPH."
          description="Questions, feedback, or interest in participating as an organization? Use the form below. In Phase 1, the form checks your entries locally, but nothing is sent or saved yet."
        />

        <section className="py-12 sm:py-16" aria-labelledby="contact-form-heading">
          <PageContainer className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
            <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-7 lg:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 id="contact-form-heading" className="text-xl font-extrabold tracking-[-0.02em] text-navy-950 sm:text-2xl">
                    Send a message
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    All fields are required. Messages are checked in your browser only.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-amber-800 ring-1 ring-inset ring-amber-600/15">
                  Nothing is sent or saved
                </span>
              </div>

              <FormLayout noValidate onSubmit={handleSubmit} className="mt-7 space-y-5">
                <Input
                  id={fieldIds.fullName}
                  name="fullName"
                  label="Full Name"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  value={values.fullName}
                  onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('fullName', event.target.value)}
                  error={errors.fullName}
                />

                <Input
                  id={fieldIds.email}
                  name="email"
                  type="email"
                  inputMode="email"
                  label="Email Address"
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('email', event.target.value)}
                  error={errors.email}
                  hint="Used only to check the field in this preview. Nothing is transmitted."
                />

                <Select
                  id={fieldIds.subject}
                  name="subject"
                  label="Subject"
                  required
                  value={values.subject}
                  options={[{ value: '', label: 'Choose a subject' }, ...subjectOptions]}
                  onChange={(event: ChangeEvent<HTMLSelectElement>) => updateField('subject', event.target.value)}
                  error={errors.subject}
                />

                <Textarea
                  id={fieldIds.message}
                  name="message"
                  label="Message"
                  placeholder="Tell us how we can help. Please do not include passwords, ID numbers, or other sensitive information."
                  rows={6}
                  maxLength={2000}
                  required
                  value={values.message}
                  onChange={(event: ChangeEvent<HTMLTextAreaElement>) => updateField('message', event.target.value)}
                  error={errors.message}
                  hint={`At least 20 characters and no more than 2,000. Current length: ${values.message.length}.`}
                />

                {localChecksPassed && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 sm:p-5"
                  >
                    <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-bold">Local checks passed — nothing was sent or saved.</p>
                      <p className="mt-1">
                        All four fields are valid, so the form works as designed for this preview. RECOVPH has no
                        backend email or contact submission service connected yet. Your message was not delivered or
                        stored, and your entries were left in the form so you can review them.
                      </p>
                      <p className="mt-1.5 text-xs leading-5 text-amber-800">
                        Actual message delivery will be enabled in a later integration phase. Do not rely on this form
                        for urgent or time-sensitive concerns.
                      </p>
                    </div>
                  </div>
                )}

                {hasAttemptedSubmit && !localChecksPassed && errorCount > 0 && (
                  <p className="text-sm font-semibold text-red-700">
                    Please fix the highlighted {Object.keys(errors).filter((field) => errors[field as ContactField]).length === 1 ? 'field' : 'fields'} above, then check the form again.
                  </p>
                )}

                <FormActions className="sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-slate-600 sm:max-w-xs">
                    This button checks your entries. It does not send or store a message.
                  </p>
                  <Button
                    type="submit"
                    size="lg"
                    leftIcon={<ShieldCheck className="size-4" aria-hidden="true" />}
                    className="w-full sm:w-auto"
                  >
                    Check my message
                  </Button>
                </FormActions>
              </FormLayout>
            </div>

            <aside className="space-y-4">
              <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-6">
                <h2 className="flex items-center gap-2.5 text-base font-bold text-navy-950">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-trust-50 text-trust-700">
                    <MessageCircle className="size-4.5" aria-hidden="true" />
                  </span>
                  Contact status in Phase 1
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-navy-950">Local validation works.</span> Required fields,
                      email format, and message length are checked in the browser.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-navy-950">Delivery is not connected.</span> No backend,
                      email service, or database stores messages yet.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-navy-950">No contact channels are published yet.</span>{' '}
                      RECOVPH has not announced an email address, phone number, or physical office.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-6">
                <h2 className="flex items-center gap-2.5 text-base font-bold text-navy-950">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-trust-50 text-trust-700">
                    <Info className="size-4.5" aria-hidden="true" />
                  </span>
                  For organizations
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Choose <span className="font-semibold text-navy-950">Organization participation</span> as the subject
                  and describe your organization and locality. You can also read the proposed participation model
                  first.
                </p>
                <Link
                  to="/organizations"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg text-sm font-bold text-trust-700 underline-offset-4 transition-colors hover:text-trust-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
                >
                  Read about organization participation
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900 sm:p-6">
                <h2 className="flex items-center gap-2.5 text-base font-bold">
                  <LockKeyhole className="size-5 shrink-0" aria-hidden="true" />
                  Before you write
                </h2>
                <p className="mt-2.5">
                  Do not include passwords, identification numbers, ownership evidence, or other sensitive personal
                  information. This form is a local preview and is not a secure channel for private records.
                </p>
              </div>
            </aside>
          </PageContainer>
        </section>
      </main>

      <MainFooter />
    </div>
  );
}
