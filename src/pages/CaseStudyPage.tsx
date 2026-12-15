import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { formatNpr } from '../lib/format';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { Magnet } from '../components/reactbits/Magnet';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { NextProjectBlock } from '../components/NextProjectBlock';

const BlushbookCaseStudy: React.FC = () => {
  const { navigateWithWipe } = usePageTransition();
  const data = studioData.blushbookCaseStudy;
  const { palette } = data;

  const pageRef = useRef<HTMLElement>(null);
  const builderSectionRef = useRef<HTMLElement>(null);
  const builderTrackRef = useRef<HTMLDivElement>(null);
  const bookLeftRef = useRef<HTMLDivElement>(null);
  const bookRightRef = useRef<HTMLDivElement>(null);
  const brandMosaicRef = useRef<HTMLElement>(null);
  const resultSectionRef = useRef<HTMLElement>(null);

  const [revenueCount, setRevenueCount] = useState<number>(
    prefersReducedMotion() ? data.result.adminRevenueNumber : 0
  );
  const totalBuilderSteps = data.builder.screens.length;
  const [builderStep, setBuilderStep] = useState<number>(1);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // One reveal style: fade + 24px rise, 600ms (or gentle fade only when reduced motion)
      const reveals = page.querySelectorAll<HTMLElement>('[data-reveal]');
      reveals.forEach((el) => {
        if (reduced) {
          gsap.fromTo(
            el,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.45,
              ease: 'power1.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          );
        } else {
          gsap.fromTo(
            el,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      });

      // Section 3: Count-up animation on scroll
      if (resultSectionRef.current) {
        if (reduced) {
          setRevenueCount(data.result.adminRevenueNumber);
        } else {
          const counter = { val: 0 };
          gsap.to(counter, {
            val: data.result.adminRevenueNumber,
            duration: 1.1,
            ease: 'power2.out',
            onUpdate: () => setRevenueCount(Math.round(counter.val)),
            scrollTrigger: {
              trigger: resultSectionRef.current,
              start: 'top 78%',
              once: true,
            },
          });
        }
      }

      // Section 6: Brand mosaic clip-path wipe from bottom (staggered 80ms) + logo scale 0.92 -> 1
      if (brandMosaicRef.current) {
        const blocks = brandMosaicRef.current.querySelectorAll<HTMLElement>('[data-mosaic-block]');
        const logos = brandMosaicRef.current.querySelectorAll<HTMLElement>('[data-mosaic-logo]');

        if (reduced) {
          gsap.fromTo(
            blocks,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.4,
              stagger: 0.06,
              ease: 'power1.out',
              scrollTrigger: {
                trigger: brandMosaicRef.current,
                start: 'top 82%',
                once: true,
              },
            }
          );
        } else {
          gsap.fromTo(
            blocks,
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)',
              duration: 0.65,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: brandMosaicRef.current,
                start: 'top 80%',
                once: true,
              },
            }
          );
          gsap.fromTo(
            logos,
            { scale: 0.92 },
            {
              scale: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: brandMosaicRef.current,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }
      }

      if (reduced) return;

      // Section 4: Pinned horizontal scroll for Builder screens on desktop
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const track = builderTrackRef.current;
        const container = builderSectionRef.current;
        if (!track || !container) return;

        const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: getScrollAmount,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: () => `+=${Math.max(400, Math.abs(getScrollAmount()))}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const step = Math.min(
                totalBuilderSteps,
                Math.max(1, Math.round(self.progress * (totalBuilderSteps - 1)) + 1)
              );
              setBuilderStep(step);
            },
          },
        });

        return () => tween.kill();
      });

      // Section 5: Staggered books scroll-linked parallax
      if (bookLeftRef.current && bookRightRef.current) {
        gsap.fromTo(
          bookLeftRef.current,
          { y: 28 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: bookLeftRef.current,
              start: 'top 90%',
              end: 'bottom 15%',
              scrub: 0.6,
            },
          }
        );
        gsap.fromTo(
          bookRightRef.current,
          { y: 64 },
          {
            y: -48,
            ease: 'none',
            scrollTrigger: {
              trigger: bookLeftRef.current,
              start: 'top 90%',
              end: 'bottom 15%',
              scrub: 0.6,
            },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, [data.result.adminRevenueNumber, totalBuilderSteps]);

  return (
    <article ref={pageRef} style={{ backgroundColor: palette.cream, color: palette.ink }}>
      {/* 1. HERO: Split layout on cream */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="container-rash">
          <button
            type="button"
            onClick={() => navigateWithWipe('/work')}
            data-cursor="pointer"
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-wider mb-10 transition-opacity hover:opacity-70"
            style={{ borderColor: 'rgba(50, 45, 42, 0.25)', color: palette.ink }}
          >
            <ArrowLeft size={14} />
            Back to Work
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="flex flex-wrap gap-2 mb-5">
                {data.hero.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-3.5 py-1 text-[13px] font-medium"
                    style={{
                      backgroundColor: palette.cream,
                      borderColor: 'rgba(50, 45, 42, 0.28)',
                      color: palette.ink,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-6xl sm:text-8xl lg:text-[7.5rem] font-bold tracking-tight leading-[0.94]">
                {data.hero.title}
              </h1>

              <p
                className="mt-6 text-lg sm:text-2xl leading-relaxed max-w-2xl"
                style={{ color: 'rgba(50, 45, 42, 0.78)' }}
              >
                {data.hero.sub}
              </p>

              <a
                href={data.hero.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="pointer"
                className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: palette.blushPink, color: '#FFFFFF' }}
              >
                Visit getblushbook.com
                <ExternalLink size={15} />
              </a>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                className="w-full max-w-[520px] aspect-[2880/1370] rounded-[24px] overflow-hidden shadow-xl border"
                style={{ borderColor: 'rgba(50, 45, 42, 0.12)' }}
              >
                <picture className="block w-full h-full">
                  <source
                    srcSet="/work/blushbook/cover-1280.webp 1280w, /work/blushbook/cover-1920.webp 1920w, /work/blushbook/cover-2880.webp 2880w"
                    sizes="(min-width: 1024px) 520px, 94vw"
                    type="image/webp"
                  />
                  <img
                    src="/work/blushbook/blush-cover-draft.png"
                    alt={data.hero.imageAlt}
                    width={2880}
                    height={1370}
                    style={{ viewTransitionName: 'blushbook-cover', objectPosition: '50% 50%' }}
                    className="w-full h-full block object-cover"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUTCOME FIRST: Full-width on blush pink (0px layout shift) */}
      <section
        ref={resultSectionRef}
        className="py-20 sm:py-28"
        style={{ backgroundColor: palette.blushPink, color: '#FFFFFF' }}
      >
        <div className="container-rash">
          <div>
            <span className="text-[13px] font-semibold uppercase tracking-wider block mb-6 text-[#322D2A]">
              Outcome
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-end min-h-[120px] sm:min-h-[160px]">
              <div>
                <h2
                  className="font-display font-bold tracking-tight leading-none whitespace-nowrap tabular-nums relative inline-block"
                  style={{ fontSize: 'clamp(2.25rem, 6.4vw, 5.75rem)' }}
                >
                  <span aria-hidden="true" className="invisible select-none block">
                    {formatNpr(data.result.adminRevenueNumber)}
                  </span>
                  <span className="absolute inset-0 block whitespace-nowrap">
                    {formatNpr(revenueCount)}
                  </span>
                </h2>
                <p className="mt-4 text-2xl sm:text-4xl font-display font-medium tracking-tight text-[#322D2A]">
                  {data.result.sub}
                </p>
              </div>
              <div>
                <p
                  className="font-display font-bold tracking-tight leading-none whitespace-nowrap tabular-nums"
                  style={{ fontSize: 'clamp(2.25rem, 6.4vw, 5.75rem)' }}
                >
                  {data.result.secondaryHeadline}
                </p>
                <p className="mt-4 text-2xl sm:text-4xl font-display font-medium tracking-tight text-[#322D2A]">
                  {data.result.secondarySub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTRO & CREDITS */}
      <section
        className="py-16 sm:py-24 border-t"
        style={{ borderColor: 'rgba(50, 45, 42, 0.12)' }}
      >
        <div className="container-rash">
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.15]">
                {data.intro.sentence}
              </p>
            </div>

            <dl
              className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t lg:border-t-0 lg:border-l lg:pl-10"
              style={{ borderColor: 'rgba(50, 45, 42, 0.14)' }}
            >
              <div>
                <dt className="text-xs uppercase tracking-wider mb-1" style={{ color: 'rgba(50, 45, 42, 0.72)' }}>
                  Role
                </dt>
                <dd className="font-semibold text-base">{data.intro.meta.role}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider mb-1" style={{ color: 'rgba(50, 45, 42, 0.72)' }}>
                  Timeline
                </dt>
                <dd className="font-semibold text-base">{data.intro.meta.timeline}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider mb-1" style={{ color: 'rgba(50, 45, 42, 0.72)' }}>
                  Platform
                </dt>
                <dd className="font-semibold text-base">{data.intro.meta.platform}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider mb-1" style={{ color: 'rgba(50, 45, 42, 0.72)' }}>
                  Project
                </dt>
                <dd className="font-semibold text-base">{data.intro.meta.project}</dd>
              </div>
              {(data.intro.meta.designBy || data.intro.meta.devBy) && (
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wider mb-1" style={{ color: 'rgba(50, 45, 42, 0.72)' }}>
                    Credits
                  </dt>
                  <dd className="font-semibold text-base">
                    {[
                      data.intro.meta.designBy ? `Design: ${data.intro.meta.designBy}` : null,
                      data.intro.meta.devBy ? `Development: ${data.intro.meta.devBy}` : null,
                    ]
                      .filter(Boolean)
                      .join(', ')}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      {/* 4. BUILDER: Pinned 100svh horizontal scroll on desktop, vertical stack on mobile */}
      <div>
        <section
          ref={builderSectionRef}
          className="py-16 md:pt-20 md:pb-8 md:h-[100svh] md:flex md:flex-col md:justify-between overflow-hidden"
        style={{ backgroundColor: palette.cream, color: palette.ink }}
      >
        <div className="container-rash mb-8 md:mb-0 shrink-0">
          <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                {data.builder.heading}
              </h2>
              <p className="mt-2 text-base sm:text-lg max-w-xl" style={{ color: 'rgba(50, 45, 42, 0.78)' }}>
                {data.builder.intro}
              </p>
            </div>
            <div
              className="hidden md:block font-display text-lg font-semibold tabular-nums tracking-tight"
              style={{ color: palette.ink }}
              aria-live="polite"
            >
              {String(builderStep).padStart(2, '0')} / {String(totalBuilderSteps).padStart(2, '0')}
            </div>
          </div>
        </div>

        <div
          ref={builderTrackRef}
          className="flex flex-col md:flex-row gap-8 md:w-max items-start"
          style={{
            paddingInline: 'max(var(--gutter), calc((100vw - var(--max-width)) / 2 + var(--gutter)))',
          }}
        >
          {data.builder.screens.map((screen, idx) => (
            <figure key={screen.image} className="shrink-0 flex flex-col gap-3.5 w-full md:w-auto">
              <div
                className="aspect-[16/10] w-full md:h-[calc(100svh-290px)] md:max-h-[520px] md:min-h-[280px] rounded-[24px] border shadow-lg overflow-hidden"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: 'rgba(50, 45, 42, 0.14)',
                }}
              >
                <img
                  src={screen.image}
                  alt={screen.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top block"
                />
              </div>

              <figcaption className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3 text-left">
                <span
                  className="text-[13px] font-semibold uppercase tracking-wider shrink-0"
                  style={{ color: 'rgba(50, 45, 42, 0.76)' }}
                >
                  Step {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-base sm:text-lg font-medium leading-snug" style={{ color: palette.ink }}>
                  {screen.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
        </section>
      </div>

      {/* 5. REAL BOOKS: Staggered pair with scroll-linked motion */}
      <section
        className="py-20 sm:py-28 border-t"
        style={{ borderColor: 'rgba(50, 45, 42, 0.12)' }}
      >
        <div className="container-rash">
          <div data-reveal className="mb-12 max-w-2xl">
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight">
              {data.realBooks.heading}
            </h2>
            <p className="mt-3 text-lg sm:text-xl" style={{ color: 'rgba(50, 45, 42, 0.78)' }}>
              {data.realBooks.caption}
            </p>
            <p className="mt-2 text-sm" style={{ color: 'rgba(50, 45, 42, 0.68)' }}>
              {data.realBooks.lastPageNote}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-start">
            <div ref={bookLeftRef} className="md:col-span-6">
              <div
                className="rounded-[16px] overflow-hidden border shadow-xl w-full"
                style={{ borderColor: 'rgba(50, 45, 42, 0.14)' }}
              >
                <img
                  src={data.realBooks.dashainImage}
                  alt={data.realBooks.dashainAlt}
                  loading="lazy"
                  className="w-full h-auto block object-cover"
                />
              </div>
            </div>

            <div ref={bookRightRef} className="md:col-span-6 md:mt-16">
              <div
                className="rounded-[16px] overflow-hidden border shadow-xl w-full"
                style={{ borderColor: 'rgba(50, 45, 42, 0.14)' }}
              >
                <img
                  src={data.realBooks.lastPageImage}
                  alt={data.realBooks.lastPageAlt}
                  loading="lazy"
                  className="w-full h-auto block object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BRAND: Full-width mosaic */}
      <section
        ref={brandMosaicRef}
        className="py-20 sm:py-28 border-t"
        style={{ borderColor: 'rgba(50, 45, 42, 0.12)' }}
      >
        <div className="container-rash mb-8">
          <h2 data-reveal className="font-display text-4xl sm:text-6xl font-bold tracking-tight">
            {data.brand.label}
          </h2>
        </div>

        <div className="w-full px-2 sm:px-3 flex flex-col gap-2">
          {/* Row 1 (~70vh): Left 60% Cream + Wordmark Color, Right 40% Stacked Blush Pink + Ink */}
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-2 md:h-[70vh] md:min-h-[460px]">
            {/* Left 60%: Cream + colour wordmark (~65% width) */}
            <div
              data-mosaic-block
              className="group rounded-[8px] border flex items-center justify-center min-h-[260px] md:min-h-0 p-8 overflow-hidden"
              style={{ backgroundColor: palette.cream, borderColor: 'rgba(50, 45, 42, 0.14)' }}
            >
              <div data-mosaic-logo className="w-[65%] flex items-center justify-center">
                <img
                  src={data.brand.logos.wordmarkColor}
                  alt="Blushbook wordmark and tagline"
                  loading="lazy"
                  className="w-full h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Right 40%: Two stacked blocks */}
            <div className="grid grid-rows-2 gap-2 min-h-[380px] md:min-h-0">
              {/* Top: Blush pink with white wordmark (~70% width) */}
              <div
                data-mosaic-block
                className="group rounded-[8px] flex items-center justify-center p-6 overflow-hidden"
                style={{ backgroundColor: palette.blushPink }}
              >
                <div data-mosaic-logo className="w-[70%] flex items-center justify-center">
                  <img
                    src={data.brand.logos.wordmarkWhite}
                    alt="Blushbook wordmark and tagline in white"
                    loading="lazy"
                    className="w-full h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Bottom: Ink with white b. mark (~40% block height) */}
              <div
                data-mosaic-block
                className="group rounded-[8px] flex items-center justify-center p-6 overflow-hidden"
                style={{ backgroundColor: palette.ink }}
              >
                <div data-mosaic-logo className="h-[40%] flex items-center justify-center">
                  <img
                    src={data.brand.logos.bMarkWhite}
                    alt="Blushbook b mark in white"
                    loading="lazy"
                    className="h-full w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Row 2 (~45vh): Three equal blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:h-[45vh] md:min-h-[300px]">
            {/* 1. Ink with white wordmark */}
            <div
              data-mosaic-block
              className="group rounded-[8px] flex items-center justify-center min-h-[220px] md:min-h-0 p-8 overflow-hidden"
              style={{ backgroundColor: palette.ink }}
            >
              <div data-mosaic-logo className="w-[70%] flex items-center justify-center">
                <img
                  src={data.brand.logos.wordmarkWhite}
                  alt="Blushbook wordmark in white on ink"
                  loading="lazy"
                  className="w-full h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* 2. Cream with colour b. mark (~60% height) */}
            <div
              data-mosaic-block
              className="group rounded-[8px] border flex items-center justify-center min-h-[220px] md:min-h-0 p-8 overflow-hidden"
              style={{ backgroundColor: palette.cream, borderColor: 'rgba(50, 45, 42, 0.14)' }}
            >
              <div data-mosaic-logo className="h-[60%] flex items-center justify-center">
                <img
                  src={data.brand.logos.bMarkColor}
                  alt="Blushbook b mark in colour"
                  loading="lazy"
                  className="h-full w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* 3. Blush pink with ink b. mark (never colour b. on pink) */}
            <div
              data-mosaic-block
              className="group rounded-[8px] flex items-center justify-center min-h-[220px] md:min-h-0 p-8 overflow-hidden"
              style={{ backgroundColor: palette.blushPink }}
            >
              <div data-mosaic-logo className="h-[50%] flex items-center justify-center">
                <img
                  src={data.brand.logos.bMarkInk}
                  alt="Blushbook b mark in ink on blush pink"
                  loading="lazy"
                  className="h-full w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Row 3: Flat full-bleed colour strips (no cards, cream has 1px border) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {data.swatches.map((swatch) => {
              const isCream = swatch.hex.toUpperCase() === palette.cream.toUpperCase();
              const isInk = swatch.hex.toUpperCase() === palette.ink.toUpperCase();
              return (
                <div
                  key={swatch.hex}
                  data-mosaic-block
                  className={`h-28 sm:h-36 p-4 flex flex-col justify-end rounded-[8px] ${
                    isCream ? 'border' : ''
                  }`}
                  style={{
                    backgroundColor: swatch.hex,
                    color: isCream ? palette.ink : isInk ? palette.cream : '#FFFFFF',
                    borderColor: isCream ? 'rgba(50, 45, 42, 0.22)' : undefined,
                  }}
                >
                  <p className="font-display text-sm sm:text-base font-semibold leading-tight">
                    {swatch.name}
                  </p>
                  <p className="font-display text-xs opacity-80 mt-0.5">{swatch.hex}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. PRINT: Postcard front and back side by side on blush pink */}
      <section
        className="py-20 sm:py-28"
        style={{ backgroundColor: palette.blushPink, color: '#FFFFFF' }}
      >
        <div className="container-rash">
          <div data-reveal className="mb-12 max-w-xl">
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight">
              {data.print.heading}
            </h2>
            <p className="mt-2 text-base sm:text-lg opacity-95">{data.print.caption}</p>
          </div>

          <div data-reveal className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="flex justify-center">
              <img
                src={data.print.frontImage}
                alt={data.print.frontAlt}
                loading="lazy"
                className="w-full max-w-[440px] rounded-2xl shadow-2xl -rotate-2"
              />
            </div>
            <div className="flex justify-center">
              <img
                src={data.print.backImage}
                alt={data.print.backAlt}
                loading="lazy"
                className="w-full max-w-[440px] rounded-2xl shadow-2xl rotate-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. BEHIND THE SCENES: Admin dashboard in a browser frame */}
      <section className="py-20 sm:py-28" style={{ backgroundColor: palette.cream, color: palette.ink }}>
        <div className="container-rash">
          <div data-reveal className="w-full">
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight mb-8">
              {data.admin.heading}
            </h2>

            <div
              className="rounded-[24px] border overflow-hidden shadow-2xl bg-white"
              style={{ borderColor: 'rgba(50, 45, 42, 0.16)' }}
            >
              <div
                className="flex items-center gap-1.5 px-4 py-3 border-b"
                style={{ borderColor: 'rgba(50, 45, 42, 0.1)', backgroundColor: '#FAF7F3' }}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
              </div>
              <img
                src={data.admin.image}
                alt={data.admin.imageAlt}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>

            <p className="mt-5 text-base sm:text-lg font-medium text-center" style={{ color: 'rgba(50, 45, 42, 0.78)' }}>
              {data.admin.caption}
            </p>
          </div>
        </div>
      </section>

      {/* 9. CLOSING CTA ON INK */}
      <section
        className="py-20 sm:py-28"
        style={{ backgroundColor: palette.ink, color: palette.cream }}
      >
        <div className="container-rash">
          <div data-reveal className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight max-w-2xl">
              {data.closingCta.headline}
            </h2>
            <Magnet>
              <button
                type="button"
                onClick={() => navigateWithWipe(data.closingCta.buttonTo)}
                data-cursor="pointer"
                className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                {data.closingCta.buttonLabel}
              </button>
            </Magnet>
          </div>
        </div>
      </section>

      {/* 10. NEXT PROJECT */}
      <section
        className="py-12 sm:py-16 border-t"
        style={{ backgroundColor: palette.cream, color: palette.ink, borderColor: 'rgba(50, 45, 42, 0.14)' }}
      >
        <div className="container-rash">
          <NextProjectBlock
            currentSlug="blushbook"
            cardBg="#FFFFFF"
            cardBorder="rgba(50, 45, 42, 0.18)"
            textColor={palette.ink}
            mutedColor="rgba(50, 45, 42, 0.72)"
            arrowBg={palette.ink}
            arrowFg={palette.cream}
          />
        </div>
      </section>
    </article>
  );
};

const ZenTradeCaseStudy: React.FC<{ project: (typeof studioData.projects)[number] }> = ({
  project,
}) => {
  const { navigateWithCrossfade } = usePageTransition();
  const zt = studioData.zentradeCaseStudy;
  const pageRef = useRef<HTMLElement>(null);
  const screensWrapperRef = useRef<HTMLDivElement>(null);
  const screensSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    const screensSection = screensSectionRef.current;
    if (!page || !screensSection || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const phones = screensSection.querySelectorAll<HTMLElement>('[data-zt-phone]');
      if (phones.length) {
        gsap.fromTo(
          phones,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: screensSection,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        // Sticky/pinned showcase panel + 24px parallax difference (home slower, portfolio faster)
        const pinTrigger = gsap.to(screensSection, {
          scrollTrigger: {
            trigger: screensSection,
            start: 'top top',
            end: '+=420',
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        const homeEl = screensSection.querySelector<HTMLElement>('[data-zt-parallax="0"]');
        const portfolioEl = screensSection.querySelector<HTMLElement>('[data-zt-parallax="2"]');

        if (homeEl) {
          gsap.fromTo(
            homeEl,
            { y: 12 },
            {
              y: -12,
              ease: 'none',
              scrollTrigger: {
                trigger: screensWrapperRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
        if (portfolioEl) {
          gsap.fromTo(
            portfolioEl,
            { y: -12 },
            {
              y: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: screensWrapperRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        return () => {
          pinTrigger.kill();
        };
      });

      return () => mm.revert();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const behanceUrl = project.behanceUrl ?? zt.hero.behanceUrl;

  return (
    <article ref={pageRef} className="pt-28 sm:pt-36 pb-20">
      <div className="container-rash">
        <button
          type="button"
          onClick={() => navigateWithCrossfade('/work')}
          data-cursor="pointer"
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs uppercase mb-8 transition-colors hover:bg-[var(--border)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <ArrowLeft size={14} />
          Back to Work
        </button>

        {/* 1. HERO */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <p
              className="font-mono-label text-xs uppercase tracking-[0.12em] mb-3"
              style={{ color: 'var(--fg-muted)' }}
            >
              {zt.hero.meta}
            </p>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.94]">
              {zt.hero.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base font-medium" style={{ color: 'var(--fg-muted)' }}>
              {zt.hero.credit}
            </p>
          </div>

          {behanceUrl && (
            <div className="shrink-0">
              <a
                href={behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--border)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--fg)' }}
              >
                View on Behance
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        <div
          className="w-full max-w-[2576px] aspect-[16/9] rounded-[24px] overflow-hidden shadow-2xl"
          style={{ backgroundColor: '#0F2A66' }}
        >
          <picture className="block w-full h-full">
            {(project.coverSrcSet || project.cover) && (
              <source
                srcSet={project.coverSrcSet ?? project.cover}
                sizes="(min-width: 1500px) 1360px, 94vw"
                type="image/webp"
              />
            )}
            <img
              src={project.coverFallback ?? project.cover}
              alt={project.coverAlt ?? project.title}
              width={project.coverWidth ?? 2576}
              height={project.coverHeight ?? 1449}
              loading="eager"
              decoding="async"
              style={{ viewTransitionName: 'zentrade-cover' }}
              className="w-full h-full block object-cover object-center"
            />
          </picture>
        </div>

        {/* 2. OVERVIEW */}
        <section
          className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Overview
            </h2>
            {zt.overview.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-base sm:text-xl leading-relaxed"
                style={{ color: 'var(--fg-muted)' }}
              >
                {para}
              </p>
            ))}
          </div>

          <dl className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 content-start">
            {zt.overview.facts.map((fact) => (
              <div key={fact.label}>
                <dt
                  className="font-mono-label text-xs uppercase tracking-wider mb-1"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {fact.label}
                </dt>
                <dd className="text-base sm:text-lg font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. THE CHALLENGE */}
        <section
          className="py-16 sm:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-6"
            style={{ color: 'var(--fg-muted)' }}
          >
            {zt.challenge.heading}
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {zt.challenge.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-[20px] border p-6 sm:p-8"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
              >
                <span
                  className="font-mono-label text-xs uppercase tracking-wider block mb-3"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  0{idx + 1}
                </span>
                <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-snug">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. PROCESS */}
        <section className="py-16 sm:py-24">
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-8"
            style={{ color: 'var(--fg-muted)' }}
          >
            {zt.process.heading}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {zt.process.steps.map((step) => (
              <div
                key={step.number}
                className="border-t pt-5"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <span
                  className="font-mono-label text-xs uppercase tracking-wider block mb-2"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {step.number}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight mb-2">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 5. SCREENS: Sticky deep-blue panel (#0E2A6B) */}
      <div ref={screensWrapperRef} className="w-full">
        <section
          ref={screensSectionRef}
          aria-label="ZenTrade app screens"
          className="py-16 sm:py-24 min-[900px]:min-h-[100svh] flex items-center"
          style={{ backgroundColor: zt.screens.panelBg, color: '#FFFFFF' }}
        >
          <div className="container-rash">
            <span className="font-mono-label text-xs uppercase tracking-wider block mb-10 text-white/75">
              Screens
            </span>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 min-[900px]:grid min-[900px]:grid-cols-3 min-[900px]:gap-10 min-[900px]:overflow-visible min-[900px]:pb-0 items-start">
              {zt.screens.items.map((screen, idx) => (
                <figure
                  key={screen.src}
                  data-zt-phone
                  className="shrink-0 w-[270px] snap-center min-[900px]:w-full flex flex-col items-center text-center"
                >
                  <div
                    data-zt-parallax={idx}
                    className={`w-full max-w-[300px] ${
                      screen.cropAboveHoldings ? 'max-h-[214px] overflow-hidden rounded-t-[36px]' : ''
                    }`}
                  >
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      loading="lazy"
                      className={`w-full ${
                        screen.cropAboveHoldings ? 'h-auto object-cover object-top' : 'h-auto'
                      } block drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]`}
                    />
                  </div>
                  <figcaption className="mt-5 text-sm sm:text-base text-white/85 max-w-[300px] leading-snug">
                    {screen.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 6. DESIGN SYSTEM & 7. NEXT PROJECT */}
      <div className="container-rash">
        <section
          className="py-16 sm:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-8"
            style={{ color: 'var(--fg-muted)' }}
          >
            {zt.designSystem.heading}
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p
                className="text-7xl sm:text-8xl lg:text-9xl font-bold tracking-tight leading-none"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Aa
              </p>
              <p className="mt-4 font-mono-label text-xs uppercase tracking-wider" style={{ color: 'var(--fg-muted)' }}>
                {zt.designSystem.fontName}
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {zt.designSystem.swatches.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="rounded-[20px] p-6 flex flex-col justify-between min-h-[160px] border"
                  style={{
                    backgroundColor: swatch.hex,
                    color: '#FFFFFF',
                    borderColor: 'rgba(255, 255, 255, 0.14)',
                  }}
                >
                  <span className="font-mono-label text-xs uppercase tracking-wider opacity-85">
                    {swatch.hex}
                  </span>
                  <div>
                    <p className="font-display text-xl font-bold">{swatch.name}</p>
                    <p className="text-xs opacity-80 mt-1">{swatch.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pt-12 sm:pt-16">
          <NextProjectBlock currentSlug={project.slug} />
        </section>
      </div>
    </article>
  );
};

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { navigateWithWipe } = usePageTransition();

  if (!slug || slug === 'blushbook') {
    return <BlushbookCaseStudy />;
  }

  const project = studioData.projects.find((p) => p.slug === slug) ?? studioData.projects[0];
  if (project.slug === 'blushbook') {
    return <BlushbookCaseStudy />;
  }
  if (project.slug === 'zentrade') {
    return <ZenTradeCaseStudy project={project} />;
  }

  return (
    <article className="pt-28 sm:pt-36 pb-20">
      <div className="container-rash">
        <button
          type="button"
          onClick={() => navigateWithWipe('/work')}
          data-cursor="pointer"
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs uppercase mb-8 transition-colors hover:bg-[var(--border)]"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <ArrowLeft size={14} />
          Back to Work
        </button>

        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span
              className="rounded-full px-3 py-0.5 text-xs font-semibold"
              style={{
                backgroundColor: project.isConcept ? 'var(--bg-elevated)' : 'var(--accent)',
                color: project.isConcept ? 'var(--fg)' : 'var(--accent-fg)',
              }}
            >
              {project.type ?? 'UX case study'}
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight">
            {project.title}
          </h1>
          <p className="mt-4 text-lg sm:text-2xl max-w-3xl" style={{ color: 'var(--fg-muted)' }}>
            {project.summary}
          </p>
        </div>

        <div
          className="relative w-full h-[300px] sm:h-[460px] lg:h-[540px] rounded-[24px] border mb-12 overflow-hidden"
          style={{ borderColor: 'var(--border)' }}
        >
          <ProjectArtwork slug={project.slug} />
        </div>

        <div className="flex flex-col gap-12 max-w-4xl mb-20">
          {project.blocks.map((block) => (
            <section key={block.label} className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4">
                <span className="text-xs uppercase" style={{ color: 'var(--fg-muted)' }}>
                  {block.label}
                </span>
              </div>
              <div className="md:col-span-8">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                  {block.heading}
                </h2>
                <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {block.body}
                </p>
              </div>
            </section>
          ))}
        </div>

        <NextProjectBlock currentSlug={project.slug} />
      </div>
    </article>
  );
};
