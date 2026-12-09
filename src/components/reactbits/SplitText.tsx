import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/animations';

interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  splitBy?: 'chars' | 'words';
  delay?: number;
  stagger?: number;
  duration?: number;
  triggerOnScroll?: boolean;
}

/**
 * Adapted from React Bits (reactbits.dev) — SplitText
 * Splits text into characters or words and animates them in with GSAP.
 */
export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  as: Tag = 'h2',
  splitBy = 'words',
  delay = 0,
  stagger = 0.04,
  duration = 0.7,
  triggerOnScroll = true,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const pieces = el.querySelectorAll<HTMLElement>('[data-split-piece]');
    if (!pieces.length) return;

    if (prefersReducedMotion()) {
      gsap.fromTo(
        pieces,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.35,
          stagger: 0.015,
          ease: 'power1.out',
          scrollTrigger: triggerOnScroll
            ? { trigger: el, start: 'top 90%', once: true }
            : undefined,
        }
      );
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        pieces,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: triggerOnScroll
            ? {
                trigger: el,
                start: 'top 86%',
                once: true,
              }
            : undefined,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text, delay, stagger, duration, triggerOnScroll]);

  const tokens = splitBy === 'chars' ? text.split('') : text.split(' ');

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className} aria-label={text}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className="inline-block overflow-hidden align-top"
          aria-hidden="true"
        >
          <span data-split-piece className="inline-block will-change-transform">
            {token === ' ' ? '\u00A0' : token}
            {splitBy === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
};
