import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/animations';

export const ScrollLine: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const wrapper = wrapperRef.current;
    const badge = badgeRef.current;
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
          onUpdate: (self) => {
            if (!badge) return;
            const showBadge = self.progress > 0.06 && self.progress < 0.88;
            const velocity = self.getVelocity();
            const clamped = gsap.utils.clamp(-14, 14, velocity / 160);
            gsap.to(badge, {
              opacity: showBadge ? 1 : 0,
              rotation: clamped,
              duration: 0.4,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
        },
      });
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
        className="w-full h-full opacity-35 sm:opacity-45"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          ref={pathRef}
          d="M 1220 -20 C 1220 180, 220 220, 240 430 C 260 640, 1220 560, 1180 780 C 1150 880, 720 910, 720 940"
          stroke="#C8E01C"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Hanging Badge near About/Manifesto zone (appears once scrolled past Hero) */}
      <div
        ref={badgeRef}
        className="hidden lg:flex fixed top-[32%] right-[6%] z-[5] origin-top items-center gap-2 rounded-full border px-3.5 py-1.5 shadow-md backdrop-blur-sm opacity-0"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--color-lime)',
          color: 'var(--fg)',
        }}
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: 'var(--color-lime)' }}
        />
        <span className="font-mono-label text-[10px] uppercase tracking-wider">
          100% In-House
        </span>
      </div>
    </div>
  );
};
