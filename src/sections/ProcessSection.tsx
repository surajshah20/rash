import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';

export const ProcessSection: React.FC = () => {
  const { isDevMode } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 65%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            studioData.process.length - 1,
            Math.floor(self.progress * studioData.process.length)
          );
          setActiveIndex(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 py-20 sm:py-32">
      <div className="container-rash">
        <div className="mb-12">
          <span
            className="font-mono-label text-xs uppercase block mb-2"
            style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
          >
            {isDevMode ? '// 04 process.pipeline()' : '04 / Process'}
          </span>
          <SplitText
            text="Four steps, zero drag."
            as="h2"
            className="font-display text-4xl sm:text-6xl font-bold tracking-tight"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {studioData.process.map((step, idx) => {
            const isLit = idx <= activeIndex;
            return (
              <div
                key={step.number}
                className="rounded-[24px] border p-6 sm:p-7 flex flex-col justify-between min-h-[220px] transition-all duration-300"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: isLit ? 'var(--color-lime)' : 'var(--border)',
                  boxShadow: isLit ? '0 0 0 1px var(--color-lime)' : 'none',
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-label text-xs px-2.5 py-1 rounded-full font-semibold transition-colors"
                    style={{
                      backgroundColor: isLit ? 'var(--color-lime)' : 'var(--bg-elevated)',
                      color: isLit ? 'var(--color-ink)' : 'var(--fg-muted)',
                    }}
                  >
                    {step.number}
                  </span>
                  {isDevMode && (
                    <span className="font-mono-label text-[11px]" style={{ color: 'var(--fg-subtle)' }}>
                      {step.codeLabel}
                    </span>
                  )}
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-2xl font-bold tracking-tight mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
