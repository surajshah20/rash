import React, { createContext, useCallback, useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getLenis, prefersReducedMotion, ScrollTrigger } from '../lib/animations';

interface TransitionContextValue {
  isTransitioning: boolean;
  phase: 'idle' | 'in' | 'out';
  navigateWithWipe: (to: string) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export const TransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [phase, setPhase] = useState<'idle' | 'in' | 'out'>('idle');

  const navigateWithWipe = useCallback(
    (to: string) => {
      if (to === location.pathname) {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (prefersReducedMotion()) {
        navigate(to);
        window.scrollTo(0, 0);
        return;
      }

      setPhase('in');
      // 250ms wipe in -> navigate -> 250ms wipe out (500ms total)
      window.setTimeout(() => {
        navigate(to);
        window.scrollTo(0, 0);
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { immediate: true });
        setPhase('out');

        window.setTimeout(() => {
          setPhase('idle');
          ScrollTrigger.refresh();
        }, 250);
      }, 250);
    },
    [location.pathname, navigate]
  );

  return (
    <TransitionContext.Provider
      value={{
        isTransitioning: phase !== 'idle',
        phase,
        navigateWithWipe,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
};

export function usePageTransition(): TransitionContextValue {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error('usePageTransition must be used inside TransitionProvider');
  return ctx;
}
