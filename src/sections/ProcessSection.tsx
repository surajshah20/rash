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
      className="relative z-10 py-20 sm:py-28"
      style={{ backgroundColor: '#0E3B2A', color: '#F4F3EE' }}
    >
      <div className="container-rash">
        <div
          className="mb-10 sm:mb-14 pb-6 border-b flex flex-col md:flex-row md:items-baseline justify-between gap-4"
          style={{ borderColor: 'rgba(244, 243, 238, 0.2)' }}
        >
          <SplitText
            text="How we work."
            as="h2"
            className="type-h1 font-bold"
          />
          <p className="type-body font-medium" style={{ color: 'rgba(244, 243, 238, 0.82)' }}>
            Four steps, no handoff tax.
          </p>
        </div>

        {/* Scroll-driven 4-step sequence (inactive rows >= 4.5:1 contrast) */}
        <div className="border-t" style={{ borderColor: 'rgba(244, 243, 238, 0.2)' }}>
          {studioData.process.map((step, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <div
                key={step.number}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-9 sm:py-12 border-b items-baseline transition-colors duration-300"
                style={{
                  borderColor: isCurrent
                    ? 'rgba(244, 243, 238, 0.65)'
                    : 'rgba(244, 243, 238, 0.2)',
                }}
              >
                <div className="md:col-span-2">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-300"
                    style={{
                      backgroundColor: isCurrent ? '#F4F3EE' : 'rgba(244, 243, 238, 0.14)',
                      color: isCurrent ? '#0B0B0A' : '#F4F3EE',
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                <h3
                  className="md:col-span-5 font-display font-bold tracking-[-0.03em] leading-[0.94] transition-colors duration-300"
                  style={{
                    fontSize: 'clamp(2.25rem, 5.5vw, 5rem)',
                    color: isCurrent ? '#FFFFFF' : 'rgba(244, 243, 238, 0.76)',
                  }}
                >
                  {step.title}
                </h3>

                <p
                  className="md:col-span-5 text-base sm:text-lg leading-relaxed transition-colors duration-300"
                  style={{
                    color: isCurrent ? '#F4F3EE' : 'rgba(244, 243, 238, 0.76)',
                  }}
                >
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
