import { Compass } from 'lucide-react';
import { MainFooter } from '@/components/layout/MainFooter';
import { MainHeader } from '@/components/layout/MainHeader';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { usePageTitle } from '@/hooks/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Page Not Found');

  return (
    <div className="min-h-screen bg-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-navy-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <MainHeader />

      <main id="main-content" tabIndex={-1} className="flex items-center justify-center py-16 sm:py-24">
        <PageContainer>
          <div className="mx-auto w-full max-w-xl text-center">
            <h1 className="sr-only">Page not found</h1>
            <p className="text-7xl font-extrabold tracking-[-0.06em] text-navy-950 sm:text-8xl" aria-hidden="true">
              404
            </p>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-trust-700">Page not found</p>

            <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-white shadow-card">
              <EmptyState
                titleAs="h2"
                icon={Compass}
                title="We couldn't find that page."
                description="The address may be mistyped or the page may have moved. Use the public navigation or the buttons below to get back to the RECOVPH preview."
                action={
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button to="/">Back to Home</Button>
                    <Button to="/browse-items" variant="outline">
                      Browse Items
                    </Button>
                  </div>
                }
                className="py-10 sm:py-12"
              />
            </div>
          </div>
        </PageContainer>
      </main>

      <MainFooter />
    </div>
  );
}
