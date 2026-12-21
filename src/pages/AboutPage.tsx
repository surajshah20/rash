import React, { useEffect, useRef } from 'react';
import { SAGAR_LINKEDIN_URL, studioData } from '../data/studioData';
import { useTheme } from '../context/ThemeContext';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';
import { TeamSection } from '../sections/TeamSection';
import { CtaSection } from '../sections/CtaSection';

export const AboutPage: React.FC = () => {
  const { isDevMode } = useTheme();
  const brandSectionRef = useRef<HTMLElement>(null);
  const { ownBrand } = studioData.about;

  useEffect(() => {
    const el = brandSectionRef.current;
    if (!el) return;

    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const items = el.querySelectorAll<HTMLElement>('[data-brand-reveal]');
      items.forEach((item) => {
        if (reduced) {
          gsap.fromTo(
            item,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.45,
              ease: 'power1.out',
              scrollTrigger: { trigger: item, start: 'top 88%', once: true },
            }
          );
        } else {
          gsap.fromTo(
            item,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: { trigger: item, start: 'top 88%', once: true },
            }
          );
        }
      });
    }, brandSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="pt-[72px]">
      <TeamSection aboveFold showAboutButton={false} />

      <div className="container-rash pt-16 sm:pt-24">
        <span
          className="text-xs uppercase tracking-wider block mb-3"
          style={{ color: 'var(--fg-muted)' }}
        >
          About RASH
        </span>
        <SplitText
          text={studioData.about.headline}
          as="h1"
          className="font-display text-5xl sm:text-7xl font-bold tracking-tight max-w-4xl"
          triggerOnScroll={false}
        />
        <p className="mt-6 text-lg sm:text-2xl max-w-3xl leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
          {studioData.about.intro}
        </p>

        {/* Direct team contacts */}
        <div
          className="mt-10 pt-8 border-t grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-base" style={{ color: 'var(--fg)' }}>
              Sagar Shah
            </span>
            <div className="flex flex-wrap items-center gap-2" style={{ color: 'var(--fg-muted)' }}>
              <a
                href="mailto:sagar@rashstudio.in"
                data-cursor="pointer"
                className="hover:underline underline-offset-4"
                style={{ color: 'var(--fg)' }}
              >
                sagar@rashstudio.in
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={SAGAR_LINKEDIN_URL}
                target="_blank"
                rel="noopener"
                data-cursor="pointer"
                className="hover:underline underline-offset-4"
                style={{ color: 'var(--fg)' }}
              >
                LinkedIn ↗
              </a>
            </div>
            <a
              href={SAGAR_LINKEDIN_URL}
              target="_blank"
              rel="noopener"
              className="text-xs hover:underline underline-offset-4 w-fit"
              style={{ color: 'var(--fg-muted)' }}
            >
              Shares design work with 10k+ people on LinkedIn.
            </a>
          </div>

          <div className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-base" style={{ color: 'var(--fg)' }}>
              Suraj Shah
            </span>
            <a
              href="mailto:suraj@rashstudio.in"
              data-cursor="pointer"
              className="hover:underline underline-offset-4 w-fit"
              style={{ color: 'var(--fg)' }}
            >
              suraj@rashstudio.in
            </a>
          </div>
        </div>

        {/* Values */}
        <section className="py-16 sm:py-24">
          <h2 className="font-mono-label text-xs uppercase mb-8" style={{ color: 'var(--fg-muted)' }}>
            What we believe
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studioData.about.values.map((val) => (
              <div
                key={val.number}
                className="rounded-[24px] border p-7"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
              >
                <span
                  className="font-mono-label text-xs px-2.5 py-1 rounded-full inline-block mb-6"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-fg)',
                  }}
                >
                  {val.number}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight mb-2">{val.title}</h3>
                <p className="text-base leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {val.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Own Brand */}
        <section
          ref={brandSectionRef}
          className="py-16 sm:py-24 border-t"
          style={{ borderColor: 'var(--border)' }}
        >
          <div data-brand-reveal className="mb-10 sm:mb-12">
            <span
              className="font-mono-label text-xs uppercase tracking-wider block mb-3"
              style={{ color: 'var(--fg-muted)' }}
            >
              {ownBrand.eyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight">
              {ownBrand.heading}
            </h2>
          </div>

          {/* Large wordmark on an ink block */}
          <div
            data-brand-reveal
            className="w-full rounded-[24px] p-8 sm:p-14 lg:p-20 mb-6 border"
            style={{
              backgroundColor: '#0B0B0A',
              borderColor: isDevMode ? 'rgba(244, 243, 238, 0.2)' : 'var(--border)',
            }}
          >
            <img
              src={ownBrand.wordmarkSrc}
              alt={ownBrand.wordmarkAlt}
              width={2542}
              height={768}
              loading="lazy"
              className="w-full h-auto block"
            />
          </div>

          {/* Three-card row: On paper, On deep green, Mark */}
          <div
            data-brand-reveal
            className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12"
          >
            {ownBrand.lockups.map((item) => (
              <div
                key={item.label}
                className="rounded-[20px] border p-6 sm:p-8 flex flex-col justify-between min-h-[180px]"
                style={{
                  backgroundColor: item.bg,
                  color: item.fg,
                  borderColor: isDevMode ? 'rgba(244, 243, 238, 0.2)' : 'rgba(11, 11, 10, 0.16)',
                }}
              >
                <span className="font-mono-label text-xs uppercase tracking-wider opacity-80">
                  {item.label}
                </span>
                <div className="my-auto py-4 flex items-center justify-center">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className={item.isMark ? 'h-20 w-auto block' : 'w-[82%] h-auto block'}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Three beats: 01 Research, 02 Idea, 03 Build */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 sm:mb-12">
            {ownBrand.beats.map((beat) => (
              <div
                key={beat.number}
                data-brand-reveal
                className="rounded-[24px] border p-7 flex flex-col justify-between"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
              >
                <div>
                  <span
                    className="font-mono-label text-xs font-medium tracking-wider block mb-4"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {beat.number}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                    {beat.title}
                  </h3>
                </div>
                <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {beat.body}
                </p>
              </div>
            ))}
          </div>

          {/* Palette: 4 swatches with hex and role */}
          <div data-brand-reveal className="mb-10 sm:mb-12">
            <h3
              className="font-mono-label text-xs uppercase tracking-wider mb-5"
              style={{ color: 'var(--fg-muted)' }}
            >
              Palette
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {ownBrand.palette.map((swatch) => (
                <div key={swatch.hex} className="flex flex-col">
                  <div
                    className="h-24 sm:h-28 w-full rounded-[16px] border"
                    style={{
                      backgroundColor: swatch.hex,
                      borderColor: 'var(--border-strong)',
                    }}
                  />
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg font-bold">{swatch.name}</span>
                    <span className="font-mono-label text-xs" style={{ color: 'var(--fg-muted)' }}>
                      {swatch.hex}
                    </span>
                  </div>
                  <span className="text-sm mt-0.5" style={{ color: 'var(--fg-muted)' }}>
                    {swatch.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Typography: 3 fonts shown in their own face */}
          <div data-brand-reveal>
            <h3
              className="font-mono-label text-xs uppercase tracking-wider mb-5"
              style={{ color: 'var(--fg-muted)' }}
            >
              Typography
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ownBrand.fonts.map((font) => (
                <div
                  key={font.name}
                  className="rounded-[24px] border p-7 flex flex-col justify-between gap-6"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div>
                    <span
                      className="font-mono-label text-xs uppercase tracking-wider block mb-3"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {font.role}
                    </span>
                    <p className={`text-2xl sm:text-3xl tracking-tight leading-snug ${font.className}`}>
                      {font.sample}
                    </p>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-base font-semibold">{font.name}</span>
                    <span className="font-mono-label text-xs" style={{ color: 'var(--fg-muted)' }}>
                      {font.meta}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <CtaSection />
    </div>
  );
};
