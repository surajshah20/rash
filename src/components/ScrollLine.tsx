import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { gsap, prefersReducedMotion } from '../lib/animations';

export const ScrollLine: React.FC = () => {
  const { isDevMode } = useTheme();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const wrapper = wrapperRef.current;
    if (!path || !wrapper) return;

    const length = path.getTotalLength();

    if (prefersReducedMotion()) {
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: 0 });
      return;
    }

    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
        },
      });

      const footer = document.querySelector('footer');
      if (footer) {
        gsap.to(wrapper, {
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: footer,
            start: 'top 95%',
            end: 'top 72%',
            scrub: true,
          },
        });
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      <svg
        className="w-full h-full opacity-25"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          ref={pathRef}
          d="M 1220 -20 C 1220 175, 220 205, 240 390 C 260 560, 1180 520, 1320 680"
          stroke={isDevMode ? '#8FD4B4' : '#0E3B2A'}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
