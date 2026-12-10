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
    <span className="relative inline-block h-[1.2em] w-[0.68em] overflow-hidden align-top">
      <span
        className="flex flex-col transition-transform duration-150 ease-out will-change-transform"
        style={{ transform: `translateY(-${value * 10}%)` }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="block h-[1.2em] leading-[1.2em] text-center">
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
    if (prefersReducedMotion()) return false;
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  });

  const [progress, setProgress] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const wordGroupRef = useRef<HTMLDivElement>(null);
  const rFillRef = useRef<SVGTextElement>(null);
  const ashLettersRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (wordGroupRef.current) {
      wordGroupRef.current.style.willChange = 'auto';
    }
    window.sessionStorage.setItem(SESSION_KEY, '1');
    setShouldShow(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!shouldShow) {
      onComplete();
      return;
    }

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
      const group = wordGroupRef.current;
      const ashWrap = ashLettersRef.current;
      if (!group || !ashWrap) return;

      group.style.willChange = 'transform';

      // Measure A-S-H width so R starts dead-center using transform-only offset (no width animation)
      const ashWidth = ashWrap.getBoundingClientRect().width;
      gsap.set(group, { x: ashWidth * 0.5 });

      const prog = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(hardTimeout);
          finish();
        },
      });
      timelineRef.current = tl;

      // 0.0s - 0.7s: Big R fills bottom-up while odometer counter runs 0 -> 100
      tl.to(
        prog,
        {
          val: 100,
          duration: 0.7,
          ease: 'power2.inOut',
          onUpdate: () => {
            const p = Math.round(prog.val);
            setProgress(p);
            if (rFillRef.current) {
              rFillRef.current.style.clipPath = `inset(${100 - prog.val}% 0 0 0)`;
            }
          },
          onComplete: () => {
            setProgress(100);
            if (rFillRef.current) {
              rFillRef.current.style.clipPath = 'inset(0% 0 0 0)';
            }
          },
        },
        0
      );

      // 0.7s - 0.92s: Center group with transform x:0 as A, S, H slide in (40ms stagger)
      tl.to(
        group,
        {
          x: 0,
          duration: 0.24,
          ease: 'expo.out',
        },
        0.7
      );

      const ashSpans = ashWrap.querySelectorAll('span');
      if (ashSpans.length) {
        tl.fromTo(
          ashSpans,
          { x: 32, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.2,
            stagger: 0.04,
            ease: 'expo.out',
            immediateRender: false,
          },
          0.7
        );
      }

      // Fade out counter & Skip at start of handoff
      tl.to(
        [counterRef.current, skipRef.current],
        {
          opacity: 0,
          duration: 0.16,
          ease: 'power2.out',
        },
        0.84
      );

      // 0.92s - 1.15s: Transform-only shared-element flip to Hero wordmark
      tl.add(() => {
        const heroTarget = document.querySelector<HTMLElement>('[data-hero-wordmark]');
        if (!heroTarget) return;

        // Ensure exact x:0, y:0, scale:1 before measuring un-transformed center rect
        gsap.set(group, { x: 0, y: 0, scale: 1 });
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
            duration: 0.23,
            ease: 'power4.inOut',
          });
        }
      }, 0.92);

      tl.to(
        bgRef.current,
        {
          opacity: 0,
          duration: 0.22,
          ease: 'expo.out',
        },
        0.93
      );
    };

    if (document.fonts?.ready) {
      Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 1000)),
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
      {/* Theme-aware background */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{ backgroundColor: bg }}
      />

      {/* Center Stage: Shared RASH Wordmark */}
      <div className="relative z-10 h-full w-full flex items-center justify-center px-6">
        <div
          ref={wordGroupRef}
          className="flex items-baseline justify-center"
          style={{ fontSize: 'clamp(3.25rem, 16vw, 48vh)' }}
        >
          {/* Large R matching A-S-H cap height & baseline */}
          <svg
            viewBox="0 0 162 210"
            className="h-[0.94em] w-auto overflow-visible shrink-0"
            aria-hidden="true"
          >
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
            <text
              ref={rFillRef}
              x="4"
              y="196"
              fill={fg}
              style={{ clipPath: 'inset(100% 0 0 0)' }}
              fontFamily="var(--font-display)"
              fontWeight="600"
              fontSize="240"
            >
              R
            </text>
          </svg>

          {/* A, S, H in natural flow (hidden until 1.2s, revealed with transform + opacity) */}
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

      {/* Bottom-Left: Rolling Odometer Counter (display font, no mono) */}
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
        ref={skipRef}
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
