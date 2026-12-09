import React from 'react';
import { usePageTransition } from '../context/TransitionContext';

export const PageTransition: React.FC = () => {
  const { phase } = usePageTransition();

  if (phase === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9990] pointer-events-none"
      style={{
        backgroundColor: 'var(--color-lime)',
        transform:
          phase === 'in'
            ? 'translateY(0%)'
            : 'translateY(-100%)',
        animation:
          phase === 'in'
            ? 'rash-wipe-in 250ms cubic-bezier(0.76, 0, 0.24, 1) forwards'
            : 'rash-wipe-out 250ms cubic-bezier(0.76, 0, 0.24, 1) forwards',
      }}
    >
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
