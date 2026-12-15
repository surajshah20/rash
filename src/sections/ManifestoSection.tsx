import React, { useEffect, useMemo, useRef } from 'react';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';

export const ManifestoSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const words = useMemo(() => studioData.manifesto.copy.split(/(\s+)/), []);

  useEffect(() => {
    const textEl = textRef.current;
    if (!textEl) return;

    const wordNodes = textEl.querySelectorAll<HTMLElement>('[data-manifesto-word]');
    if (!wordNodes.length) return;

    if (prefersReducedMotion()) {
      gsap.set(wordNodes, { opacity: 1, clearProps: 'filter' });
      return;
    }

    const ctx = gsap.context(() => {
      const clearBlur = () => {
        gsap.set(wordNodes, { opacity: 1, clearProps: 'filter' });
      };

      gsap.fromTo(
        wordNodes,
        { opacity: 0.28, filter: 'blur(4px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.04,
          ease: 'none',
          onComplete: clearBlur,
          scrollTrigger: {
            trigger: textEl,
            start: 'top 85%',
            end: 'bottom 55%',
            scrub: 0.5,
            onUpdate: (self) => {
              if (self.progress >= 0.99) {
                clearBlur();
              }
            },
            onLeave: clearBlur,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      aria-label="Studio manifesto"
      className="relative z-10 w-full py-20 sm:py-32"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}
    >
      <div className="container-rash">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <span
              className="text-xs uppercase tracking-wider font-medium"
              style={{ color: 'var(--fg-muted)' }}
            >
              {studioData.manifesto.eyebrow}
            </span>
          </div>

          <div className="lg:col-span-9">
            <p
              ref={textRef}
              className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight"
            >
              {words.map((segment, index) => {
                if (/^\s+$/.test(segment)) {
                  return <React.Fragment key={`space-${index}`}>{segment}</React.Fragment>;
                }
                return (
                  <span
                    key={`word-${index}`}
                    data-manifesto-word
                    className="inline-block will-change-[opacity,filter]"
                  >
                    {segment}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
