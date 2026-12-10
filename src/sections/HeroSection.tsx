import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';

interface HeroSectionProps {
  ready: boolean;
}

const GLYPHS = [
  { char: 'R', dx: 0 },
  { char: 'A', dx: 2 },
  { char: 'S', dx: 2 },
  { char: 'H', dx: -12 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const { navigateWithWipe } = usePageTransition();

  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const svgTextRef = useRef<SVGTextElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);
  const mockupsStageRef = useRef<HTMLDivElement>(null);
  const browserMockRef = useRef<HTMLDivElement>(null);
  const phoneMockRef = useRef<HTMLDivElement>(null);
  const [hasMockupAssets, setHasMockupAssets] = useState(true);

  const [viewBox, setViewBox] = useState('0 0 820 200');

  const updateWordmarkBounds = useCallback(() => {
    const textEl = svgTextRef.current;
    if (!textEl) return;
    try {
      const bbox = textEl.getBBox();
      if (bbox.width <= 0 || bbox.height <= 0) return;

      const cw = 1200;
      const ch = 360;
      const off = document.createElement('canvas');
      off.width = cw;
      off.height = ch;
      const ctx = off.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, cw, ch);
        ctx.fillStyle = '#000';
        ctx.font = '600 260px "Bricolage Grotesque", system-ui, sans-serif';
        ctx.textBaseline = 'alphabetic';

        let cursorX = 80;
        const baseY = 270;
        for (const item of GLYPHS) {
          cursorX += item.dx;
          ctx.fillText(item.char, cursorX, baseY);
          cursorX += ctx.measureText(item.char).width - 4;
        }

        const data = ctx.getImageData(0, 0, cw, ch).data;
        let minX = cw;
        let maxX = 0;
        let minY = ch;
        let maxY = 0;
        for (let y = 0; y < ch; y++) {
          for (let x = 0; x < cw; x++) {
            if (data[(y * cw + x) * 4 + 3] > 20) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX > minX && maxY > minY) {
          const svgX = minX - 80;
          const svgY = minY - 270 + 210;
          const svgW = maxX - minX + 1;
          const svgH = maxY - minY + 1;
          setViewBox(`${svgX.toFixed(1)} ${svgY.toFixed(1)} ${svgW.toFixed(1)} ${svgH.toFixed(1)}`);
          return;
        }
      }

      setViewBox(
        `${bbox.x.toFixed(1)} ${bbox.y.toFixed(1)} ${bbox.width.toFixed(1)} ${bbox.height.toFixed(1)}`
      );
    } catch {
      // Keep fallback viewBox
    }
  }, []);

  useEffect(() => {
    updateWordmarkBounds();
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateWordmarkBounds);
    }

    const wrap = wordmarkRef.current;
    const ro = wrap ? new ResizeObserver(updateWordmarkBounds) : null;
    if (wrap && ro) ro.observe(wrap);
    window.addEventListener('resize', updateWordmarkBounds);

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateWordmarkBounds);
    };
  }, [updateWordmarkBounds]);

  useEffect(() => {
    if (ready) updateWordmarkBounds();
  }, [ready, updateWordmarkBounds]);

  // Entrance animation: wordmark swaps instantaneously with preloader (no ghosting),
  // while bottom row children fade up with an 80ms stagger.
  useEffect(() => {
    const wordmark = wordmarkRef.current;
    const bottomRow = bottomRowRef.current;
    if (!wordmark || !bottomRow) return;

    const items = Array.from(bottomRow.children) as HTMLElement[];

    if (!ready) {
      gsap.set(wordmark, { opacity: 0 });
      gsap.set(items, { opacity: 0, y: prefersReducedMotion() ? 0 : 14 });
      return;
    }

    // Exact swap at handoff completion
    gsap.set(wordmark, { opacity: 1, clearProps: 'transform' });

    if (prefersReducedMotion()) {
      gsap.to(items, {
        opacity: 1,
        duration: 0.25,
        stagger: 0.08,
        ease: 'power1.out',
        clearProps: 'opacity',
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // Scroll-linked parallax: Blushbook mockups start fully below 100svh fold and rise on scroll
  useEffect(() => {
    const stage = mockupsStageRef.current;
    const browser = browserMockRef.current;
    const phone = phoneMockRef.current;
    const section = sectionRef.current;
    if (!stage || !browser || !phone || !section || prefersReducedMotion() || !hasMockupAssets) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        browser,
        { y: 28 },
        {
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top 95%',
            end: 'top 20%',
            scrub: 0.6,
          },
        }
      );
      gsap.fromTo(
        phone,
        { y: 48 },
        {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top 95%',
            end: 'top 15%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [hasMockupAssets]);

  // Custom GSAP interaction: Elastic glyph-kick on hover/click of R-A-S-H letters
  const kickGlyph = (e: React.SyntheticEvent<SVGTSpanElement>) => {
    if (prefersReducedMotion()) return;
    const el = e.currentTarget;
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { y: -10 },
      {
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.42)',
      }
    );
  };

  return (
    <section ref={sectionRef} className="relative z-10 overflow-x-clip">
      {/* Calm 100svh Editorial Hero: Wordmark in upper-middle, 2-block row pinned to bottom */}
      <div className="min-h-[100svh] pt-28 sm:pt-36 pb-8 sm:pb-12 flex flex-col justify-between">
        <div
          ref={wordmarkRef}
          className="w-full max-w-[1780px] mx-auto px-[var(--gutter)]"
          style={{ opacity: ready ? 1 : 0 }}
        >
          <h1 className="sr-only">{studioData.brand.name}</h1>
          <svg
            data-hero-wordmark
            viewBox={viewBox}
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block select-none overflow-visible"
            style={{ color: 'var(--fg)' }}
            role="img"
            aria-label="RASH"
          >
            <text
              ref={svgTextRef}
              x="0"
              y="210"
              fill="currentColor"
              fontFamily="var(--font-display)"
              fontWeight="600"
              fontSize="260"
              letterSpacing="-4"
            >
              {GLYPHS.map((g) => (
                <tspan
                  key={g.char}
                  dx={g.dx}
                  onMouseEnter={kickGlyph}
                  onClick={kickGlyph}
                  style={{ cursor: 'pointer' }}
                >
                  {g.char}
                </tspan>
              ))}
            </text>
          </svg>
        </div>

        {/* Bottom Row pinned to bottom of 100svh viewport */}
        <div className="w-full max-w-[1780px] mx-auto px-[var(--gutter)]">
          <div
            ref={bottomRowRef}
            className="pt-5 border-t flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 sm:gap-8 tracking-normal"
            style={{ borderColor: 'var(--border)' }}
          >
            <p className="text-base sm:text-lg font-medium">
              {studioData.brand.descriptor}
            </p>
            <p className="text-sm sm:text-base max-w-xl sm:text-right" style={{ color: 'var(--fg-muted)' }}>
              {studioData.brand.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Below 100svh Fold: Selected Work Heading + Clickable Blushbook Device Pair */}
      {hasMockupAssets && (
        <div
          id="selected-work"
          ref={mockupsStageRef}
          className="w-full max-w-[1780px] mx-auto px-[var(--gutter)] pt-8 sm:pt-12 pb-10 sm:pb-14 flex flex-col items-center"
        >
          <div
            className="w-full pb-3.5 mb-6 sm:mb-8 border-b flex items-baseline justify-between"
            style={{ borderColor: 'var(--border)' }}
          >
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
              Selected work
            </h2>
          </div>

          <a
            href="/work/blushbook"
            onClick={(e) => {
              e.preventDefault();
              navigateWithWipe('/work/blushbook');
            }}
            data-cursor="view"
            aria-label="Blushbook, view case study"
            className="group relative flex flex-col sm:flex-row items-center justify-center w-full max-w-[820px] mx-auto transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8E01C] rounded-[24px]"
          >
            {/* Browser Window */}
            <div
              ref={browserMockRef}
              className="relative w-full max-w-[620px] rounded-[20px] sm:rounded-[24px] border overflow-hidden shadow-2xl"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div
                className="flex items-center justify-between px-4 py-2.5 border-b"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--fg-subtle)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--fg-subtle)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--fg-subtle)]" />
                </div>
                <span className="text-[11px]" style={{ color: 'var(--fg-muted)' }}>
                  getblushbook.com
                </span>
                <span className="w-8" />
              </div>

              <div className="w-full aspect-[16/10] overflow-hidden">
                <img
                  src="/work/blushbook/desktop.jpg"
                  alt="Blushbook desktop storefront"
                  loading="lazy"
                  onError={() => setHasMockupAssets(false)}
                  className="w-full h-full block object-cover object-top"
                />
              </div>
            </div>

            {/* Phone Mockup — shifted ~40px right so top-right of desktop site shows */}
            <div
              ref={phoneMockRef}
              className="relative z-10 w-[165px] sm:w-[210px] shrink-0 rounded-[24px] border overflow-hidden shadow-2xl -mt-10 sm:mt-20 sm:-ml-6"
              style={{
                backgroundColor: '#0B0B0A',
                borderColor: 'rgba(244,243,238,0.22)',
              }}
            >
              <div className="flex justify-center py-1.5 bg-[#0B0B0A]">
                <span className="h-1 w-9 rounded-full bg-[#F4F3EE]/25" />
              </div>
              <img
                src="/work/blushbook/mobile.jpg"
                alt="Blushbook mobile storefront"
                loading="lazy"
                onError={() => setHasMockupAssets(false)}
                className="w-full h-auto block object-cover object-top"
              />
            </div>
          </a>

          <p className="mt-3.5 text-xs sm:text-sm text-center" style={{ color: 'var(--fg-muted)' }}>
            Blushbook,{' '}
            <button
              type="button"
              onClick={() => navigateWithWipe('/work/blushbook')}
              data-cursor="pointer"
              className="font-semibold underline underline-offset-4 hover:opacity-75"
              style={{ color: 'var(--fg)' }}
            >
              view case study
            </button>
          </p>
        </div>
      )}
    </section>
  );
};
