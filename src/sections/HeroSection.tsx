import React, { useEffect, useRef } from 'react';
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
  const metaRowRef = useRef<HTMLDivElement>(null);
  const mockupsStageRef = useRef<HTMLDivElement>(null);
  const browserMockRef = useRef<HTMLDivElement>(null);
  const phoneMockRef = useRef<HTMLDivElement>(null);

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
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
      );
      gsap.fromTo(
        metaRowRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.55, delay: 0.12, ease: 'power3.out' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // Scroll-linked parallax: mockups start below first viewport, rise to overlap bottom of wordmark
  useEffect(() => {
    const stage = mockupsStageRef.current;
    const section = sectionRef.current;
    if (!stage || !section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { y: 80 },
        {
          y: -150,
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
  }, []);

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

  // Custom GSAP interaction #1: Elastic glyph-kick on hover/click of R-A-S-H letters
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

  return (
    <section ref={sectionRef} className="relative z-10 overflow-x-clip">
      {/* First Viewport: Top Meta + Edge-to-Edge Interactive Wordmark + Single Horizontal Row */}
      <div className="min-h-[100svh] pt-24 sm:pt-28 pb-8 flex flex-col justify-between">
        <div className="container-rash flex items-center justify-between text-[11px] sm:text-xs font-mono-label uppercase">
          <span style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}>
            {isDevMode ? 'const studio = "RASH"; // v2.6' : studioData.brand.domain}
          </span>
          <span style={{ color: 'var(--fg-muted)' }}>{studioData.brand.location}</span>
        </div>

        <div className="my-auto py-4 sm:py-6">
          <div ref={wordmarkRef} className="container-rash">
            <h1 className="sr-only">{studioData.brand.name}</h1>
            <svg
              viewBox="0 0 1000 250"
              className="w-full h-auto block select-none overflow-visible"
              style={{ color: 'var(--fg)' }}
              role="img"
              aria-label="RASH"
            >
              <text
                x="500"
                y="236"
                textAnchor="middle"
                textLength="996"
                lengthAdjust="spacingAndGlyphs"
                fill="currentColor"
                fontFamily="var(--font-display)"
                fontWeight="800"
                fontSize="318"
                letterSpacing="-18"
              >
                {['R', 'A', 'S', 'H'].map((char) => (
                  <tspan
                    key={char}
                    onMouseEnter={(e) => kickGlyph(e, true)}
                    onClick={(e) => kickGlyph(e, true)}
                    style={{ cursor: 'pointer' }}
                  >
                    {char}
                  </tspan>
                ))}
              </text>
            </svg>
          </div>

          <div
            ref={metaRowRef}
            className="container-rash mt-5 sm:mt-7 pt-5 border-t flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
              <p className="text-base sm:text-lg font-semibold tracking-tight">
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
          className="container-rash flex items-center justify-between text-[11px] font-mono-label uppercase"
          style={{ color: 'var(--fg-subtle)' }}
        >
          <span>Scroll to explore</span>
          <span>↓</span>
        </div>
      </div>

      {/* Below First Viewport: Floating Device Mockups Rising on Scroll */}
      <div
        ref={mockupsStageRef}
        className="container-rash pt-6 pb-8 sm:pb-14 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8"
      >
        <div
          ref={browserMockRef}
          className="relative w-full max-w-[540px] rounded-[24px] border overflow-hidden shadow-2xl"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div
            className="flex items-center justify-between px-4 py-3 border-b"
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
              rash.studio / preview
            </span>
            <span className="w-8" />
          </div>

          <div
            className="relative h-56 sm:h-72 p-6 flex flex-col justify-between"
            style={{
              background:
                'radial-gradient(circle at 75% 22%, #C8E01C 0%, rgba(14,59,42,0.92) 48%, #0B0B0A 100%)',
            }}
          >
            <div className="flex items-center justify-between text-[11px] font-mono-label text-[#F4F3EE]/85">
              <span>BRAND + CODE</span>
              <span>01 / 04</span>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F3EE]">
                One team.
                <br />
                Zero handoff.
              </p>
            </div>
          </div>
        </div>

        <div
          ref={phoneMockRef}
          className="flex flex-col w-[180px] sm:w-[196px] shrink-0 rounded-[24px] border overflow-hidden shadow-2xl sm:mt-12"
          style={{
            backgroundColor: '#0B0B0A',
            borderColor: 'rgba(244,243,238,0.22)',
          }}
        >
          <div className="flex justify-center py-2">
            <span className="h-1.5 w-10 rounded-full bg-[#F4F3EE]/20" />
          </div>
          <div
            className="h-52 sm:h-56 p-4 flex flex-col justify-between"
            style={{
              background:
                'linear-gradient(155deg, #0E3B2A 0%, #0B0B0A 60%, #C8E01C 140%)',
            }}
          >
            <span className="font-mono-label text-[10px] text-[#C8E01C]">MOBILE_READY</span>
            <p className="text-sm font-bold text-[#F4F3EE] leading-tight">
              Design it.
              <br />
              Build it.
              <br />
              Ship it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
