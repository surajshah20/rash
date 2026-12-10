import React, { createContext, useCallback, useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getLenis, prefersReducedMotion, ScrollTrigger } from '../lib/animations';

interface TransitionContextValue {
  isTransitioning: boolean;
  phase: 'idle' | 'in' | 'out';
  targetLabel: string;
  navigateWithWipe: (to: string) => void;
}

function getRouteLabel(path: string): string {
  if (path === '/') return 'RASH';
  if (path === '/work') return 'Work';
  if (path.startsWith('/work/')) {
    const slug = path.replace('/work/', '');
    return slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ');
  }
  const clean = path.replace('/', '');
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export const TransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [phase, setPhase] = useState<'idle' | 'in' | 'out'>('idle');
  const [targetLabel, setTargetLabel] = useState('RASH');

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

      setTargetLabel(getRouteLabel(to));
      setPhase('in');
      // 220ms wipe in -> navigate -> 220ms wipe out (440ms total)
      window.setTimeout(() => {
        navigate(to);
        window.scrollTo(0, 0);
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { immediate: true });
        setPhase('out');

        window.setTimeout(() => {
          setPhase('idle');
          ScrollTrigger.refresh();
        }, 220);
      }, 220);
    },
    [location.pathname, navigate]
  );

  return (
    <TransitionContext.Provider
      value={{
        isTransitioning: phase !== 'idle',
        phase,
        targetLabel,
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
