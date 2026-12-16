import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/ui/Button';
import { publicNavigation } from '@/constants/navigation';

export interface PublicHeaderProps {
  onOpenStatus: () => void;
}

export function PublicHeader({ onOpenStatus }: PublicHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleOpenStatus = () => {
    setIsMenuOpen(false);
    onOpenStatus();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="RECOVPH home"
          onClick={closeMenu}
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 focus-visible:ring-offset-2"
        >
          <BrandLogo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {publicNavigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-navy-50 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button variant="outline" size="sm" onClick={onOpenStatus}>
            Foundation status
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((value) => !value)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex size-10 items-center justify-center rounded-xl text-navy-900 ring-1 ring-inset ring-navy-200 transition-colors hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 lg:hidden"
        >
          {isMenuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {isMenuOpen && (
        <div id="mobile-navigation" className="border-t border-line bg-white px-4 pb-5 pt-3 shadow-card sm:px-6 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {publicNavigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-xl px-3 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Button variant="outline" className="mt-3 w-full" onClick={handleOpenStatus}>
            Foundation status
          </Button>
        </div>
      )}
    </header>
  );
}
