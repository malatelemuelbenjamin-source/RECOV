import { Compass } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-16">
      <div className="w-full max-w-lg text-center">
        <a
          href="/"
          aria-label="RECOVPH home"
          className="inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 focus-visible:ring-offset-2"
        >
          <BrandLogo />
        </a>

        <p className="mt-8 text-7xl font-extrabold tracking-[-0.06em] text-navy-950">404</p>

        <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-white shadow-card">
          <EmptyState
            icon={Compass}
            title="This page is not part of the Phase 0 build."
            description="Only the public home page is active in this foundation. The full route plan is documented for later phases."
            action={<Button href="/">Back to home</Button>}
            className="py-10"
          />
        </div>
      </div>
    </main>
  );
}
