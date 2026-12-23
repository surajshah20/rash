import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  RASH_ASH_PATHS,
  RASH_R_DOTS,
  RASH_R_PATH,
  RASH_WORDMARK_VIEWBOX,
} from '../data/brandWordmarkGeometry';
import { getLenis, gsap, prefersReducedMotion } from '../lib/animations';

interface PreloaderProps {
  onComplete: () => void;
}

export const PRELOADER_DURATION = 4.5;
const HARD_CAP_SECONDS = 6.0;
const SKIP_UNLOCK_MS = 1000;
const SESSION_KEY = 'rash-preloader-seen';
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const ASH_CLIPS = [
  { x: 575, width: 675 }, // A: 581..1244
  { x: 1245, width: 580 }, // S: 1248..1818
  { x: 1880, width: 590 }, // H: 1885..2462
];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const { isDevMode } = useTheme();
  const [shouldShow, setShouldShow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReducedMotion()) return false;
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  });

  const overlayRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const wordGroupRef = useRef<HTMLDivElement>(null);
  const rOutlineRef = useRef<SVGPathElement>(null);
  const rFillClipRectRef = useRef<SVGRectElement>(null);
  const dotsGroupRef = useRef<SVGGElement>(null);
  const ashPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const counterMaskRef = useRef<HTMLDivElement>(null);
  const hundredsReelRef = useRef<HTMLDivElement>(null);
  const tensReelRef = useRef<HTMLDivElement>(null);
  const onesReelRef = useRef<HTMLDivElement>(null);
  const counterAriaRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const countTweenRef = useRef<gsap.core.Tween | null>(null);
  const finishedRef = useRef(false);

  // Diagonal coordinates (top-left to bottom-right) + shimmer phase per dot
  const dotMeta = useMemo(() => {
    const coords = RASH_R_DOTS.map(([cx, cy], idx) => {
      const diag = cx * 0.7 + cy * 0.7;
      // Deterministic pseudo-random phase for 1.2s shimmer loop
      const phase = ((idx * 37) % 100) / 100 * Math.PI * 2;
      return { diag, phase };
    });
    const minDiag = Math.min(...coords.map((c) => c.diag));
    const maxDiag = Math.max(...coords.map((c) => c.diag));
    return { coords, minDiag, maxDiag };
  }, []);

  const unlockScroll = useCallback(() => {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    getLenis()?.start();
  }, []);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (wordGroupRef.current) {
      wordGroupRef.current.style.willChange = 'auto';
    }
    unlockScroll();
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setShouldShow(false);
    onComplete();
  }, [onComplete, unlockScroll]);

  // Frame-0 layout sync: lock scroll before measuring so scrollbar width never shifts hero rect
  useLayoutEffect(() => {
    if (!shouldShow) return;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const group = wordGroupRef.current;
    const heroTarget = document.querySelector<HTMLElement>('[data-hero-wordmark]');
    if (!group || !heroTarget) return;

    const rect = heroTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      group.style.left = `${rect.left}px`;
      group.style.top = `${rect.top}px`;
      group.style.width = `${rect.width}px`;
      group.style.height = `${rect.height}px`;
      // R center in viewBox (-40..2502) is (286.5 + 40) / 2542
      const rCenterX = rect.left + rect.width * (326.5 / 2542);
      const centerDx = window.innerWidth / 2 - rCenterX;
      gsap.set(group, { x: centerDx, y: 0 });
    }
  }, [shouldShow]);

  useEffect(() => {
    if (!shouldShow) {
      unlockScroll();
      onComplete();
      return;
    }

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    getLenis()?.stop();

    let cancelled = false;
    let handoffStarted = false;
    let skipping = false;
    const mountTime = performance.now();

    // Derived timings from PRELOADER_DURATION = 4.5s
    const tFadeIn = PRELOADER_DURATION * (0.2 / 4.5); // 0.2s
    const tCountDur = PRELOADER_DURATION * (3.2 / 4.5); // 3.2s
    const tCounterExit = PRELOADER_DURATION * (0.2 / 4.5); // 0.2s (slides up 0.4s overlapping ASH start)
    const tAshDur = PRELOADER_DURATION * (0.9 / 4.5); // 0.9s (stagger 0.06s, expo.out)
    const tAshStagger = 0.06;

    const hardTimeout = window.setTimeout(() => {
      countTweenRef.current?.kill();
      timelineRef.current?.kill();
      finish();
    }, HARD_CAP_SECONDS * 1000);

    const group = wordGroupRef.current;
    const dotsGroup = dotsGroupRef.current;
    const counterMask = counterMaskRef.current;
    const onesReel = onesReelRef.current;
    const tensReel = tensReelRef.current;
    const hundredsReel = hundredsReelRef.current;

    if (!group || !counterMask || !onesReel || !tensReel || !hundredsReel) {
      window.clearTimeout(hardTimeout);
      finish();
      return;
    }

    group.style.willChange = 'transform';

    // Keep exact alignment if hero rect updates after fonts load or resize
    const syncToHeroRect = () => {
      if (handoffStarted) return;
      const heroTarget = document.querySelector<HTMLElement>('[data-hero-wordmark]');
      if (!heroTarget) return;
      const rect = heroTarget.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        group.style.left = `${rect.left}px`;
        group.style.top = `${rect.top}px`;
        group.style.width = `${rect.width}px`;
        group.style.height = `${rect.height}px`;
        const rCenterX = rect.left + rect.width * (326.5 / 2542);
        const centerDx = window.innerWidth / 2 - rCenterX;
        gsap.set(group, { x: centerDx, y: 0 });
      }
    };

    window.addEventListener('resize', syncToHeroRect);

    // Prepare A, S, H hidden behind their own overflow masks at translateX(-100%)
    ASH_CLIPS.forEach((clip, i) => {
      const p = ashPathRefs.current[i];
      if (p) gsap.set(p, { x: -clip.width, opacity: 1 });
    });

    const dotCircles = dotsGroup
      ? (Array.from(dotsGroup.querySelectorAll('circle')) as SVGCircleElement[])
      : [];
    dotCircles.forEach((c) => {
      c.style.transformBox = 'fill-box';
      c.style.transformOrigin = 'center center';
      c.style.transform = 'scale(0)';
    });

    // Initialise counter reels
    gsap.set(onesReel, { y: '-1em' });
    gsap.set(tensReel, { y: '0em' });
    gsap.set(hundredsReel, { y: '0em' });

    let lastInt = 1;
    let lastTens = 0;
    let lastHundreds = 0;

    const updateDotsAndStem = (progress: number, timeSec: number) => {
      const { coords, minDiag, maxDiag } = dotMeta;
      const softFront = 120;
      const sweepPos = minDiag + progress * (maxDiag - minDiag + softFront);

      for (let i = 0; i < dotCircles.length; i++) {
        const circle = dotCircles[i];
        const { diag, phase } = coords[i];
        const raw = (sweepPos - diag) / softFront;
        const t = Math.max(0, Math.min(1, raw));
        // Subtle 1 -> 1.15 -> 1 shimmer only on active dot front
        const shimmer =
          t > 0.08 && t < 0.96
            ? 1 + 0.15 * Math.abs(Math.sin((timeSec / 1.2) * Math.PI + phase))
            : 1;
        circle.style.transform = `scale(${(t * shimmer).toFixed(4)})`;
      }

      // Solid left stem follows behind the dot front
      if (rFillClipRectRef.current) {
        const stemProgress = Math.max(0, Math.min(1, progress * 1.05 - 0.05));
        const h = 768 * stemProgress;
        rFillClipRectRef.current.setAttribute('y', String(728 - h));
        rFillClipRectRef.current.setAttribute('height', String(h));
      }
    };

    const rollReelsTo = (n: number) => {
      const clamped = Math.max(1, Math.min(100, n));
      if (counterAriaRef.current) {
        counterAriaRef.current.textContent = String(clamped).padStart(2, '0');
      }

      const ones = clamped % 10;
      const tens = Math.floor((clamped % 100) / 10);
      const hundreds = Math.floor(clamped / 100);

      gsap.to(onesReel, {
        y: `${-ones}em`,
        duration: 0.09,
        ease: 'power2.out',
        overwrite: true,
      });

      if (tens !== lastTens) {
        lastTens = tens;
        gsap.to(tensReel, {
          y: `${-tens}em`,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: true,
        });
      }

      if (hundreds !== lastHundreds) {
        lastHundreds = hundreds;
        gsap.to(hundredsReel, {
          y: `${-hundreds}em`,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: true,
        });
      }
    };

    let fontsReady = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
        syncToHeroRect();
      });
    } else {
      fontsReady = true;
    }

    const isHeroReady = () => Boolean(document.querySelector('[data-hero-wordmark]'));

    const runHandoff = (fast = false) => {
      if (cancelled || handoffStarted) return;
      handoffStarted = true;
      syncToHeroRect();

      const ashDur = fast ? 0.45 : tAshDur;
      const ashStagger = fast ? 0.03 : tAshStagger;
      const counterSlideDur = fast ? 0.2 : 0.4;

      // Ensure R stem + dots are 100% complete
      updateDotsAndStem(1, performance.now() / 1000);

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(hardTimeout);
          finish();
        },
      });
      timelineRef.current = tl;

      // Counter slides up out of its mask (y -100%, 0.4s) just before letters reveal
      tl.to(
        counterMask,
        {
          yPercent: -100,
          duration: counterSlideDur,
          ease: 'power3.out',
        },
        0
      );

      const revealStart = counterSlideDur * 0.5;

      // A, S, H slide out from behind the R (translateX -100% -> 0, stagger 0.06s, expo.out, 0.9s total)
      const ashEls = ashPathRefs.current.filter((el): el is SVGPathElement => el !== null);
      if (ashEls.length) {
        tl.to(
          ashEls,
          {
            x: 0,
            duration: Math.max(0.25, ashDur - ashStagger * 2),
            stagger: ashStagger,
            ease: 'expo.out',
          },
          revealStart
        );
      }

      // Container translates back to x=0 so RASH ends in exact Hero position (no scale, no jump)
      tl.to(
        group,
        {
          x: 0,
          duration: ashDur,
          ease: 'expo.out',
        },
        revealStart
      );

      if (rOutlineRef.current) {
        tl.to(
          rOutlineRef.current,
          {
            opacity: 0,
            duration: ashDur * 0.4,
            ease: 'power2.out',
          },
          revealStart + 0.1
        );
      }

      if (bgRef.current) {
        tl.to(
          bgRef.current,
          {
            opacity: 0,
            duration: ashDur * 0.6,
            ease: 'power2.out',
          },
          revealStart + ashDur * 0.35
        );
      }
    };

    const waitAndRunHandoff = (fast = false) => {
      if (cancelled || handoffStarted) return;
      if (fast || (fontsReady && isHeroReady())) {
        runHandoff(fast);
        return;
      }
      const poll = window.setInterval(() => {
        if (cancelled || handoffStarted) {
          window.clearInterval(poll);
          return;
        }
        if (fontsReady && isHeroReady()) {
          window.clearInterval(poll);
          runHandoff(false);
        }
      }, 40);
    };

    // Counter 1 -> 100 over 3.2s with power1.inOut
    const counterObj = { val: 1 };
    updateDotsAndStem(0.01, performance.now() / 1000);

    gsap.fromTo(
      counterMask,
      { opacity: 0 },
      { opacity: 1, duration: tFadeIn, ease: 'power2.out' }
    );

    countTweenRef.current = gsap.to(counterObj, {
      val: 100,
      duration: tCountDur,
      delay: tFadeIn,
      ease: 'power1.inOut',
      onUpdate: () => {
        if (cancelled) return;
        const n = Math.max(1, Math.min(100, Math.round(counterObj.val)));
        // Step integer-by-integer if a frame lag jumped >1
        if (n > lastInt) {
          lastInt = n;
          rollReelsTo(n);
        }
        updateDotsAndStem(counterObj.val / 100, performance.now() / 1000);
      },
      onComplete: () => {
        if (cancelled || skipping) return;
        if (lastInt < 100) {
          lastInt = 100;
          rollReelsTo(100);
        }
        updateDotsAndStem(1, performance.now() / 1000);
        waitAndRunHandoff(false);
      },
    });

    // Skip on click/key/scroll after 1.0s
    const handleSkip = () => {
      if (cancelled || skipping || handoffStarted) return;
      if (performance.now() - mountTime < SKIP_UNLOCK_MS) return;

      skipping = true;
      countTweenRef.current?.kill();
      gsap.killTweensOf(counterMask);
      gsap.set(counterMask, { opacity: 1 });

      countTweenRef.current = gsap.to(counterObj, {
        val: 100,
        duration: 0.4,
        ease: 'power2.out',
        onUpdate: () => {
          if (cancelled) return;
          const n = Math.max(1, Math.min(100, Math.round(counterObj.val)));
          if (n > lastInt) {
            lastInt = n;
            rollReelsTo(n);
          }
          updateDotsAndStem(counterObj.val / 100, performance.now() / 1000);
        },
        onComplete: () => {
          if (cancelled) return;
          lastInt = 100;
          rollReelsTo(100);
          updateDotsAndStem(1, performance.now() / 1000);
          waitAndRunHandoff(true);
        },
      });
    };

    window.addEventListener('pointerdown', handleSkip, { passive: true });
    window.addEventListener('keydown', handleSkip);
    window.addEventListener('wheel', handleSkip, { passive: true });
    window.addEventListener('touchmove', handleSkip, { passive: true });

    void tCounterExit;

    return () => {
      cancelled = true;
      window.clearTimeout(hardTimeout);
      window.removeEventListener('resize', syncToHeroRect);
      countTweenRef.current?.kill();
      timelineRef.current?.kill();
      window.removeEventListener('pointerdown', handleSkip);
      window.removeEventListener('keydown', handleSkip);
      window.removeEventListener('wheel', handleSkip);
      window.removeEventListener('touchmove', handleSkip);
      unlockScroll();
    };
  }, [shouldShow, dotMeta, finish, onComplete, unlockScroll]);

  if (!shouldShow) return null;

  const fg = isDevMode ? '#F4F3EE' : '#0B0B0A';
  const bg = isDevMode ? '#0B0B0A' : '#FFFFFF';
  const counterFg = isDevMode ? '#F4F3EE' : '#0B0B0A';

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading RASH Studio"
      className="fixed inset-0 z-[9998] overflow-hidden select-none"
      style={{ color: fg }}
    >
      {/* Curtain */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{ backgroundColor: bg }}
      />

      {/* Wordmark positioned to exact Hero wordmark rect; R centre-locked via translateX */}
      <div
        ref={wordGroupRef}
        className="fixed z-10"
        style={{ left: 0, top: 0 }}
      >
        <svg
          viewBox={RASH_WORDMARK_VIEWBOX}
          className="w-full h-full block overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <mask id="preloader-r-mask" maskUnits="userSpaceOnUse" x="-20" y="-20" width="640" height="740">
              <path d={RASH_R_PATH} fill="#fff" />
            </mask>
            <clipPath id="preloader-r-fill-clip">
              <rect ref={rFillClipRectRef} x="-40" y="728" width="660" height="0" />
            </clipPath>
            <clipPath id="preloader-r-dots-clip">
              <rect x="144" y="-20" width="500" height="760" />
            </clipPath>
            {ASH_CLIPS.map((clip, i) => (
              <clipPath key={i} id={`ash-clip-${i}`}>
                <rect x={clip.x} y="-40" width={clip.width} height="768" />
              </clipPath>
            ))}
          </defs>

          {/* 1px outline R (opacity 0.35) */}
          <path
            ref={rOutlineRef}
            d={RASH_R_PATH}
            fill="none"
            stroke={fg}
            strokeOpacity={0.35}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />

          {/* Solid left stem ONLY (0..150, masked by R, follows behind dot front) */}
          <g clipPath="url(#preloader-r-fill-clip)">
            <rect
              x="0"
              y="0"
              width="150"
              height="700"
              fill={fg}
              mask="url(#preloader-r-mask)"
            />
          </g>

          {/* Halftone dots on right side of R (diagonal sweep + 120px soft front + shimmer) */}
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

          {/* A, S, H letters each clipped by their own overflow mask */}
          <g fill={fg}>
            {RASH_ASH_PATHS.map((d, i) => (
              <g key={i} clipPath={`url(#ash-clip-${i})`}>
                <path
                  ref={(el) => {
                    ashPathRefs.current[i] = el;
                  }}
                  d={d}
                  opacity={0}
                />
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* Bottom-Left Odometer Counter: 40px from edges, Instrument Sans 500, 3 reels */}
      <div className="fixed bottom-[40px] left-[40px] z-20 overflow-hidden">
        <div
          ref={counterMaskRef}
          className="flex items-start font-medium tabular-nums leading-none"
          style={{
            fontFamily: "'Instrument Sans', sans-serif",
            fontSize: 'clamp(40px, 5vw, 72px)',
            color: counterFg,
          }}
        >
          <span ref={counterAriaRef} className="sr-only">
            01
          </span>

          {/* Hundreds reel: blank until 100 */}
          <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden" aria-hidden="true">
            <div ref={hundredsReelRef} className="flex flex-col will-change-transform">
              <span className="block h-[1em] leading-[1em]">&nbsp;</span>
              <span className="block h-[1em] leading-[1em]">1</span>
            </div>
          </span>

          {/* Tens reel (0-9) */}
          <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden" aria-hidden="true">
            <div ref={tensReelRef} className="flex flex-col will-change-transform">
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1em] leading-[1em]">
                  {d}
                </span>
              ))}
            </div>
          </span>

          {/* Ones reel (0-9) */}
          <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden" aria-hidden="true">
            <div ref={onesReelRef} className="flex flex-col will-change-transform">
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1em] leading-[1em]">
                  {d}
                </span>
              ))}
            </div>
          </span>
        </div>
      </div>
    </div>
  );
};
