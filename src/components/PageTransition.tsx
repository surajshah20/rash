import React from 'react';
import { usePageTransition } from '../context/TransitionContext';

/**
 * Two-stage editorial lime curtain wipe (adapted from transitions.dev & 60fps.design research).
 */
export const PageTransition: React.FC = () => {
  const { phase, targetLabel } = usePageTransition();

  if (phase === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9990] pointer-events-none flex items-center justify-center"
      style={{
        backgroundColor: 'var(--color-lime)',
        color: 'var(--color-ink)',
        animation:
          phase === 'in'
            ? 'rash-wipe-in 260ms cubic-bezier(0.76, 0, 0.24, 1) forwards'
            : 'rash-wipe-out 260ms cubic-bezier(0.76, 0, 0.24, 1) forwards',
      }}
    >
      <span className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight uppercase">
        {targetLabel}
      </span>
      <style>{`
        @keyframes rash-wipe-in {
          from { transform: translateY(100%); }
          to { transform: translateY(0%); }
        }
        @keyframes rash-wipe-out {
          from { transform: translateY(0%); }
          to { transform: translateY(-100%); }
        }
      `}</style>
    </div>
  );
};
