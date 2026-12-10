import React, { useEffect, useRef, useState } from 'react';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';

export const ProcessSection: React.FC = () => {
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
    <section
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 border-t"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="container-rash">
        <div className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <SplitText
            text="How we work."
            as="h2"
            className="type-h1 font-bold"
          />
          <p className="type-body" style={{ color: 'var(--fg-muted)' }}>
            Four steps, no handoff tax.
          </p>
        </div>

        {/* Scroll-driven 4-step sequence */}
        <div className="border-t" style={{ borderColor: 'var(--border)' }}>
          {studioData.process.map((step, idx) => {
            const isCurrent = idx === activeIndex;
            const isPast = idx < activeIndex;
            return (
              <div
                key={step.number}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-9 border-b items-baseline transition-opacity duration-300"
                style={{
                  borderColor: isCurrent ? 'var(--border-strong)' : 'var(--border)',
                  opacity: isCurrent ? 1 : isPast ? 0.78 : 0.48,
                }}
              >
                <div className="md:col-span-2 flex items-center gap-3">
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300"
                    style={{
                      backgroundColor: isCurrent ? 'var(--accent)' : 'var(--bg-elevated)',
                      color: isCurrent ? 'var(--accent-fg)' : 'var(--fg)',
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="md:col-span-4 type-h2 font-bold">
                  {step.title}
                </h3>

                <p className="md:col-span-6 type-body" style={{ color: 'var(--fg-muted)' }}>
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
