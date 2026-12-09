import React, { useEffect, useMemo, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/animations';

interface ScrollRevealProps {
  children: string;
  className?: string;
  baseOpacity?: number;
  enableBlur?: boolean;
  blurStrength?: number;
}

/**
 * Adapted from React Bits (reactbits.dev) — ScrollReveal
 * Scrubbed word-by-word reveal tied to ScrollTrigger.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  baseOpacity = 0.16,
  enableBlur = true,
  blurStrength = 4,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const words = useMemo(() => children.split(/(\s+)/), [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const wordNodes = el.querySelectorAll<HTMLElement>('[data-reveal-word]');
    if (!wordNodes.length) return;

    if (prefersReducedMotion()) {
      gsap.fromTo(
        wordNodes,
        { opacity: 0.35, filter: 'none' },
        {
          opacity: 1,
          duration: 0.45,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        }
      );
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordNodes,
        {
          opacity: baseOpacity,
          filter: enableBlur ? `blur(${blurStrength}px)` : 'none',
        },
        {
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [baseOpacity, enableBlur, blurStrength, children]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((segment, index) => {
        if (/^\s+$/.test(segment)) {
          return <React.Fragment key={`space-${index}`}>{segment}</React.Fragment>;
        }
        return (
          <span
            key={`word-${index}`}
            data-reveal-word
            className="inline-block will-change-[opacity,filter]"
          >
            {segment}
          </span>
        );
      })}
    </p>
  );
};
