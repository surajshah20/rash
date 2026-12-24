import React, { useEffect, useRef, useState } from 'react';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';

interface ProcessSectionProps {
  variant?: 'home' | 'page';
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ variant = 'home' }) => {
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
      className="relative z-10 overflow-hidden pt-12 sm:pt-16 pb-20 sm:pb-28"
      style={{ backgroundColor: '#111111', color: '#F4F3EE' }}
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
                className={`grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-9 sm:py-12 border-b items-start lg:items-baseline transition-colors duration-300 ${variant === 'page' ? 'px-4 sm:px-6' : ''
                  }`}
                style={{
                  borderColor: isCurrent
                    ? 'rgba(244, 243, 238, 0.65)'
                    : 'rgba(244, 243, 238, 0.2)',
                }}
              >
                {variant === 'page' ? (
                  <>
                    <div className="lg:col-span-7 flex items-center gap-4 sm:gap-6">
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold shrink-0 transition-colors duration-300"
                        style={{
                          backgroundColor: isCurrent ? '#FFFFFF' : '#111111',
                          borderColor: isCurrent ? '#FFFFFF' : 'rgba(255, 255, 255, 0.65)',
                          color: isCurrent ? '#111111' : '#FFFFFF',
                        }}
                      >
                        {step.number}
                      </span>
                      <h3
                        className="font-display font-bold tracking-[-0.03em] leading-[0.94] transition-colors duration-300"
                        style={{
                          fontSize: 'clamp(2.25rem, 5.5vw, 5rem)',
                          color: isCurrent ? '#FFFFFF' : 'rgba(255, 255, 255, 0.5)',
                        }}
                      >
                        {step.title}
                      </h3>
                    </div>

                    <p
                      className="lg:col-span-5 text-base sm:text-lg leading-relaxed transition-colors duration-300"
                      style={{
                        color: isCurrent ? '#F4F3EE' : 'rgba(255, 255, 255, 0.62)',
                      }}
                    >
                      {step.description}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="lg:col-span-2">
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-300"
                        style={{
                          backgroundColor: isCurrent ? '#FFFFFF' : '#111111',
                          borderColor: isCurrent ? '#FFFFFF' : 'rgba(255, 255, 255, 0.65)',
                          color: isCurrent ? '#111111' : '#FFFFFF',
                        }}
                      >
                        {step.number}
                      </span>
                    </div>

                    <h3
                      className="lg:col-span-5 font-display font-bold tracking-[-0.03em] leading-[0.94] transition-colors duration-300"
                      style={{
                        fontSize: 'clamp(2.25rem, 5.5vw, 5rem)',
                        color: isCurrent ? '#FFFFFF' : 'rgba(255, 255, 255, 0.5)',
                      }}
                    >
                      {step.title}
                    </h3>

                    <p
                      className="lg:col-span-5 text-base sm:text-lg leading-relaxed transition-colors duration-300"
                      style={{
                        color: isCurrent ? '#F4F3EE' : 'rgba(255, 255, 255, 0.62)',
                      }}
                    >
                      {step.description}
                    </p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
