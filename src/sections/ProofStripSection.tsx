import React from 'react';
import { studioData } from '../data/studioData';

export const ProofStripSection: React.FC = () => {
  return (
    <section
      aria-label="Studio proof"
      className="relative z-10 py-12 sm:py-16 border-b"
      style={{
        backgroundColor: 'var(--bg)',
        color: 'var(--fg)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="container-rash">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 items-baseline">
          {studioData.proofStats.map((stat) => (
            <div
              key={stat.value}
              className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4"
            >
              <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                {stat.value}
              </span>
              <span
                className="text-base sm:text-lg font-medium"
                style={{ color: 'var(--fg-muted)' }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
