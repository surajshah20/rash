import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { Magnet } from '../components/reactbits/Magnet';

const CTA_HEADLINE = 'Ready to build something real?';

export const CtaSection: React.FC = () => {
  const { navigateWithWipe } = usePageTransition();
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;

    const chars = el.querySelectorAll<HTMLElement>('[data-cta-char]');
    if (!chars.length) return;

    if (prefersReducedMotion()) {
      gsap.fromTo(
        el,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        }
      );
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.018,
          ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-32"
      style={{ backgroundColor: '#0B0B0A', color: '#F4F3EE' }}
    >
      <div className="container-rash flex flex-col gap-12 sm:gap-16">
        {/* Oversized headline with letter-level reveal */}
        <h2
          ref={headlineRef}
          className="font-display font-bold tracking-[-0.035em] leading-[0.92] max-w-6xl"
          style={{ fontSize: 'clamp(3.25rem, 8.5vw, 8rem)' }}
          aria-label={CTA_HEADLINE}
        >
          {CTA_HEADLINE.split(' ').map((word, wi) => (
            <span key={wi} className="inline-block whitespace-nowrap mr-[0.26em]">
              {word.split('').map((ch, ci) => (
                <span key={ci} data-cta-char className="inline-block">
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <div
          className="pt-8 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          style={{ borderColor: 'rgba(244, 243, 238, 0.18)' }}
        >
          <p className="type-body text-[#F4F3EE]/85">
            Email us directly at{' '}
            <a
              href={`mailto:${studioData.brand.email}`}
              className="underline underline-offset-4 text-[#F4F3EE] hover:opacity-80"
            >
              {studioData.brand.email}
            </a>
          </p>

          <Magnet padding={32} magnetStrength={2.5}>
            <button
              type="button"
              onClick={() => navigateWithWipe('/contact')}
              className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-base sm:text-lg font-semibold transition-transform hover:-translate-y-0.5 active:scale-95 shrink-0"
              style={{
                backgroundColor: '#F4F3EE',
                color: '#0B0B0A',
              }}
            >
              Let&apos;s talk
              <ArrowUpRight size={20} />
            </button>
          </Magnet>
        </div>
      </div>
    </section>
  );
};
