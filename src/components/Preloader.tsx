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

  const [progress, setProgress] = useState(15);
  const overlayRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const wordGroupRef = useRef<HTMLDivElement>(null);
  const rFillRef = useRef<HTMLSpanElement>(null);
  const ashLettersRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (wordGroupRef.current) {
      wordGroupRef.current.style.willChange = 'auto';
    }
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setShouldShow(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!shouldShow) {
      onComplete();
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let handoffStarted = false;

    // Hard cap: total first-visit sequence never exceeds 1.5s
    const hardTimeout = window.setTimeout(() => {
      timelineRef.current?.kill();
      finish();
    }, 1500);

    const startHandoff = () => {
      if (cancelled || handoffStarted) return;
      handoffStarted = true;

      const group = wordGroupRef.current;
      const ashWrap = ashLettersRef.current;
      if (!group || !ashWrap) {
        finish();
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(hardTimeout);
          finish();
        },
      });
      timelineRef.current = tl;

      // 0.00s - 0.24s: Center RASH and stagger A, S, H in
      tl.to(
        group,
        {
          x: 0,
          duration: 0.24,
          ease: 'expo.out',
        },
        0
      );

      const ashSpans = ashWrap.querySelectorAll('span');
      if (ashSpans.length) {
        tl.fromTo(
          ashSpans,
          { x: 28, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.2,
            stagger: 0.045,
            ease: 'expo.out',
            immediateRender: false,
          },
          0
        );
      }

      // Fade out counter cleanly before flip
      if (counterRef.current) {
        tl.to(
          counterRef.current,
          {
            opacity: 0,
            duration: 0.14,
            ease: 'power2.out',
          },
          0.12
        );
      }

      // 0.25s - 0.52s: Transform-only shared-element flip to Hero wordmark
      tl.add(() => {
        const heroTarget = document.querySelector<HTMLElement>('[data-hero-wordmark]');
        if (!heroTarget) return;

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
            duration: 0.26,
            ease: 'power4.inOut',
          });
        }
      }, 0.25);

      tl.to(
        bgRef.current,
        {
          opacity: 0,
          duration: 0.24,
          ease: 'expo.out',
        },
        0.27
      );
    };

    const startProgressLoop = () => {
      if (cancelled) return;
      const group = wordGroupRef.current;
      const ashWrap = ashLettersRef.current;
      if (!group || !ashWrap) return;

      group.style.willChange = 'transform';

      // Center R initially using transform-only offset
      const ashWidth = ashWrap.getBoundingClientRect().width;
      gsap.set(group, { x: ashWidth * 0.5 });

      let targetProgress = 35;
      let currentProgress = 15;
      const startTime = performance.now();

      // Real milestone 1: Display font loaded -> 65%
      const fontPromise = document.fonts?.load
        ? Promise.race([
            document.fonts.load('600 1em "Bricolage Grotesque"'),
            document.fonts.ready,
            new Promise((resolve) => window.setTimeout(resolve, 140)),
          ])
        : Promise.resolve();

      fontPromise.then(() => {
        if (!cancelled) targetProgress = Math.max(targetProgress, 65);
      });

      // Real milestone 2: Document + hero images ready -> 100%
      const markAssetsReady = () => {
        if (!cancelled) targetProgress = 100;
      };

      if (document.readyState === 'complete') {
        targetProgress = 100;
      } else {
        window.addEventListener('load', markAssetsReady, { once: true });
        // Cap asset wait at 650ms so offscreen assets never delay first paint
        window.setTimeout(markAssetsReady, 650);
      }

      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = now - startTime;

        // Smoothly approach real targetProgress (never stall at 0)
        const step = (targetProgress - currentProgress) * 0.18;
        currentProgress = Math.min(100, currentProgress + Math.max(step, 0.9));

        const displayVal = Math.min(100, Math.round(currentProgress));
        setProgress(displayVal);
        if (rFillRef.current) {
          rFillRef.current.style.clipPath = `inset(${Math.max(0, 100 - currentProgress)}% 0 0 0)`;
        }

        // Minimum 450ms fill window so the R fill reads physically, total ~1.0s-1.2s
        if (currentProgress >= 99.5 && targetProgress >= 100 && elapsed >= 450) {
          setProgress(100);
          if (rFillRef.current) {
            rFillRef.current.style.clipPath = 'inset(0% 0 0 0)';
          }
          startHandoff();
          return;
        }

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
    };

    // Start immediately on mount (display font is preloaded in index.html)
    startProgressLoop();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(hardTimeout);
      timelineRef.current?.kill();
    };
  }, [shouldShow, finish, onComplete]);

  if (!shouldShow) return null;

  const fg = isDevMode ? '#F4F3EE' : '#0B0B0A';
  const bg = isDevMode ? '#0B0B0A' : '#F4F3EE';
  const strokeDim = isDevMode ? 'rgba(244, 243, 238, 0.28)' : 'rgba(11, 11, 10, 0.25)';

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

      {/* Center Stage: Uniform R-A-S-H Wordmark (R matches A-S-H exact font & size) */}
      <div className="relative z-10 h-full w-full flex items-center justify-center px-6">
        <div
          ref={wordGroupRef}
          className="flex items-baseline justify-center font-display font-semibold leading-none tracking-[-0.02em]"
          style={{ fontSize: 'clamp(3.25rem, 16vw, 48vh)' }}
        >
          {/* Uniform R with dim outline + bottom-up clip-path fill */}
          <span className="relative inline-block">
            <span
              aria-hidden="true"
              style={{
                color: 'transparent',
                WebkitTextStroke: `1.5px ${strokeDim}`,
              }}
            >
              R
            </span>
            <span
              ref={rFillRef}
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                color: fg,
                clipPath: 'inset(85% 0 0 0)',
              }}
            >
              R
            </span>
          </span>

          {/* A, S, H in natural flow */}
          <div ref={ashLettersRef} className="flex items-baseline">
            <span className="inline-block opacity-0">A</span>
            <span className="inline-block opacity-0">S</span>
            <span className="inline-block opacity-0">H</span>
          </div>
        </div>
      </div>

      {/* Bottom-Left: Rolling Odometer Counter (>= 14px, >= 4.5:1 contrast) */}
      <div
        ref={counterRef}
        className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 z-20 font-display font-semibold text-[56px] sm:text-[80px] leading-none tabular-nums flex items-start"
        style={{ color: fg }}
      >
        {hundreds > 0 && <OdometerDigit value={hundreds} />}
        {(hundreds > 0 || tens > 0) && <OdometerDigit value={tens} />}
        <OdometerDigit value={ones} />
      </div>
    </div>
  );
};
