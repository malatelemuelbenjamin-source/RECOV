import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Menu } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/ui/Button';
import { buttonClassName } from '@/components/ui/button-styles';
import { mainNavigation } from '@/constants/navigation';
import { cn } from '@/lib/cn';
import { MobileNavigation } from './MobileNavigation';

export function MainHeader() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/92 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="RECOVPH home"
          className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 focus-visible:ring-offset-2"
        >
          <BrandLogo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {mainNavigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500',
                  isActive ? 'bg-trust-50 text-trust-700' : 'text-slate-600 hover:bg-navy-50 hover:text-navy-950',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <Link
            to="/login"
            className={buttonClassName({ variant: 'ghost', size: 'sm', className: 'px-3' })}
          >
            <span>Login</span>
          </Link>
          <Button to="/get-started" size="sm" rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}>
            Get Started
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileNavOpen(true)}
          aria-expanded={isMobileNavOpen}
          aria-controls={isMobileNavOpen ? 'mobile-navigation' : undefined}
          aria-label="Open navigation menu"
          className="inline-flex size-11 items-center justify-center rounded-xl text-navy-900 ring-1 ring-inset ring-navy-200 transition-colors hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 xl:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </div>

      <MobileNavigation open={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />
    </header>
  );
}
