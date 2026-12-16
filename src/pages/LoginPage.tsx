import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Info, LockKeyhole, ShieldCheck, UsersRound, type LucideIcon } from 'lucide-react';
import { PageIntro } from '@/components/common/PageIntro';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { usePageTitle } from '@/hooks/usePageTitle';

interface AccessRole {
  icon: LucideIcon;
  title: string;
  description: string;
}

const accessRoles: AccessRole[] = [
  {
    icon: UsersRound,
    title: 'Citizens',
    description: 'Manage your own reports, follow claim progress, and receive updates about possible matches.',
  },
  {
    icon: Building2,
    title: 'Organization members',
    description: 'Authorized staff of a verified organization will use one organization account to manage its reports and recovery queue.',
  },
  {
    icon: ShieldCheck,
    title: 'Platform staff',
    description: 'A limited set of platform-level functions will require separate approval and additional access checks.',
  },
];

const plannedSteps = [
  'You create an account with a verified email address.',
  'You sign in securely to manage only your own reports and claims.',
  'Organization access is granted only through verification and invitation — never by self-assignment.',
  'All sensitive actions are recorded in an audit log for accountability.',
];

export function LoginPage() {
  usePageTitle('Login');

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
          eyebrow="Login · Preparation page"
          title="Signing in is coming soon."
          description="RECOVPH accounts are not available yet. Phase 1 is a public information and interface preview with no authentication, no passwords, and no user accounts."
        />

        <section className="py-12 sm:py-16" aria-labelledby="login-status-heading">
          <PageContainer className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <div>
              <div className="flex items-start gap-3.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 sm:p-5">
                <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold">No login form is active on this page.</p>
                  <p className="mt-0.5">
                    There is no password field, no sign-in button, and no account database. Nothing on this page can
                    authenticate you or create a session. Real sign-in will be built in Phase 2.
                  </p>
                </div>
              </div>

              <h2 id="login-status-heading" className="mt-10 text-2xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-3xl">
                What login will be for
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
                When accounts open, one secure sign-in will give each type of user access only to what their role
                allows. One login will never expose another person&apos;s reports, claims, or evidence.
              </p>

              <ul className="mt-6 space-y-3">
                {accessRoles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <li key={role.title} className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4 shadow-card sm:p-5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-trust-50 text-trust-700">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-navy-950">{role.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600">{role.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <aside className="space-y-5">
              <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-6">
                <h2 className="flex items-center gap-2.5 text-base font-bold text-navy-950">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white">
                    <LockKeyhole className="size-4.5" aria-hidden="true" />
                  </span>
                  Planned access and security model
                </h2>
                <ol className="mt-4 space-y-3">
                  {plannedSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-trust-50 text-xs font-bold text-trust-700">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-xs leading-5 text-slate-600">
                  This is a plan, not a description of active security features. RECOVPH does not store passwords in
                  Phase 1 because no accounts exist.
                </p>
              </div>

              <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-6">
                <h2 className="text-base font-bold text-navy-950">Not sure where to start?</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  The Get Started preparation page explains what reporting will need and what is available in the
                  public preview today.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Button
                    to="/get-started"
                    rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                    className="w-full"
                  >
                    Open Get Started
                  </Button>
                  <Link
                    to="/how-it-works"
                    className="inline-flex h-11 w-full items-center justify-center rounded-xl text-sm font-semibold text-navy-900 ring-1 ring-inset ring-navy-200 transition-colors hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
                  >
                    Read How It Works
                  </Link>
                </div>
              </div>

              <p className="px-1 text-xs leading-5 text-slate-600">
                Are you an organization interested in participating? Visit the{' '}
                <Link
                  to="/organizations"
                  className="font-semibold text-trust-700 underline underline-offset-4 hover:text-trust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
                >
                  Organizations page
                </Link>{' '}
                to read the proposed participation model.
              </p>
            </aside>
          </PageContainer>
        </section>
      </main>

      <MainFooter />
    </div>
  );
}
