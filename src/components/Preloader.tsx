import React, { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { studioData } from '../data/studioData';

interface PreloaderProps {
  onComplete: () => void;
}

const SESSION_KEY = 'rash-preloader-seen';

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [shouldShow, setShouldShow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReducedMotion()) return false;
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  });

  const [count, setCount] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const finish = () => {
    window.sessionStorage.setItem(SESSION_KEY, '1');
    setShouldShow(false);
    onComplete();
  };

  useEffect(() => {
    if (!shouldShow) {
      onComplete();
      return;
    }

    const counterObj = { value: 0 };
    const tl = gsap.timeline({
      onComplete: finish,
    });
    timelineRef.current = tl;

    // 0.00s - 1.35s: Count 0 -> 100
    tl.to(counterObj, {
      value: 100,
      duration: 1.3,
      ease: 'power2.inOut',
      onUpdate: () => setCount(Math.round(counterObj.value)),
    });

    // 1.35s - 1.75s: Counter collapses, RASH wordmark emerges
    tl.to(
      counterWrapRef.current,
      {
        opacity: 0,
        scale: 0.85,
        duration: 0.35,
        ease: 'power2.in',
      },
      1.3
    );

    tl.fromTo(
      wordmarkRef.current,
      { opacity: 0, scale: 0.92, y: 18 },
      { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power3.out' },
      1.45
    );

    // 1.85s - 2.25s: Overlay wipes up to reveal Hero
    tl.to(
      overlayRef.current,
      {
        yPercent: -100,
        duration: 0.48,
        ease: 'power3.inOut',
      },
      1.88
    );

    return () => {
      tl.kill();
    };
  }, [shouldShow]);

  const handleSkip = () => {
    timelineRef.current?.kill();
    finish();
  };

  if (!shouldShow) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading RASH Studio"
      className="fixed inset-0 z-[9998] flex flex-col justify-between p-6 sm:p-10"
      style={{
        backgroundColor: 'var(--color-ink)',
        color: 'var(--color-paper)',
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-xs font-mono-label uppercase">
        <span className="text-[var(--color-lime)]">// RASH.STUDIO</span>
        <button
          type="button"
          onClick={handleSkip}
          className="rounded-full border border-[rgba(244,243,238,0.24)] px-3.5 py-1 text-[11px] text-[var(--color-paper)] transition-colors hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"
        >
          Skip
        </button>
      </div>

      {/* Center Stage: Counter collapses into RASH wordmark */}
      <div className="relative flex items-center justify-center flex-1">
        <div ref={counterWrapRef} className="flex flex-col items-center gap-4">
          <span className="font-mono-label text-6xl sm:text-8xl font-semibold tabular-nums tracking-tighter">
            {String(count).padStart(3, '0')}
          </span>
          <div className="w-40 h-[2px] bg-[rgba(244,243,238,0.16)] overflow-hidden rounded-full">
            <div
              className="h-full transition-all duration-75"
              style={{
                width: `${count}%`,
                backgroundColor: 'var(--color-lime)',
              }}
            />
          </div>
        </div>

        <div
          ref={wordmarkRef}
          className="absolute inset-0 flex items-center justify-center opacity-0 pointer-events-none"
        >
          <span className="wordmark-hero text-[var(--color-paper)]">
            {studioData.brand.name}
          </span>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between text-[11px] font-mono-label text-[rgba(244,243,238,0.55)] uppercase">
        <span>{studioData.brand.descriptor}</span>
        <span>{studioData.brand.tagline}</span>
      </div>
    </div>
  );
};
