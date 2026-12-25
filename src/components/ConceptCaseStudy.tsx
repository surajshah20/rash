import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ConceptCaseStudyData, ConceptSection } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { CaseStudyHero } from './CaseStudyHero';
import { NextProjectBlock } from './NextProjectBlock';

interface CompareSliderProps {
  section: ConceptSection;
}

const CompareSlider: React.FC<CompareSliderProps> = ({ section }) => {
  const [value, setValue] = useState(50);
  const [isFocused, setIsFocused] = useState(false);
  const before = section.images[0];
  const after = section.images[1];
  if (!before || !after) return null;

  return (
    <figure>
      <div
        className="relative w-full overflow-hidden select-none"
        style={{ aspectRatio: `${before.width} / ${before.height}` }}
      >
        {/* Base image: daylight */}
        <img
          src={before.src}
          srcSet={before.srcset}
          sizes="(min-width: 1440px) 1360px, 94vw"
          alt={before.alt}
          width={before.width}
          height={before.height}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover block"
        />

        {/* Overlay image: lamplight, clipped by slider percentage */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 0 0 ${value}%)` }}
          aria-hidden="true"
        >
          <img
            src={after.src}
            srcSet={after.srcset}
            sizes="(min-width: 1440px) 1360px, 94vw"
            alt={after.alt}
            width={after.width}
            height={after.height}
            loading="lazy"
            draggable={false}
            className="w-full h-full object-cover block"
          />
        </div>

        {/* Visual divider line + handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/90"
          style={{ left: `${value}%`, transform: 'translateX(-0.5px)' }}
        >
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white text-[#111111] flex items-center justify-center border border-black/15"
            style={{
              outline: isFocused ? '2px solid #111111' : 'none',
              outlineOffset: '3px',
            }}
          >
            <span className="flex items-center gap-0.5 text-[11px] font-bold leading-none">
              <ArrowLeft size={12} strokeWidth={2.2} />
              <ArrowRight size={12} strokeWidth={2.2} />
            </span>
          </div>
        </div>

        {/* Native accessible range input positioned absolutely over the image */}
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-label={section.compareHint ?? 'Drag to compare daylight and lamplight views'}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize m-0"
          style={{ touchAction: 'pan-y' }}
        />
      </div>

      {section.compareHint && (
        <figcaption
          className="mt-3 font-mono-label text-[12px] uppercase tracking-[0.08em]"
          style={{ color: 'var(--fg-muted)' }}
        >
          {section.compareHint}
        </figcaption>
      )}
    </figure>
  );
};

interface ConceptCaseStudyProps {
  data: ConceptCaseStudyData;
}

export const ConceptCaseStudy: React.FC<ConceptCaseStudyProps> = ({ data }) => {
  const pageRef = useRef<HTMLElement>(null);
  const phonesScrollRef = useRef<HTMLDivElement>(null);
  const phonesTrackRef = useRef<HTMLDivElement>(null);
  const [phonesProgress, setPhonesProgress] = useState(0);
  const [phonesOverflow, setPhonesOverflow] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = data.seo.title;
    return () => {
      document.title = prevTitle;
    };
  }, [data.seo.title]);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const reveals = page.querySelectorAll<HTMLElement>('[data-concept-reveal]');
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [data.slug]);

  useEffect(() => {
    const scroller = phonesScrollRef.current;
    const track = phonesTrackRef.current;
    if (!scroller || !track) return;

    const checkOverflow = () => {
      const gutterPx =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gutter')) || 24;
      const available = scroller.clientWidth - gutterPx * 2;
      const isOverflowing = track.scrollWidth > available + 1;
      setPhonesOverflow(isOverflowing);
      if (!isOverflowing) {
        setPhonesProgress(0);
      }
    };

    checkOverflow();
    const ro = new ResizeObserver(checkOverflow);
    ro.observe(scroller);
    ro.observe(track);
    window.addEventListener('resize', checkOverflow);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, [data.slug, data.phones.images.length]);

  const handlePhonesScroll = () => {
    const el = phonesScrollRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    setPhonesProgress(Math.min(1, Math.max(0, el.scrollLeft / max)));
  };

  const scrollPhonesBy = (dir: -1 | 1) => {
    const el = phonesScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 302, behavior: 'smooth' });
  };

  return (
    <article
      ref={pageRef}
      className="pb-20"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}
    >
      {/* 1. Full-bleed sticky collapse hero + calm intro block */}
      <CaseStudyHero
        title={data.title}
        titleColor={data.hero.titleColor}
        desktopBgColor={data.hero.backgroundFallback}
        imageSrc={data.hero.desktop.src}
        imageSrcSet={data.hero.desktop.srcset}
        imageType="image/webp"
        mobileImageSrc={data.hero.mobile.src}
        mobileImageType="image/webp"
        mobileImageMedia={data.hero.mobile.media}
        imageAlt={data.hero.desktop.alt}
        imageWidth={data.hero.desktop.width}
        imageHeight={data.hero.desktop.height}
        objectPosition="center center"
        viewTransitionName={`${data.slug}-cover`}
        bottomGradient={false}
        eyebrow={data.tagline}
        paragraphs={[data.intro, data.description]}
        meta={data.facts}
        action={{
          label: 'Open the live site',
          href: data.liveUrl,
          variant: 'outline',
          icon: 'arrow',
        }}
      />

      {/* 2. Content sections (full / pair / stack / compare) */}
      {data.sections.map((section) => (
        <section
          key={section.label}
          data-concept-reveal
          className="container-rash py-16 lg:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 lg:mb-12">
            <div className="lg:col-span-4">
              <span
                className="font-mono-label text-[12px] uppercase tracking-[0.08em] block"
                style={{ color: 'var(--fg-muted)' }}
              >
                {section.label}
              </span>
            </div>
            <div className="lg:col-span-8">
              <h2
                className="font-display font-bold tracking-tight leading-[1.12] mb-5"
                style={{ fontSize: 'clamp(28px, 3.2vw, 48px)' }}
              >
                {section.title}
              </h2>
              <div className="flex flex-col gap-4 max-w-[60ch]">
                {section.body.map((para, i) => (
                  <p
                    key={i}
                    className="text-base sm:text-lg leading-relaxed"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {section.layout === 'full' && section.images[0] && (
            <figure>
              <div
                className="w-full"
                style={
                  section.imageBackground
                    ? { backgroundColor: section.imageBackground }
                    : undefined
                }
              >
                <img
                  src={section.images[0].src}
                  srcSet={section.images[0].srcset}
                  sizes={
                    section.images[0].srcset
                      ? '(min-width: 1440px) 1360px, 94vw'
                      : undefined
                  }
                  alt={section.images[0].alt}
                  width={section.images[0].width}
                  height={section.images[0].height}
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </div>
              {section.images[0].caption && (
                <figcaption
                  className="mt-3 text-sm sm:text-base"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {section.images[0].caption}
                </figcaption>
              )}
            </figure>
          )}

          {section.layout === 'pair' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {section.images.map((img) => (
                <figure key={img.src}>
                  <img
                    src={img.src}
                    srcSet={img.srcset}
                    sizes={
                      img.srcset
                        ? '(min-width: 768px) 47vw, 94vw'
                        : undefined
                    }
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                  {img.caption && (
                    <figcaption
                      className="mt-3 text-sm"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          {section.layout === 'stack' && (
            <div className="flex flex-col gap-6 sm:gap-8">
              {section.images.map((img) => (
                <figure key={img.src}>
                  <img
                    src={img.src}
                    srcSet={img.srcset}
                    sizes={
                      img.srcset
                        ? '(min-width: 1440px) 1360px, 94vw'
                        : undefined
                    }
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                  {img.caption && (
                    <figcaption
                      className="mt-3 text-sm sm:text-base"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          {section.layout === 'compare' && <CompareSlider section={section} />}
        </section>
      ))}

      {/* 3. Phone screens (44px CSS phone frames, horizontal snap scroller) */}
      <section
        data-concept-reveal
        className="py-16 lg:py-24 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="container-rash mb-8 sm:mb-10 flex items-end justify-between gap-6">
          <div>
            <span
              className="font-mono-label text-[12px] uppercase tracking-[0.08em] block mb-3"
              style={{ color: 'var(--fg-muted)' }}
            >
              Mobile
            </span>
            <h2
              className="font-display font-bold tracking-tight leading-[1.12]"
              style={{ fontSize: 'clamp(28px, 3.2vw, 48px)' }}
            >
              {data.phones.title}
            </h2>
          </div>

          {phonesOverflow && (
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollPhonesBy(-1)}
                aria-label="Scroll phone screens left"
                className="h-10 w-10 rounded-full border flex items-center justify-center transition-colors hover:bg-[var(--border)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ borderColor: 'var(--border)', color: 'var(--fg)' }}
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollPhonesBy(1)}
                aria-label="Scroll phone screens right"
                className="h-10 w-10 rounded-full border flex items-center justify-center transition-colors hover:bg-[var(--border)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ borderColor: 'var(--border)', color: 'var(--fg)' }}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>

        <div
          ref={phonesScrollRef}
          onScroll={handlePhonesScroll}
          className="overflow-x-auto pb-2 snap-x snap-mandatory hide-scrollbar"
          style={
            phonesOverflow
              ? {
                  paddingInline:
                    'max(var(--gutter), calc((100vw - var(--max-width)) / 2 + var(--gutter)))',
                  scrollPaddingInline:
                    'max(var(--gutter), calc((100vw - var(--max-width)) / 2 + var(--gutter)))',
                }
              : {
                  paddingInline: 'var(--gutter)',
                }
          }
        >
          <div
            ref={phonesTrackRef}
            className={`flex gap-4 md:gap-8 w-max max-w-none ${phonesOverflow ? '' : 'mx-auto'}`}
          >
            {data.phones.images.map((phone) => (
              <figure key={phone.src} className="w-[240px] sm:w-[270px] shrink-0 snap-start">
                <div
                  className="rounded-[44px] p-2 border bg-[#0B0B0A] overflow-hidden"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="rounded-[36px] overflow-hidden bg-[#0B0B0A]">
                    <img
                      src={phone.src}
                      alt={phone.alt}
                      width={phone.width}
                      height={phone.height}
                      loading="lazy"
                      className="block w-full h-auto"
                    />
                  </div>
                </div>
                <figcaption
                  className="mt-3 text-center font-mono-label text-[12px] uppercase tracking-[0.08em]"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {phone.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Custom thin 2px progress line (shown only when row overflows) */}
        {phonesOverflow && (
          <div className="container-rash mt-8">
            <div
              className="relative w-full h-[2px] rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--border)' }}
              aria-hidden="true"
            >
              <div
                className="absolute top-0 left-0 h-full transition-transform duration-150 ease-out"
                style={{
                  width: '32%',
                  backgroundColor: 'var(--fg)',
                  transform: `translateX(${(phonesProgress * 68) / 0.32}%)`,
                }}
              />
            </div>
          </div>
        )}
      </section>

      {/* 4. Colour palette */}
      <section
        data-concept-reveal
        className="container-rash py-16 lg:py-24 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <span
          className="font-mono-label text-[12px] uppercase tracking-[0.08em] block mb-3"
          style={{ color: 'var(--fg-muted)' }}
        >
          Palette
        </span>
        <h2
          className="font-display font-bold tracking-tight leading-[1.12] mb-10"
          style={{ fontSize: 'clamp(28px, 3.2vw, 48px)' }}
        >
          Colours
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {data.palette.map(([name, hex]) => (
            <div
              key={hex}
              className="rounded-[16px] overflow-hidden border"
              style={{ borderColor: 'var(--border)' }}
            >
              <div
                className="h-24 w-full"
                style={{ backgroundColor: hex }}
                aria-hidden="true"
              />
              <div className="p-3" style={{ backgroundColor: 'var(--bg-card)' }}>
                <p className="text-sm font-semibold leading-tight">{name}</p>
                <p
                  className="font-mono-label text-xs mt-1 uppercase"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {hex}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Disclaimer, optional credits & Next project */}
      <div className="container-rash pt-12 sm:pt-16">
        <div
          className="font-mono-label text-[12px] uppercase tracking-[0.08em] leading-relaxed mb-10 sm:mb-12"
          style={{ color: 'var(--fg-muted)' }}
        >
          <p>{data.disclaimer}</p>
          {data.credits && data.credits.length > 0 && (
            <ul className="mt-4 flex flex-col gap-1.5 list-none p-0 m-0">
              {data.credits.map((credit) => (
                <li key={credit.source} className="break-words">
                  <a
                    href={credit.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ color: 'var(--fg)' }}
                  >
                    {credit.work}
                  </a>
                  {' — '}
                  <span>{credit.by}</span>
                  {' ('}
                  <a
                    href={credit.licenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ color: 'var(--fg)' }}
                  >
                    {credit.licence}
                  </a>
                  {')'}
                </li>
              ))}
            </ul>
          )}
        </div>

        <NextProjectBlock currentSlug={data.slug} />
      </div>
    </article>
  );
};
