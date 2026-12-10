import React from 'react';
import { studioData } from '../data/studioData';
import { ScrollReveal } from '../components/reactbits/ScrollReveal';

export const ManifestoSection: React.FC = () => {
  return (
    <section className="relative z-10 py-20 sm:py-32">
      <div className="container-rash">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <span className="text-xs uppercase tracking-wider font-medium" style={{ color: 'var(--fg-muted)' }}>
              {studioData.manifesto.eyebrow}
            </span>
          </div>

          <div className="lg:col-span-9">
            <ScrollReveal
              className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight"
              baseOpacity={0.18}
              enableBlur
              blurStrength={3}
            >
              {studioData.manifesto.copy}
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
