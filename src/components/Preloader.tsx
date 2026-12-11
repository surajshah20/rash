import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  RASH_ASH_PATHS,
  RASH_R_DOTS,
  RASH_R_PATH,
  RASH_WORDMARK_VIEWBOX,
} from '../data/brandWordmarkGeometry';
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
  const rOutlineRef = useRef<SVGPathElement>(null);
  const rFillClipRectRef = useRef<SVGRectElement>(null);
  const rStemClipRectRef = useRef<SVGRectElement>(null);
  const dotsGroupRef = useRef<SVGGElement>(null);
  const ashGroupRef = useRef<SVGGElement>(null);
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

    // Hard cap: total first-visit sequence stays under ~2.2s
    const hardTimeout = window.setTimeout(() => {
      timelineRef.current?.kill();
      finish();
    }, 2100);

    const startHandoff = () => {
      if (cancelled || handoffStarted) return;
      handoffStarted = true;

      const group = wordGroupRef.current;
      const ashGroup = ashGroupRef.current;
      const dotsGroup = dotsGroupRef.current;
      if (!group || !ashGroup) {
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

      // 0.00s - 0.25s: Center wordmark and stagger A, S, H in
      tl.to(
        group,
        {
          x: 0,
          duration: 0.25,
          ease: 'expo.out',
        },
        0
      );

      const ashPaths = ashGroup.querySelectorAll('path');
      if (ashPaths.length) {
        tl.fromTo(
          ashPaths,
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.22,
            stagger: 0.045,
            ease: 'expo.out',
            immediateRender: false,
          },
          0
        );
      }

      // Fade out counter cleanly
      if (counterRef.current) {
        tl.to(
          counterRef.current,
          {
            opacity: 0,
            duration: 0.16,
            ease: 'power2.out',
          },
          0.16
        );
      }

      // 0.25s - 0.57s: Dissolve right side of R into halftone dots (~320ms, stem outward L->R)
      if (rOutlineRef.current) {
        tl.to(
          rOutlineRef.current,
          {
            opacity: 0,
            duration: 0.18,
            ease: 'power2.out',
          },
          0.24
        );
      }

      if (rStemClipRectRef.current) {
        tl.to(
          rStemClipRectRef.current,
          {
            scaleX: 144 / 600,
            duration: 0.26,
            ease: 'power2.inOut',
            transformOrigin: 'left center',
          },
          0.25
        );
      }

      if (dotsGroup) {
        const circles = dotsGroup.querySelectorAll('circle');
        if (circles.length) {
          tl.fromTo(
            circles,
            { scale: 0 },
            {
              scale: 1,
              duration: 0.16,
              stagger: { amount: 0.2, from: 'start' },
              ease: 'power2.out',
            },
            0.25
          );
        }
      }

      // 0.57s - 0.87s: Transform-only shared-element flip of exact dissolving-R lockup to Hero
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
            duration: 0.3,
            ease: 'power4.inOut',
          });
        }
      }, 0.57);

      tl.to(
        bgRef.current,
        {
          opacity: 0,
          duration: 0.26,
          ease: 'expo.out',
        },
        0.61
      );
    };

    const startProgressLoop = () => {
      if (cancelled) return;
      const group = wordGroupRef.current;
      if (!group) return;

      group.style.willChange = 'transform';

      // Center R (0..573) inside 2542-wide viewBox using transform-only offset
      const groupWidth = group.getBoundingClientRect().width;
      gsap.set(group, { x: groupWidth * 0.3715 });

      if (dotsGroupRef.current) {
        gsap.set(dotsGroupRef.current.querySelectorAll('circle'), {
          scale: 0,
          transformOrigin: 'center center',
        });
      }

      let targetProgress = 35;
      let currentProgress = 15;
      const startTime = performance.now();

      // Real milestone 1: Display font loaded -> 65%
      const fontPromise = document.fonts?.load
        ? Promise.race([
            document.fonts.load('700 1em "Bricolage Grotesque"'),
            document.fonts.ready,
            new Promise((resolve) => window.setTimeout(resolve, 140)),
          ])
        : Promise.resolve();

      fontPromise.then(() => {
        if (!cancelled) targetProgress = Math.max(targetProgress, 65);
      });

      // Real milestone 2: Document + hero assets ready -> 100%
      const markAssetsReady = () => {
        if (!cancelled) targetProgress = 100;
      };

      if (document.readyState === 'complete') {
        targetProgress = 100;
      } else {
        window.addEventListener('load', markAssetsReady, { once: true });
        window.setTimeout(markAssetsReady, 600);
      }

      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = now - startTime;

        const step = (targetProgress - currentProgress) * 0.18;
        currentProgress = Math.min(100, currentProgress + Math.max(step, 1.0));

        const displayVal = Math.min(100, Math.round(currentProgress));
        setProgress(displayVal);
        if (rFillClipRectRef.current) {
          const fillRatio = currentProgress / 100;
          const h = 768 * fillRatio;
          rFillClipRectRef.current.setAttribute('y', String(728 - h));
          rFillClipRectRef.current.setAttribute('height', String(h));
        }

        if (currentProgress >= 99.5 && targetProgress >= 100 && elapsed >= 450) {
          setProgress(100);
          if (rFillClipRectRef.current) {
            rFillClipRectRef.current.setAttribute('y', '-40');
            rFillClipRectRef.current.setAttribute('height', '768');
          }
          startHandoff();
          return;
        }

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
    };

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

      {/* Center Stage: Exact 2542x768 RASH SVG matching Hero wordmark */}
      <div className="relative z-10 h-full w-full flex items-center justify-center px-6">
        <div ref={wordGroupRef} className="w-[min(86vw,1080px)]">
          <svg
            viewBox={RASH_WORDMARK_VIEWBOX}
            className="w-full h-auto block overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <mask id="preloader-r-mask" maskUnits="userSpaceOnUse" x="-20" y="-20" width="640" height="740">
                <path d={RASH_R_PATH} fill="#fff" />
              </mask>
              <clipPath id="preloader-r-fill-clip">
                <rect ref={rFillClipRectRef} x="-40" y="612" width="660" height="116" />
              </clipPath>
              <clipPath id="preloader-r-stem-clip">
                <rect ref={rStemClipRectRef} x="0" y="-40" width="600" height="768" />
              </clipPath>
              <clipPath id="preloader-r-dots-clip">
                <rect x="144" y="-20" width="500" height="760" />
              </clipPath>
            </defs>

            {/* Dim outline R */}
            <path
              ref={rOutlineRef}
              d={RASH_R_PATH}
              fill="none"
              stroke={strokeDim}
              strokeWidth="6"
            />

            {/* Solid R fill (fills bottom-up, then right side clips back to stem 0..144) */}
            <g clipPath="url(#preloader-r-stem-clip)">
              <path
                d={RASH_R_PATH}
                fill={fg}
                clipPath="url(#preloader-r-fill-clip)"
              />
            </g>

            {/* Halftone dots on right side of R (scale in left-to-right before flip) */}
            <g
              ref={dotsGroupRef}
              fill={fg}
              mask="url(#preloader-r-mask)"
              clipPath="url(#preloader-r-dots-clip)"
            >
              {RASH_R_DOTS.map(([cx, cy, r], i) => (
                <circle key={i} cx={cx} cy={cy} r={r} />
              ))}
            </g>

            {/* A, S, H letter paths (stagger in after R fills) */}
            <g ref={ashGroupRef} fill={fg}>
              {RASH_ASH_PATHS.map((d, i) => (
                <path key={i} d={d} opacity={0} />
              ))}
            </g>
          </svg>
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
