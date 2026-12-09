import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { gsap, isTouchDevice, prefersReducedMotion } from '../lib/animations';
import { Magnet } from '../components/reactbits/Magnet';

interface HeroSectionProps {
  ready: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const { isDevMode } = useTheme();
  const { navigateWithWipe } = usePageTransition();

  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const svgTextRef = useRef<SVGTextElement>(null);
  const metaRowRef = useRef<HTMLDivElement>(null);
  const mockupsStageRef = useRef<HTMLDivElement>(null);
  const browserMockRef = useRef<HTMLDivElement>(null);
  const phoneMockRef = useRef<HTMLDivElement>(null);
  const [hasMockupAssets, setHasMockupAssets] = useState(true);

  // Exact ink bounding box viewBox so R's left stem and H's right stem align with content margins
  const [viewBox, setViewBox] = useState('0 0 820 200');

  const updateWordmarkBounds = useCallback(() => {
    const textEl = svgTextRef.current;
    if (!textEl) return;
    try {
      const bbox = textEl.getBBox();
      if (bbox.width <= 0 || bbox.height <= 0) return;

      // Measure actual ink pixels on an offscreen canvas to strip font side bearings & ascender/descender padding
      const cw = 1200;
      const ch = 360;
      const off = document.createElement('canvas');
      off.width = cw;
      off.height = ch;
      const ctx = off.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, cw, ch);
        ctx.fillStyle = '#000';
        ctx.font = '800 260px "Bricolage Grotesque", system-ui, sans-serif';
        ctx.textBaseline = 'alphabetic';

        const chars = [
          { ch: 'R', dx: 0 },
          { ch: 'A', dx: 4 },
          { ch: 'S', dx: 2 },
          { ch: 'H', dx: 6 },
        ];
        let cursorX = 80;
        const baseY = 270;
        for (const item of chars) {
          cursorX += item.dx;
          ctx.fillText(item.ch, cursorX, baseY);
          cursorX += ctx.measureText(item.ch).width - 4; // matches letterSpacing="-4"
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
          // Translate canvas pixel offsets (origin 80, 270) into SVG text space (origin 0, 210)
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

  // Recompute immediately on mount, after fonts load (before preloader ends), and on container resize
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

  // Also ensure bounds are refreshed right as preloader completes
  useEffect(() => {
    if (ready) updateWordmarkBounds();
  }, [ready, updateWordmarkBounds]);

  // Entrance animation (gentle fade even under prefers-reduced-motion)
  useEffect(() => {
    if (!ready) return;
    if (prefersReducedMotion()) {
      gsap.fromTo(
        [wordmarkRef.current, metaRowRef.current],
        { opacity: 0 },
        { opacity: 1, duration: 0.35, stagger: 0.08, ease: 'power1.out' }
      );
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
      );
      gsap.fromTo(
        metaRowRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.55, delay: 0.1, ease: 'power3.out' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // Scroll-linked parallax: pair rises to overlap bottom of wordmark with gentle depth difference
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
        { y: 40 },
        {
          y: -120,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
      gsap.fromTo(
        phone,
        { y: 75 },
        {
          y: -175,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [hasMockupAssets]);

  // Subtle cursor depth parallax on mockups (desktop fine pointer only)
  useEffect(() => {
    if (prefersReducedMotion() || isTouchDevice()) return;
    const section = sectionRef.current;
    if (!section) return;

    const browserX = gsap.quickTo(browserMockRef.current, 'x', { duration: 0.6, ease: 'power3.out' });
    const browserY = gsap.quickTo(browserMockRef.current, 'y', { duration: 0.6, ease: 'power3.out' });
    const phoneX = gsap.quickTo(phoneMockRef.current, 'x', { duration: 0.5, ease: 'power3.out' });
    const phoneY = gsap.quickTo(phoneMockRef.current, 'y', { duration: 0.5, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      browserX(nx * -18);
      browserY(ny * -12);
      phoneX(nx * 24);
      phoneY(ny * 16);
    };

    section.addEventListener('mousemove', onMove, { passive: true });
    return () => section.removeEventListener('mousemove', onMove);
  }, []);

  // Custom GSAP interaction: Elastic glyph-kick on hover/click of R-A-S-H letters
  const kickGlyph = (e: React.SyntheticEvent<SVGTSpanElement>, flashLime = false) => {
    if (prefersReducedMotion()) return;
    const el = e.currentTarget;
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { y: flashLime ? -14 : -8, fill: flashLime ? '#C8E01C' : 'currentColor' },
      {
        y: 0,
        fill: 'currentColor',
        duration: 0.65,
        ease: 'elastic.out(1, 0.4)',
      }
    );
  };

  // Manual kerning per glyph so R-A, A-S, and S-H each have a crisp visible gap
  const glyphs = [
    { char: 'R', dx: '0' },
    { char: 'A', dx: '4' },
    { char: 'S', dx: '2' },
    { char: 'H', dx: '6' },
  ];

  return (
    <section ref={sectionRef} className="relative z-10 overflow-x-clip">
      {/* First Viewport: Tight vertical spacing so wordmark sits close to nav & divider */}
      <div className="pt-20 sm:pt-24 pb-6">
        <div className="w-full max-w-[1780px] mx-auto px-[var(--gutter)]">
          {/* Top Meta Bar */}
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono-label uppercase">
            <span style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}>
              {isDevMode ? 'const studio = "RASH"; // v2.6' : studioData.brand.domain}
            </span>
            <span style={{ color: 'var(--fg-muted)' }}>{studioData.brand.location}</span>
          </div>

          {/* Full-Width Edge-to-Edge Wordmark — tight to top row and divider */}
          <div ref={wordmarkRef} className="mt-3 sm:mt-5">
            <h1 className="sr-only">{studioData.brand.name}</h1>
            <svg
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
                fontWeight="800"
                fontSize="260"
                letterSpacing="-4"
              >
                {glyphs.map((g) => (
                  <tspan
                    key={g.char}
                    dx={g.dx}
                    onMouseEnter={(e) => kickGlyph(e, true)}
                    onClick={(e) => kickGlyph(e, true)}
                    style={{ cursor: 'pointer' }}
                  >
                    {g.char}
                  </tspan>
                ))}
              </text>
            </svg>
          </div>

          {/* Horizontal Divider + Info Row aligned strictly with wordmark edges */}
          <div
            ref={metaRowRef}
            className="mt-4 sm:mt-6 pt-4 sm:pt-5 border-t flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6 tracking-normal"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
              <p className="text-base sm:text-lg font-semibold">
                {studioData.brand.descriptor}
              </p>
              <span className="hidden sm:inline text-sm" style={{ color: 'var(--fg-subtle)' }}>
                /
              </span>
              <p className="text-sm sm:text-base" style={{ color: 'var(--fg-muted)' }}>
                {studioData.brand.tagline}
              </p>
            </div>

            <span className="text-xs sm:text-sm font-medium" style={{ color: 'var(--fg-muted)' }}>
              {studioData.brand.availability}
            </span>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Magnet padding={28} magnetStrength={3.5}>
                <button
                  type="button"
                  onClick={() => navigateWithWipe('/work')}
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform active:scale-95"
                  style={{
                    backgroundColor: 'var(--color-lime)',
                    color: 'var(--color-ink)',
                  }}
                >
                  Explore Work
                  <ArrowUpRight size={16} />
                </button>
              </Magnet>
              <button
                type="button"
                onClick={() => navigateWithWipe('/contact')}
                data-cursor="pointer"
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--border)]"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                {studioData.brand.email}
              </button>
            </div>
          </div>
        </div>

        <div
          className="w-full max-w-[1780px] mx-auto px-[var(--gutter)] pt-4 flex items-center justify-between text-[11px] font-mono-label uppercase"
          style={{ color: 'var(--fg-subtle)' }}
        >
          <span>Scroll to explore</span>
          <span>↓</span>
        </div>
      </div>

      {/* Below First Viewport: Centered Real Blushbook Device Pair Rising on Scroll */}
      {hasMockupAssets && (
        <div
          ref={mockupsStageRef}
          className="container-rash pt-2 pb-10 sm:pb-14 flex flex-col items-center"
        >
          <div className="relative flex flex-col sm:flex-row items-center justify-center w-full max-w-[780px] mx-auto">
            {/* Browser Window (Desktop Screenshot) */}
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
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: 'var(--color-lime)' }}
                  />
                </div>
                <span className="font-mono-label text-[10px]" style={{ color: 'var(--fg-muted)' }}>
                  getblushbook.com
                </span>
                <span className="w-8" />
              </div>

              <img
                src="/work/blushbook/desktop.jpg"
                alt="Blushbook desktop storefront"
                loading="lazy"
                onError={() => setHasMockupAssets(false)}
                className="w-full h-auto block object-cover"
              />
            </div>

            {/* Phone Mockup (Mobile Screenshot) — overlaps browser's bottom-right corner (~25%) */}
            <div
              ref={phoneMockRef}
              className="relative z-10 w-[165px] sm:w-[210px] shrink-0 rounded-[24px] border overflow-hidden shadow-2xl -mt-10 sm:mt-20 sm:-ml-16"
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
                className="w-full h-auto block object-cover"
              />
            </div>
          </div>

          {/* Caption with case study link */}
          <p className="mt-5 text-xs sm:text-sm text-center" style={{ color: 'var(--fg-muted)' }}>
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
