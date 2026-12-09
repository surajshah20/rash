import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { studioData } from '../data/studioData';
import { ScrollReveal } from '../components/reactbits/ScrollReveal';

export const ManifestoSection: React.FC = () => {
  const { isDevMode } = useTheme();

  return (
    <section className="relative z-10 py-20 sm:py-32">
      <div className="container-rash">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 flex flex-col gap-2">
            <span
              className="font-mono-label text-xs uppercase"
              style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
            >
              {isDevMode ? studioData.manifesto.codeLabel : '01 / Manifesto'}
            </span>
            <span className="text-sm font-medium" style={{ color: 'var(--fg-muted)' }}>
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
