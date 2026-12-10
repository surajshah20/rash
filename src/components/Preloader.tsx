import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { gsap, prefersReducedMotion } from '../lib/animations';

interface PreloaderProps {
  onComplete: () => void;
}

const SESSION_KEY = 'rash-preloader-seen';
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const OdometerDigit: React.FC<{ value: number }> = ({ value }) => {
  return (
    <span className="relative inline-block h-[1.15em] w-[0.65em] overflow-hidden align-top">
      <span
        className="flex flex-col transition-transform duration-150 ease-out will-change-transform"
        style={{ transform: `translateY(-${value * 1.15}em)` }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="block h-[1.15em] leading-[1.15em] text-center">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
};

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const { isDevMode } = useTheme();
  const [shouldShow, setShouldShow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  });

  const [progress, setProgress] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const wordGroupRef = useRef<HTMLDivElement>(null);
  const ashLettersRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    window.sessionStorage.setItem(SESSION_KEY, '1');
    setShouldShow(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!shouldShow) {
      onComplete();
      return;
    }

    // prefers-reduced-motion: no sequence, quick 300ms fade
    if (prefersReducedMotion()) {
      const tween = gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power1.out',
        onComplete: finish,
      });
      return () => {
        tween.kill();
      };
    }

    let cancelled = false;
    const hardTimeout = window.setTimeout(() => {
      timelineRef.current?.kill();
      finish();
    }, 3500);

    const runSequence = () => {
      if (cancelled) return;
      const fontsAlreadyReady = document.fonts?.status === 'loaded';
      const fillDuration = fontsAlreadyReady ? 1.05 : 1.25;

      const prog = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(hardTimeout);
          finish();
        },
      });
      timelineRef.current = tl;

      // Center "R" visually while A-S-H is collapsed
      gsap.set(ashLettersRef.current, { width: 0, overflow: 'hidden', opacity: 0 });

      // 1) Progress 0 -> 100: bottom-up fill of "R" + rolling odometer counter
      tl.to(prog, {
        val: 100,
        duration: fillDuration,
        ease: 'power2.inOut',
        onUpdate: () => {
          setProgress(Math.round(prog.val));
        },
      });

      // 2) At 100: A, S, H slide in from the right beside R; counter fades out
      tl.to(
        ashLettersRef.current,
        { width: 'auto', opacity: 1, duration: 0.34, ease: 'power3.out' },
        fillDuration
      );
      const ashSpans = ashLettersRef.current?.querySelectorAll('span');
      if (ashSpans?.length) {
        tl.fromTo(
          ashSpans,
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.3,
            stagger: 0.04,
            ease: 'power3.out',
            immediateRender: false,
          },
          fillDuration
        );
      }

      tl.to(
        counterRef.current,
        { opacity: 0, y: 12, duration: 0.25, ease: 'power2.in' },
        fillDuration + 0.08
      );

      // 3) Shared-element handoff: scale & translate R-A-S-H into Hero wordmark's exact rect
      tl.add(() => {
        const group = wordGroupRef.current;
        const heroTarget = document.querySelector<HTMLElement>('[data-hero-wordmark]');
        if (!group || !heroTarget) return;

        const fromRect = group.getBoundingClientRect();
        const toRect = heroTarget.getBoundingClientRect();
        if (fromRect.width > 0 && toRect.width > 0) {
          const scale = toRect.width / fromRect.width;
          const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
          const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);

          gsap.to(group, {
            x: dx,
            y: dy,
            scale,
            duration: 0.55,
            ease: 'power3.inOut',
          });
        }
      }, fillDuration + 0.26);

      // 4) Fade away loader background to hand off cleanly to Hero (total <= 2.2s)
      tl.to(
        bgRef.current,
        {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
        },
        fillDuration + 0.42
      );
    };

    if (document.fonts?.ready) {
      Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 1200)),
      ]).then(runSequence);
    } else {
      runSequence();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(hardTimeout);
      timelineRef.current?.kill();
    };
  }, [shouldShow, finish, onComplete]);

  const handleSkip = () => {
    timelineRef.current?.kill();
    finish();
  };

  if (!shouldShow) return null;

  const fg = isDevMode ? '#F4F3EE' : '#0B0B0A';
  const bg = isDevMode ? '#0B0B0A' : '#F4F3EE';
  const strokeDim = isDevMode ? 'rgba(244, 243, 238, 0.24)' : 'rgba(11, 11, 10, 0.22)';

  const hundreds = Math.floor(progress / 100);
  const tens = Math.floor((progress % 100) / 10);
  const ones = progress % 10;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading RASH Studio"
      className="fixed inset-0 z-[9998] overflow-hidden select-none"
      style={{ color: fg }}
    >
      {/* Background Layer */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{ backgroundColor: bg }}
      />

      {/* Center Stage: Large Outlined/Filled "R" + Sliding "A S H" */}
      <div className="relative z-10 h-full w-full flex items-center justify-center px-6">
        <div
          ref={wordGroupRef}
          className="flex items-baseline justify-center will-change-transform"
          style={{ fontSize: 'clamp(4.25rem, 19vw, 48vh)' }}
        >
          {/* Large R matching A-S-H cap height & baseline */}
          <svg
            viewBox="0 0 162 210"
            className="h-[0.94em] w-auto overflow-visible shrink-0"
            aria-hidden="true"
          >
            {/* Dim grey outline */}
            <text
              x="4"
              y="196"
              fill="none"
              stroke={strokeDim}
              strokeWidth="2.5"
              fontFamily="var(--font-display)"
              fontWeight="600"
              fontSize="240"
            >
              R
            </text>

            {/* Bottom-up fill driven by progress */}
            <text
              x="4"
              y="196"
              fill={fg}
              style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }}
              fontFamily="var(--font-display)"
              fontWeight="600"
              fontSize="240"
            >
              R
            </text>
          </svg>

          {/* A, S, H sliding in from the right at 100 */}
          <div
            ref={ashLettersRef}
            className="flex items-baseline font-display font-semibold leading-none tracking-[-0.02em]"
          >
            <span className="inline-block opacity-0">A</span>
            <span className="inline-block opacity-0">S</span>
            <span className="inline-block opacity-0">H</span>
          </div>
        </div>
      </div>

      {/* Bottom-Left: Rolling Odometer Counter (~80px display font) */}
      <div
        ref={counterRef}
        className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 z-20 font-display font-semibold text-[56px] sm:text-[80px] leading-none tabular-nums flex items-start"
      >
        {hundreds > 0 && <OdometerDigit value={hundreds} />}
        {(hundreds > 0 || tens > 0) && <OdometerDigit value={tens} />}
        <OdometerDigit value={ones} />
      </div>

      {/* Bottom-Right: Small Skip button in body font */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 z-20 rounded-full border px-4 py-1.5 text-xs font-medium transition-opacity hover:opacity-75"
        style={{
          borderColor: strokeDim,
          color: fg,
          fontFamily: 'var(--font-body)',
        }}
      >
        Skip
      </button>
    </div>
  );
};
