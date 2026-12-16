import { useEffect } from 'react';

let activeLocks = 0;
let previousInert: boolean | null = null;
let previousAriaHidden: string | null = null;
const target = () => document.getElementById('root');

/**
 * Mark the main application root as inert and aria-hidden while a modal overlay
 * (dialog or drawer) is open, so background content cannot be focused or read.
 */
export function useBackgroundInert(active: boolean): void {
  useEffect(() => {
    if (!active) {
      return;
    }

    const root = target();
    if (!root) {
      return;
    }

    if (activeLocks === 0) {
      previousInert = root.inert;
      previousAriaHidden = root.getAttribute('aria-hidden');
      root.inert = true;
      root.setAttribute('aria-hidden', 'true');
    }
    activeLocks += 1;

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      if (activeLocks === 0) {
        const currentRoot = target();
        if (!currentRoot) {
          return;
        }
        currentRoot.inert = previousInert ?? false;
        if (previousAriaHidden === null) {
          currentRoot.removeAttribute('aria-hidden');
        } else {
          currentRoot.setAttribute('aria-hidden', previousAriaHidden);
        }
        previousInert = null;
        previousAriaHidden = null;
      }
    };
  }, [active]);
}
