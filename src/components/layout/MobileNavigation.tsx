import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { buttonClassName } from '@/components/ui/button-styles';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { useBackgroundInert } from '@/hooks/useBackgroundInert';
import { mainNavigation } from '@/constants/navigation';
import { cn } from '@/lib/cn';

const focusableSelector =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<Element | null>(null);
  const onCloseRef = useRef(onClose);

  useBodyScrollLock(open);
  useBackgroundInert(open);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) {
      return;
    }

    previousFocusRef.current = document.activeElement;
    const panel = panelRef.current;
    const focusFrame = window.requestAnimationFrame(() => {
      panel?.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !panel) {
        return;
      }

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector));
      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-50 xl:hidden">
      <div
        className="absolute inset-0 bg-navy-950/55 backdrop-blur-sm"
        aria-hidden="true"
        onClick={() => onCloseRef.current()}
      />

      <div
        ref={panelRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        tabIndex={-1}
        className="absolute inset-y-0 right-0 flex w-[88vw] max-w-sm flex-col bg-white shadow-float focus:outline-none"
      >
        <div className="flex h-18 shrink-0 items-center justify-between border-b border-line px-5">
          <Link
            to="/"
            aria-label="RECOVPH home"
            onClick={() => onCloseRef.current()}
            className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500 focus-visible:ring-offset-2"
          >
            <BrandLogo compact />
          </Link>
          <button
            type="button"
            data-autofocus
            onClick={() => onCloseRef.current()}
            aria-label="Close navigation menu"
            className="inline-flex size-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-navy-50 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile primary" className="flex-1 overflow-y-auto px-4 py-5">
          <ul className="space-y-1">
            {mainNavigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => onCloseRef.current()}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trust-500',
                      isActive ? 'bg-trust-50 text-trust-700' : 'text-navy-900 hover:bg-navy-50',
                    )
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight className="size-4 opacity-50" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3 border-t border-line bg-canvas/70 p-4">
          <Link
            to="/login"
            onClick={() => onCloseRef.current()}
            className={buttonClassName({ variant: 'outline', className: 'w-full' })}
          >
            <span>Login</span>
          </Link>
          <Link
            to="/get-started"
            onClick={() => onCloseRef.current()}
            className={buttonClassName({ variant: 'primary', className: 'w-full' })}
          >
            <span>Get Started</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <p className="pt-1 text-center text-xs leading-5 text-slate-600">
            Accounts and reporting are planned for a later phase.
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
