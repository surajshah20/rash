import React, { useEffect, useRef, useState } from 'react';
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
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const browserMockRef = useRef<HTMLDivElement>(null);
  const phoneMockRef = useRef<HTMLDivElement>(null);
  const [wordmarkFontSize, setWordmarkFontSize] = useState<number>(64);

  // Fit-text: measure container width and scale RASH wordmark edge-to-edge
  useEffect(() => {
    const wrap = wordmarkWrapRef.current;
    const textEl = wordmarkRef.current;
    if (!wrap || !textEl) return;

    const fit = () => {
      const cs = getComputedStyle(wrap);
      const wrapInner = wrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const viewportInner = window.innerWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const available = Math.min(wrapInner, viewportInner);
      if (available <= 0) return;
      // Measure inline text width at 100px reference size, then scale proportionally edge-to-edge
      textEl.style.fontSize = '100px';
      const measured = textEl.getBoundingClientRect().width;
      if (measured > 0) {
        const target = Math.floor((available / measured) * 100 * 0.99);
        const maxByHeight = Math.floor(window.innerHeight * 0.36);
        setWordmarkFontSize(Math.max(48, Math.min(target, maxByHeight)));
      }
      textEl.style.fontSize = '';
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    window.addEventListener('resize', fit);
    if (document.fonts?.ready) {
      document.fonts.ready.then(fit);
    }

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (prefersReducedMotion()) {
      gsap.set([wordmarkRef.current, metaRef.current, browserMockRef.current, phoneMockRef.current], {
        opacity: 1,
        y: 0,
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
      );
      gsap.fromTo(
        metaRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.55, delay: 0.1, ease: 'power3.out' }
      );
      gsap.fromTo(
        [browserMockRef.current, phoneMockRef.current],
        { opacity: 0, y: 28, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          delay: 0.15,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // Cursor depth parallax on floating device mockups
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

      browserX(nx * -20);
      browserY(ny * -14);
      phoneX(nx * 28);
      phoneY(ny * 18);
    };

    section.addEventListener('mousemove', onMove, { passive: true });
    return () => section.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 min-h-[min(100svh,920px)] pt-20 sm:pt-24 pb-8 sm:pb-12 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Dev Label */}
      <div className="container-rash flex items-center justify-between text-[11px] sm:text-xs font-mono-label uppercase">
        <span style={{ color: 'var(--fg-muted)' }}>
          {isDevMode ? 'const studio = "RASH"; // v2.6' : studioData.brand.availability}
        </span>
        <span style={{ color: 'var(--fg-muted)' }}>{studioData.brand.location}</span>
      </div>

      {/* Edge-to-Edge Fit-Text Wordmark */}
      <div ref={wordmarkWrapRef} className="container-rash my-2 sm:my-4 overflow-hidden text-center">
        <h1
          ref={wordmarkRef}
          className="wordmark-hero inline-block whitespace-nowrap leading-[0.82] tracking-[-0.06em]"
          style={{
            color: 'var(--fg)',
            fontSize: `${wordmarkFontSize}px`,
          }}
        >
          {studioData.brand.name}
        </h1>
      </div>

      {/* Bottom Split: Left Descriptor + Tagline + CTAs / Right Floating Device Cluster */}
      <div className="container-rash grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
        <div ref={metaRef} className="lg:col-span-5 min-w-0 flex flex-col items-start gap-3.5 sm:gap-4">
          {isDevMode && (
            <span
              className="font-mono-label text-[11px] px-2.5 py-0.5 rounded-full border"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--color-lime)',
              }}
            >
              // 00 hero_lockup
            </span>
          )}
          <div>
            <p className="text-base sm:text-xl font-semibold tracking-tight">
              {studioData.brand.descriptor}
            </p>
            <p className="text-sm sm:text-base mt-0.5" style={{ color: 'var(--fg-muted)' }}>
              {studioData.brand.tagline}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Magnet padding={28} magnetStrength={3.5}>
              <button
                type="button"
                onClick={() => navigateWithWipe('/work')}
                data-cursor="pointer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-semibold transition-transform active:scale-95"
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
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 sm:px-5 sm:py-3 text-sm font-medium transition-colors hover:bg-[var(--border)]"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              {studioData.brand.email}
            </button>
          </div>
        </div>

        {/* Floating Device Mockup Cluster (Browser Window + Phone with Gradient Art) */}
        <div className="lg:col-span-7 min-w-0 relative flex items-center justify-center lg:justify-end min-h-[210px] sm:min-h-[250px]">
          {/* Browser Window */}
          <div
            ref={browserMockRef}
            className="relative w-full max-w-[440px] rounded-[24px] border overflow-hidden shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-strong)',
            }}
          >
            {/* Browser Chrome */}
            <div
              className="flex items-center justify-between px-4 py-2.5 border-b"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--fg-subtle)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--fg-subtle)]" />
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--color-lime)' }}
                />
              </div>
              <span className="font-mono-label text-[10px]" style={{ color: 'var(--fg-muted)' }}>
                rash.studio / preview
              </span>
              <span className="w-6" />
            </div>

            {/* Gradient Art Canvas */}
            <div
              className="relative h-40 sm:h-48 p-5 flex flex-col justify-between"
              style={{
                background:
                  'radial-gradient(circle at 75% 22%, #C8E01C 0%, rgba(14,59,42,0.92) 48%, #0B0B0A 100%)',
              }}
            >
              <div className="flex items-center justify-between text-[10px] font-mono-label text-[#F4F3EE]/80">
                <span>BRAND + CODE</span>
                <span>01 / 04</span>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F4F3EE]">
                  One team.
                  <br />
                  Zero handoff.
                </p>
              </div>
            </div>
          </div>

          {/* Floating Phone Mockup */}
          <div
            ref={phoneMockRef}
            className="hidden sm:flex flex-col w-[144px] rounded-[24px] border overflow-hidden shadow-2xl -ml-12 mt-10 z-10"
            style={{
              backgroundColor: '#0B0B0A',
              borderColor: 'rgba(244,243,238,0.22)',
            }}
          >
            <div className="flex justify-center py-1.5">
              <span className="h-1 w-8 rounded-full bg-[#F4F3EE]/20" />
            </div>
            <div
              className="h-36 p-3 flex flex-col justify-between"
              style={{
                background:
                  'linear-gradient(155deg, #0E3B2A 0%, #0B0B0A 60%, #C8E01C 140%)',
              }}
            >
              <span className="font-mono-label text-[9px] text-[#C8E01C]">MOBILE_READY</span>
              <p className="text-xs font-bold text-[#F4F3EE] leading-tight">
                Design it.
                <br />
                Build it.
                <br />
                Ship it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
