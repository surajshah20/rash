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
  const reduced = prefersReducedMotion();

  const pageRef = useRef<HTMLElement>(null);
  const builderSectionRef = useRef<HTMLElement>(null);
  const builderTrackRef = useRef<HTMLDivElement>(null);
  const brandMosaicRef = useRef<HTMLElement>(null);

  const [showFullWalkthrough, setShowFullWalkthrough] = useState(false);
  const [playAiLoop, setPlayAiLoop] = useState(false);
  const totalBuilderSteps = data.builder.screens.length;
  const [builderStep, setBuilderStep] = useState<number>(1);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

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

      // Brand mosaic clip-path wipe from bottom (staggered 80ms) + logo scale 0.92 -> 1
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

      // Section 5: Pinned horizontal scroll for Builder screens on desktop
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const track = builderTrackRef.current;
        const container = builderSectionRef.current;
        if (!track || !container) return;

        gsap.set(track, { x: 0 });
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
    }, pageRef);

    return () => ctx.revert();
  }, [reduced, totalBuilderSteps]);

  return (
    <article ref={pageRef} style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}>
      {/* 1. HERO: Split layout on page background */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="container-rash">
          <button
            type="button"
            onClick={() => navigateWithWipe('/work')}
            data-cursor="pointer"
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-wider mb-10 transition-opacity hover:opacity-70"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--fg)' }}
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
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border)',
                      color: 'var(--fg)',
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
                style={{ color: 'var(--fg-muted)' }}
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

      {/* 2. OUTCOME FIRST: Full-width on blush pink (no animated counters) */}
      <section
        className="py-20 sm:py-28"
        style={{ backgroundColor: palette.blushPink, color: '#FFFFFF' }}
      >
        <div className="container-rash">
          <div>
            <span className="text-[13px] font-semibold uppercase tracking-wider block mb-6 text-[#322D2A]">
              Outcome
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-end">
              <div>
                <h2
                  className="font-display font-bold tracking-tight leading-none whitespace-nowrap tabular-nums"
                  style={{ fontSize: 'clamp(2.25rem, 6.4vw, 5.75rem)' }}
                >
                  {formatNpr(data.result.adminRevenueNumber)}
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

      {/* 4. THE STOREFRONT */}
      <section
        className="py-20 sm:py-28 border-t"
        style={{ borderColor: 'rgba(50, 45, 42, 0.12)' }}
      >
        <div className="container-rash">
          <div data-reveal className="mb-12 max-w-2xl">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              {data.storefront.heading}
            </h2>
            <p className="mt-3 text-base sm:text-lg max-w-[65ch]" style={{ color: 'rgba(50, 45, 42, 0.78)' }}>
              {data.storefront.subtitle}
            </p>
          </div>

          {/* 01-home full width */}
          <figure data-reveal className="mb-10 sm:mb-12">
            <div
              className="rounded-[20px] border overflow-hidden bg-white"
              style={{ borderColor: 'rgba(50, 45, 42, 0.14)' }}
            >
              <img
                src={data.storefront.hero.image}
                alt={data.storefront.hero.alt}
                width={data.storefront.hero.width}
                height={data.storefront.hero.height}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
            <figcaption className="mt-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
              <span
                className="font-mono-label text-[11px] uppercase tracking-wider shrink-0"
                style={{ color: 'rgba(50, 45, 42, 0.72)' }}
              >
                {data.storefront.hero.step}
              </span>
              <p className="text-sm sm:text-base font-medium max-w-[65ch]" style={{ color: palette.ink }}>
                {data.storefront.hero.caption}
              </p>
            </figcaption>
          </figure>

          {/* 02-product + 03-template-picker */}
          <div data-reveal className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 mb-10 sm:mb-12">
            {data.storefront.pairOne.map((item) => (
              <figure key={item.step}>
                <div
                  className="rounded-[20px] border overflow-hidden bg-white"
                  style={{ borderColor: 'rgba(50, 45, 42, 0.14)' }}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="mt-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
                  <span
                    className="font-mono-label text-[11px] uppercase tracking-wider shrink-0"
                    style={{ color: 'rgba(50, 45, 42, 0.72)' }}
                  >
                    {item.step}
                  </span>
                  <p className="text-sm sm:text-base font-medium max-w-[60ch]" style={{ color: palette.ink }}>
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* 06-cart + 07-checkout */}
          <div data-reveal className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {data.storefront.pairTwo.map((item) => (
              <figure key={item.step}>
                <div
                  className="rounded-[20px] border overflow-hidden bg-white"
                  style={{ borderColor: 'rgba(50, 45, 42, 0.14)' }}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="mt-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
                  <span
                    className="font-mono-label text-[11px] uppercase tracking-wider shrink-0"
                    style={{ color: 'rgba(50, 45, 42, 0.72)' }}
                  >
                    {item.step}
                  </span>
                  <p className="text-sm sm:text-base font-medium max-w-[60ch]" style={{ color: palette.ink }}>
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. THE BUILDER: Intro (Choose Mode + AI Video), Pinned Carousel, Full Editor */}
      <section
        className="pt-20 sm:pt-28 pb-10 border-t"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="container-rash">
          <div data-reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              {data.builder.heading}
            </h2>
            <p className="mt-2 text-base sm:text-lg max-w-[65ch]" style={{ color: 'var(--fg-muted)' }}>
              {data.builder.intro}
            </p>
          </div>

          <div data-reveal className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-start">
            <figure>
              <div
                className="rounded-[20px] border overflow-hidden bg-white"
                style={{ borderColor: 'rgba(50, 45, 42, 0.14)' }}
              >
                <img
                  src={data.builder.chooseMode.image}
                  alt={data.builder.chooseMode.alt}
                  width={data.builder.chooseMode.width}
                  height={data.builder.chooseMode.height}
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </div>
              <figcaption className="mt-3.5 text-sm sm:text-base font-medium max-w-[60ch]">
                {data.builder.chooseMode.caption}
              </figcaption>
            </figure>

            <div>
              <div
                className="rounded-[20px] border overflow-hidden bg-white relative aspect-[1600/772]"
                style={{ borderColor: 'rgba(50, 45, 42, 0.14)' }}
              >
                {showFullWalkthrough ? (
                  <video
                    key="ai-full"
                    src={data.builder.aiVideo.fullSrc}
                    poster={data.builder.aiVideo.poster}
                    width={data.builder.aiVideo.width}
                    height={data.builder.aiVideo.height}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover block"
                  />
                ) : reduced && !playAiLoop ? (
                  <div className="relative w-full h-full">
                    <img
                      src={data.builder.aiVideo.poster}
                      alt="Blushbook AI Mode walkthrough preview"
                      width={data.builder.aiVideo.width}
                      height={data.builder.aiVideo.height}
                      loading="lazy"
                      className="w-full h-full object-cover block"
                    />
                    <button
                      type="button"
                      onClick={() => setPlayAiLoop(true)}
                      className="absolute inset-0 m-auto w-fit h-fit rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#322D2A] text-white"
                    >
                      Play AI Mode preview
                    </button>
                  </div>
                ) : (
                  <video
                    key="ai-loop"
                    src={data.builder.aiVideo.loopSrc}
                    poster={data.builder.aiVideo.poster}
                    width={data.builder.aiVideo.width}
                    height={data.builder.aiVideo.height}
                    autoPlay={!reduced || playAiLoop}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover block"
                  />
                )}
              </div>
              <div className="mt-3.5 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setShowFullWalkthrough((prev) => !prev)}
                  data-cursor="pointer"
                  className="text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FB5093]"
                  style={{ color: palette.ink }}
                >
                  {showFullWalkthrough
                    ? 'Back to silent AI Mode loop'
                    : data.builder.aiVideo.buttonLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div>
        <section
          ref={builderSectionRef}
          className="py-12 md:pt-16 md:pb-8 md:h-[100svh] md:flex md:flex-col md:justify-between overflow-hidden"
          style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}
        >
          <div className="container-rash mb-6 md:mb-0 shrink-0">
            <div className="flex items-end justify-between gap-4">
              <span
                className="font-mono-label text-xs uppercase tracking-wider"
                style={{ color: 'var(--fg-muted)' }}
              >
                AI Mode step by step
              </span>
              <div
                className="hidden md:block font-display text-lg font-semibold tabular-nums tracking-tight"
                style={{ color: 'var(--fg)' }}
                aria-live="polite"
              >
                {String(builderStep).padStart(2, '0')} / {String(totalBuilderSteps).padStart(2, '0')}
              </div>
            </div>
          </div>

          <div
            ref={builderTrackRef}
            className="flex flex-col md:flex-row gap-8 md:w-max items-start pl-[max(var(--gutter),calc((100vw-var(--max-width))/2+var(--gutter)))] pr-[var(--gutter)]"
          >
            {data.builder.screens.map((screen, idx) => (
              <figure key={screen.image} className="shrink-0 flex flex-col gap-3.5 w-full md:w-auto">
                <div
                  className="aspect-[16/10] w-full md:h-[calc(100svh-250px)] md:max-h-[520px] md:min-h-[280px] rounded-[24px] border overflow-hidden"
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

      <section
        className="pb-20 sm:pb-28 pt-8"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}
      >
        <div className="container-rash">
          <figure data-reveal>
            <div
              className="rounded-[20px] border overflow-hidden bg-white"
              style={{ borderColor: 'rgba(50, 45, 42, 0.14)' }}
            >
              <img
                src={data.builder.editor.image}
                alt={data.builder.editor.alt}
                width={data.builder.editor.width}
                height={data.builder.editor.height}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
            <figcaption className="mt-3.5 text-sm sm:text-base font-medium max-w-[65ch]">
              {data.builder.editor.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 6. REAL BOOKS: Equal-height flex rows, natural aspect ratios */}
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

          <div data-reveal data-rb-row="1" className="flex flex-col md:flex-row gap-4">
            {data.realBooks.row1.map((tile) => (
              <div
                key={tile.src}
                className="min-w-0 md:[flex:var(--ar)_1_0]"
                style={{ '--ar': tile.ar } as React.CSSProperties}
              >
                <img
                  src={tile.src}
                  alt={tile.alt}
                  width={tile.width}
                  height={tile.height}
                  loading="lazy"
                  className="block w-full object-cover rounded-[16px]"
                  style={{ aspectRatio: 'var(--ar)' }}
                />
              </div>
            ))}
          </div>

          <div data-reveal data-rb-row="2" className="mt-4 flex flex-col md:flex-row gap-4">
            {data.realBooks.row2.map((tile) => (
              <figure
                key={tile.src}
                className="min-w-0 md:[flex:var(--ar)_1_0]"
                style={{ '--ar': tile.ar } as React.CSSProperties}
              >
                {tile.type === 'video' ? (
                  reduced ? (
                    <img
                      src={tile.poster}
                      alt={tile.ariaLabel}
                      width={tile.width}
                      height={tile.height}
                      loading="lazy"
                      className="block w-full object-cover rounded-[16px]"
                      style={{ aspectRatio: 'var(--ar)' }}
                    />
                  ) : (
                    <video
                      src={tile.src}
                      poster={tile.poster}
                      aria-label={tile.ariaLabel}
                      width={tile.width}
                      height={tile.height}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="block w-full object-cover rounded-[16px]"
                      style={{ aspectRatio: 'var(--ar)' }}
                    />
                  )
                ) : (
                  <img
                    src={tile.src}
                    alt={tile.alt}
                    width={tile.width}
                    height={tile.height}
                    loading="lazy"
                    className="block w-full object-cover rounded-[16px]"
                    style={{ aspectRatio: 'var(--ar)' }}
                  />
                )}
                <figcaption
                  className="mt-2.5 text-sm font-medium leading-snug"
                  style={{ color: 'rgba(50, 45, 42, 0.78)' }}
                >
                  {tile.caption}
                </figcaption>
              </figure>
            ))}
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

          {/* Social avatar badge tile */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
            <div
              data-mosaic-block
              className="rounded-[8px] border flex flex-col items-center justify-center p-6 gap-3"
              style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(50, 45, 42, 0.14)' }}
            >
              <img
                src={data.brand.socialBadge.src}
                alt={data.brand.socialBadge.alt}
                width={data.brand.socialBadge.width}
                height={data.brand.socialBadge.height}
                loading="lazy"
                className="w-24 h-24 rounded-full object-cover"
              />
              <span
                className="font-mono-label text-[11px] uppercase tracking-wider"
                style={{ color: 'rgba(50, 45, 42, 0.72)' }}
              >
                {data.brand.socialBadge.caption}
              </span>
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
                width={data.print.frontWidth}
                height={data.print.frontHeight}
                loading="lazy"
                className="w-full max-w-[440px] h-auto rounded-2xl shadow-2xl -rotate-2"
              />
            </div>
            <div className="flex justify-center">
              <img
                src={data.print.backImage}
                alt={data.print.backAlt}
                width={data.print.backWidth}
                height={data.print.backHeight}
                loading="lazy"
                className="w-full max-w-[440px] h-auto rounded-2xl shadow-2xl rotate-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. BEHIND THE SCENES: Admin dashboard in a browser frame */}
      <section className="py-20 sm:py-28" style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}>
        <div className="container-rash">
          <div data-reveal className="w-full">
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight mb-8">
              {data.admin.heading}
            </h2>

            <div
              className="rounded-[24px] border overflow-hidden shadow-sm bg-white"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div
                className="flex items-center gap-1.5 px-4 py-3 border-b"
                style={{ borderColor: 'rgba(0, 0, 0, 0.06)', backgroundColor: '#FAFAFA' }}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
              </div>
              <img
                src={data.admin.image}
                alt={data.admin.imageAlt}
                width={data.admin.imageWidth}
                height={data.admin.imageHeight}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>

            <p className="mt-5 text-base sm:text-lg font-medium text-center" style={{ color: 'var(--fg-muted)' }}>
              {data.admin.caption}
            </p>
          </div>
        </div>
      </section>

      {/* 10. WHAT WE LEARNED */}
      <section
        className="py-20 sm:py-28 border-t"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="container-rash">
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {data.learned.heading}
              </h2>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-5 max-w-[65ch]">
              {data.learned.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg leading-relaxed"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {para}
                </p>
              ))}
            </div>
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
        style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="container-rash">
          <NextProjectBlock currentSlug="blushbook" />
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
  const [screenMode, setScreenMode] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const page = pageRef.current;
    if (!page || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const reveals = page.querySelectorAll<HTMLElement>('[data-zt-reveal]');
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const behanceUrl = project.behanceUrl ?? zt.hero.behanceUrl;
  const isLightScreens = screenMode === 'light';

  return (
    <article ref={pageRef} className="pt-20 sm:pt-24 pb-20">
      <div className="container-rash">
        <button
          type="button"
          onClick={() => navigateWithCrossfade('/work')}
          data-cursor="pointer"
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs uppercase mb-4 transition-colors hover:bg-[var(--border)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to Work
        </button>

        {/* 1. HERO */}
        <header className="mb-5 sm:mb-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p
                className="font-mono-label text-xs uppercase tracking-[0.12em] mb-2"
                style={{ color: 'var(--fg-muted)' }}
              >
                {zt.hero.meta}
              </p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.94]">
                {zt.hero.title}
              </h1>
              <p className="mt-2 text-sm sm:text-base font-medium" style={{ color: 'var(--fg-muted)' }}>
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

          <dl
            className="mt-4 pt-3 border-t flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm"
            style={{ borderColor: 'var(--border)' }}
          >
            {zt.hero.facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-2">
                <dt
                  className="font-mono-label text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {fact.label}
                </dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div
          className="w-full max-w-[1140px] mx-auto aspect-[2880/1370] rounded-[24px] overflow-hidden border"
          style={{ backgroundColor: '#EAEEF8', borderColor: 'var(--border-subtle)' }}
        >
          <img
            src={zt.hero.cover}
            alt={zt.hero.coverAlt}
            width={zt.hero.coverWidth}
            height={zt.hero.coverHeight}
            loading="eager"
            decoding="async"
            style={{ viewTransitionName: 'zentrade-cover' }}
            className="w-full h-full block object-cover object-center"
          />
        </div>

        {/* 2. OVERVIEW */}
        <section
          data-zt-reveal
          className="py-16 sm:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Overview
              </h2>
              {zt.overview.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-base sm:text-xl leading-relaxed max-w-[65ch]"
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
          </div>

          <div
            className="mt-10 pt-8 border-t grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12"
            style={{ borderColor: 'var(--border)' }}
          >
            <h3
              className="lg:col-span-3 font-mono-label text-xs uppercase tracking-wider pt-1"
              style={{ color: 'var(--fg-muted)' }}
            >
              My role
            </h3>
            <p
              className="lg:col-span-9 text-sm sm:text-base leading-relaxed max-w-[70ch]"
              style={{ color: 'var(--fg-muted)' }}
            >
              {zt.overview.myRole.join(', ')}.
            </p>
          </div>
        </section>

        {/* 3. THE PROBLEM -> WHAT I DESIGNED */}
        <section
          data-zt-reveal
          className="py-16 sm:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-3"
            style={{ color: 'var(--fg-muted)' }}
          >
            Problem &amp; response
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">
            The problem &rarr; what I designed
          </h2>

          <div className="border-t" style={{ borderColor: 'var(--border)' }}>
            {zt.problems.map((row) => (
              <div
                key={row.number}
                className="py-6 sm:py-8 border-b grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                style={{ borderColor: 'var(--border)' }}
              >
                <span
                  className="md:col-span-1 font-mono-label text-xs uppercase tracking-wider pt-1 font-semibold"
                  style={{ color: '#5A4DFF' }}
                >
                  {row.number}
                </span>
                <div className="md:col-span-5">
                  <p className="text-base sm:text-lg leading-relaxed max-w-[60ch]">
                    <strong className="font-semibold">{row.problemTitle}</strong>{' '}
                    <span style={{ color: 'var(--fg-muted)' }}>{row.problemBody}</span>
                  </p>
                </div>
                <div className="md:col-span-6">
                  <p
                    className="text-base sm:text-lg leading-relaxed max-w-[62ch]"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {row.response}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. RESEARCH */}
        <section
          data-zt-reveal
          className="py-16 sm:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-3"
            style={{ color: 'var(--fg-muted)' }}
          >
            Research
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">
            What traders prioritized
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {zt.research.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight tabular-nums leading-none">
                  {stat.value}
                </p>
                <p
                  className="mt-3 text-sm leading-snug max-w-[24ch]"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p
            className="mt-6 text-xs sm:text-sm italic max-w-[70ch]"
            style={{ color: 'var(--fg-muted)' }}
          >
            {zt.research.disclaimer}
          </p>

          <div
            className="mt-12 pt-10 border-t grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="lg:col-span-4">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                Key findings
              </h3>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {zt.research.findings.map((finding, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed max-w-[60ch]"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {finding}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PERSONA */}
        <section
          data-zt-reveal
          className="py-16 sm:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-3"
            style={{ color: 'var(--fg-muted)' }}
          >
            Persona
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">
            Designing for {zt.persona.name}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex items-center gap-5">
              <div
                aria-hidden="true"
                className="w-16 h-16 rounded-full flex items-center justify-center shrink-0 font-display text-xl font-bold text-white"
                style={{ backgroundColor: '#5A4DFF' }}
              >
                {zt.persona.initials}
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  {zt.persona.name}
                </h3>
                <p className="mt-1 text-sm sm:text-base" style={{ color: 'var(--fg-muted)' }}>
                  {zt.persona.subtitle}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <h3
                  className="font-mono-label text-xs uppercase tracking-wider mb-2"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  A day in his life
                </h3>
                <p
                  className="text-base sm:text-lg leading-relaxed max-w-[65ch]"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {zt.persona.dayInLife}
                </p>
              </div>
              <div>
                <h3
                  className="font-mono-label text-xs uppercase tracking-wider mb-2"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  Pain points
                </h3>
                <p
                  className="text-base sm:text-lg leading-relaxed max-w-[65ch]"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {zt.persona.painPoints}
                </p>
              </div>
            </div>
          </div>

          <blockquote
            className="mt-12 pt-10 border-t font-display text-2xl sm:text-4xl font-bold tracking-tight leading-snug max-w-[34ch]"
            style={{ borderColor: 'var(--border)' }}
          >
            &ldquo;{zt.persona.quote}&rdquo;
          </blockquote>
        </section>

        {/* 6. PRIORITIZATION */}
        <section
          data-zt-reveal
          className="py-16 sm:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-3"
            style={{ color: 'var(--fg-muted)' }}
          >
            Prioritization
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">
            Eisenhower matrix
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l" style={{ borderColor: 'var(--border-strong)' }}>
            {zt.prioritization.quadrants.map((q) => (
              <div
                key={`${q.urgency}-${q.importance}`}
                className="p-6 sm:p-8 border-r border-b"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span
                    className="font-mono-label text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {q.urgency}
                  </span>
                  <span aria-hidden="true" style={{ color: 'var(--fg-muted)' }}>
                    /
                  </span>
                  <span
                    className="font-mono-label text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {q.importance}
                  </span>
                </div>
                <ul className="space-y-2 text-base sm:text-lg">
                  {q.items.map((item) => (
                    <li key={item} className="leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 7. PROCESS */}
        <section data-zt-reveal className="py-16 sm:py-24">
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-3"
            style={{ color: 'var(--fg-muted)' }}
          >
            Process
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">
            From research to interface
          </h2>

          {/* Horizontal timeline split into UX design & UI design */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[28px] left-0 right-0 h-px"
              style={{ backgroundColor: 'var(--border-strong)' }}
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8">
              {zt.process.phases.map((phase, phaseIdx) => (
                <div
                  key={phase.label}
                  className={phaseIdx === 0 ? 'lg:col-span-9' : 'lg:col-span-3'}
                >
                  <p
                    className="font-mono-label text-xs uppercase tracking-wider mb-5"
                    style={{ color: phaseIdx === 1 ? '#5A4DFF' : 'var(--fg-muted)' }}
                  >
                    {phase.label}
                  </p>
                  <div
                    className={`grid grid-cols-1 ${
                      phaseIdx === 0 ? 'sm:grid-cols-3' : ''
                    } gap-6 lg:gap-8`}
                  >
                    {phase.steps.map((step) => (
                      <div key={step.number} className="relative pt-4 border-t lg:border-t-0" style={{ borderColor: 'var(--border)' }}>
                        <span
                          className="font-mono-label text-xs uppercase tracking-wider block mb-2"
                          style={{ color: 'var(--fg-muted)' }}
                        >
                          {step.number}
                        </span>
                        <h3 className="font-display text-2xl font-bold tracking-tight mb-2">
                          {step.title}
                        </h3>
                        <p
                          className="text-sm sm:text-base leading-relaxed"
                          style={{ color: 'var(--fg-muted)' }}
                        >
                          {step.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wireframes -> final */}
          <div className="mt-16 pt-12 border-t" style={{ borderColor: 'var(--border)' }}>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-8">
              Wireframes &rarr; final
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {zt.process.comparisons.map((comp) => (
                <div key={comp.title}>
                  <p
                    className="font-mono-label text-xs uppercase tracking-wider mb-5"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {comp.title}
                  </p>
                  <div className="grid grid-cols-2 gap-4 sm:gap-6 items-end">
                    <figure className="flex flex-col items-center">
                      <img
                        src={comp.wireframe.src}
                        alt={comp.wireframe.alt}
                        width={comp.wireframe.width}
                        height={comp.wireframe.height}
                        loading="lazy"
                        className="w-full max-w-[315px] h-auto block"
                      />
                      <figcaption
                        className="mt-3 font-mono-label text-[11px] uppercase tracking-wider"
                        style={{ color: 'var(--fg-muted)' }}
                      >
                        Low-fi wireframe
                      </figcaption>
                    </figure>
                    <figure className="flex flex-col items-center">
                      <img
                        src={comp.final.src}
                        alt={comp.final.alt}
                        width={comp.final.width}
                        height={comp.final.height}
                        loading="lazy"
                        className="w-full max-w-[320px] h-auto block"
                      />
                      <figcaption
                        className="mt-3 font-mono-label text-[11px] uppercase tracking-wider"
                        style={{ color: 'var(--fg-muted)' }}
                      >
                        Final
                      </figcaption>
                    </figure>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Horizontally scrollable strip of all wireframes */}
          <div className="mt-16 pt-12 border-t" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                All wireframes
              </h3>
              <span
                className="font-mono-label text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--fg-muted)' }}
              >
                Scroll &rarr;
              </span>
            </div>
            <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 pr-12">
              {zt.process.wireframes.map((wf) => (
                <figure
                  key={wf.src}
                  className="shrink-0 w-[210px] sm:w-[240px] snap-start flex flex-col items-center"
                >
                  <img
                    src={wf.src}
                    alt={wf.alt}
                    width={wf.width}
                    height={wf.height}
                    loading="lazy"
                    className="w-full max-w-[315px] h-auto block"
                  />
                  <figcaption
                    className="mt-3 font-mono-label text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {wf.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 8. SCREENS: DARK AND LIGHT (full-bleed #04090F / #F3F3F3) */}
      <section
        data-zt-reveal
        aria-label="ZenTrade dark and light screens"
        className="w-full py-16 sm:py-24 transition-colors duration-200"
        style={{
          backgroundColor: isLightScreens ? zt.screens.lightBg : zt.screens.darkBg,
          color: isLightScreens ? '#1E1E1E' : '#FFFFFF',
        }}
      >
        <div className="container-rash">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span
                className="font-mono-label text-xs uppercase tracking-wider block mb-3"
                style={{ color: isLightScreens ? '#595959' : 'rgba(255,255,255,0.68)' }}
              >
                Screens
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Screens: dark and light
              </h2>
            </div>

            <div
              role="group"
              aria-label="Screen appearance"
              className="inline-flex rounded-full border p-1 self-start sm:self-auto"
              style={{
                borderColor: isLightScreens ? 'rgba(30,30,30,0.2)' : 'rgba(255,255,255,0.22)',
              }}
            >
              <button
                type="button"
                aria-pressed={screenMode === 'dark'}
                onClick={() => setScreenMode('dark')}
                data-cursor="pointer"
                className="rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A4DFF]"
                style={{
                  backgroundColor: screenMode === 'dark' ? '#5A4DFF' : 'transparent',
                  color:
                    screenMode === 'dark'
                      ? '#FFFFFF'
                      : isLightScreens
                      ? '#1E1E1E'
                      : 'rgba(255,255,255,0.75)',
                }}
              >
                Dark
              </button>
              <button
                type="button"
                aria-pressed={screenMode === 'light'}
                onClick={() => setScreenMode('light')}
                data-cursor="pointer"
                className="rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A4DFF]"
                style={{
                  backgroundColor: screenMode === 'light' ? '#5A4DFF' : 'transparent',
                  color:
                    screenMode === 'light'
                      ? '#FFFFFF'
                      : isLightScreens
                      ? '#1E1E1E'
                      : 'rgba(255,255,255,0.75)',
                }}
              >
                Light
              </button>
            </div>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 min-[900px]:grid min-[900px]:grid-cols-3 min-[900px]:gap-10 min-[900px]:overflow-visible min-[900px]:pb-0 items-end">
            {zt.screens.items.map((screen) => (
              <figure
                key={screen.id}
                className="shrink-0 w-[260px] snap-center min-[900px]:w-full flex flex-col items-center text-center"
              >
                <div className="relative w-full max-w-[320px]">
                  <img
                    src={screen.darkSrc}
                    alt={screen.darkAlt}
                    width={screen.width}
                    height={screen.height}
                    loading="lazy"
                    aria-hidden={isLightScreens}
                    className={`w-full h-auto block transition-opacity duration-200 ${
                      isLightScreens ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <img
                    src={screen.lightSrc}
                    alt={screen.lightAlt}
                    width={screen.width}
                    height={screen.height}
                    loading="lazy"
                    aria-hidden={!isLightScreens}
                    className={`absolute inset-0 w-full h-auto block transition-opacity duration-200 ${
                      isLightScreens ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>
                <figcaption
                  className="mt-5 text-sm sm:text-base max-w-[320px] leading-snug"
                  style={{ color: isLightScreens ? '#595959' : 'rgba(255,255,255,0.82)' }}
                >
                  {screen.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <div className="container-rash">
        {/* 9. FLOWS */}
        <section
          data-zt-reveal
          className="py-16 sm:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-3"
            style={{ color: 'var(--fg-muted)' }}
          >
            Flows
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-12">
            Core user journeys
          </h2>

          <div className="flex flex-col gap-16">
            {/* Onboarding */}
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-2">
                {zt.flows.onboarding.title}
              </h3>
              <p
                className="text-sm sm:text-base mb-8 max-w-[65ch]"
                style={{ color: 'var(--fg-muted)' }}
              >
                {zt.flows.onboarding.intro}
              </p>
              <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 min-[900px]:grid min-[900px]:grid-cols-6 min-[900px]:overflow-visible min-[900px]:pb-0">
                {zt.flows.onboarding.screens.map((s) => (
                  <figure
                    key={s.num}
                    className="shrink-0 w-[210px] snap-start min-[900px]:w-full flex flex-col items-center"
                  >
                    <img
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      loading="lazy"
                      className="w-full max-w-[320px] h-auto block"
                    />
                    <figcaption
                      className="mt-3 font-mono-label text-xs uppercase tracking-wider"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {s.num}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Sign-up & identity verification */}
            <div className="pt-12 border-t" style={{ borderColor: 'var(--border)' }}>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-2">
                {zt.flows.signupVerify.title}
              </h3>
              <p
                className="text-sm sm:text-base mb-8 max-w-[65ch]"
                style={{ color: 'var(--fg-muted)' }}
              >
                {zt.flows.signupVerify.intro}
              </p>
              <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 min-[900px]:grid min-[900px]:grid-cols-5 min-[900px]:overflow-visible min-[900px]:pb-0">
                {zt.flows.signupVerify.screens.map((s) => (
                  <figure
                    key={s.num}
                    className="shrink-0 w-[210px] snap-start min-[900px]:w-full flex flex-col items-center"
                  >
                    <img
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      loading="lazy"
                      className="w-full max-w-[320px] h-auto block"
                    />
                    <figcaption
                      className="mt-3 font-mono-label text-xs uppercase tracking-wider"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {s.num}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Help & alerts */}
            <div className="pt-12 border-t" style={{ borderColor: 'var(--border)' }}>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-2">
                {zt.flows.helpAlerts.title}
              </h3>
              <p
                className="text-sm sm:text-base mb-8 max-w-[65ch]"
                style={{ color: 'var(--fg-muted)' }}
              >
                {zt.flows.helpAlerts.intro}
              </p>
              <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 min-[900px]:grid min-[900px]:grid-cols-3 min-[900px]:gap-10 min-[900px]:overflow-visible min-[900px]:pb-0">
                {zt.flows.helpAlerts.screens.map((s) => (
                  <figure
                    key={s.num}
                    className="shrink-0 w-[240px] snap-start min-[900px]:w-full flex flex-col items-center"
                  >
                    <img
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      loading="lazy"
                      className="w-full max-w-[320px] h-auto block"
                    />
                    <figcaption
                      className="mt-3 font-mono-label text-xs uppercase tracking-wider"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {s.num}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. EDGE STATES */}
        <section
          data-zt-reveal
          className="py-16 sm:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-4">
              <span
                className="font-mono-label text-xs uppercase tracking-wider block mb-3"
                style={{ color: 'var(--fg-muted)' }}
              >
                Edge states
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Clear recovery states
              </h2>
              <p
                className="text-base sm:text-lg leading-relaxed max-w-[60ch]"
                style={{ color: 'var(--fg-muted)' }}
              >
                {zt.edgeStates.intro}
              </p>
            </div>

            <div className="lg:col-span-8 flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:gap-10 min-[900px]:overflow-visible min-[900px]:pb-0">
              {zt.edgeStates.screens.map((s) => (
                <figure
                  key={s.src}
                  className="shrink-0 w-[240px] snap-center min-[900px]:w-full flex justify-center"
                >
                  <img
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    loading="lazy"
                    className="w-full max-w-[320px] h-auto block"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 11. DESIGN SYSTEM */}
        <section
          data-zt-reveal
          className="py-16 sm:py-24 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-3"
            style={{ color: 'var(--fg-muted)' }}
          >
            {zt.designSystem.heading}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-12">
            Logo, colors &amp; type
          </h2>

          {/* Logo tiles */}
          <div className="mb-12">
            <h3
              className="font-mono-label text-xs uppercase tracking-wider mb-4"
              style={{ color: 'var(--fg-muted)' }}
            >
              Logo
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
              <div
                className="h-32 rounded-[16px] border flex items-center justify-center p-6"
                style={{ backgroundColor: '#FFFFFF', borderColor: 'var(--border)' }}
              >
                <img
                  src={zt.designSystem.logoSrc}
                  alt="ZenTrade logo on white background"
                  width={180}
                  height={48}
                  loading="lazy"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div
                className="h-32 rounded-[16px] border flex items-center justify-center p-6"
                style={{ backgroundColor: '#04090F', borderColor: 'rgba(255,255,255,0.14)' }}
              >
                <img
                  src={zt.designSystem.logoSrc}
                  alt="ZenTrade logo on dark #04090F background"
                  width={180}
                  height={48}
                  loading="lazy"
                  className="h-10 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Flat rectangular color swatches */}
          <div className="mb-14">
            <h3
              className="font-mono-label text-xs uppercase tracking-wider mb-4"
              style={{ color: 'var(--fg-muted)' }}
            >
              Colors
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {zt.designSystem.swatches.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="p-4 h-28 flex flex-col justify-between border"
                  style={{
                    backgroundColor: swatch.hex,
                    color: swatch.lightText ? '#FFFFFF' : '#1E1E1E',
                    borderColor: swatch.lightText
                      ? 'rgba(255, 255, 255, 0.12)'
                      : 'rgba(11, 11, 10, 0.14)',
                  }}
                >
                  <span className="font-mono-label text-xs uppercase tracking-wider">
                    {swatch.hex}
                  </span>
                  <span className="text-sm font-medium">{swatch.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Inter Type Scale */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <h3
                className="font-mono-label text-xs uppercase tracking-wider mb-4"
                style={{ color: 'var(--fg-muted)' }}
              >
                Type
              </h3>
              <p
                className="text-7xl sm:text-8xl lg:text-9xl font-bold tracking-tight leading-none"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Aa
              </p>
              <p
                className="mt-4 font-mono-label text-xs uppercase tracking-wider"
                style={{ color: 'var(--fg-muted)' }}
              >
                {zt.designSystem.fontName}
              </p>
            </div>

            <div className="lg:col-span-8 border-t" style={{ borderColor: 'var(--border)' }}>
              {zt.designSystem.typeScale.map((row) => (
                <div
                  key={row.role}
                  className="py-5 border-b flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  style={{ borderColor: 'var(--border)', fontFamily: "'Inter', sans-serif" }}
                >
                  <div>
                    <span
                      className="font-mono-label text-[11px] uppercase tracking-wider block mb-1"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {row.role}
                    </span>
                    <p
                      className="leading-snug"
                      style={{
                        fontSize: row.size,
                        fontWeight: row.role === 'Display' ? 700 : row.role === 'Heading' ? 600 : row.role === 'Caption' ? 500 : 400,
                      }}
                    >
                      {row.sample}
                    </p>
                  </div>
                  <span
                    className="font-mono-label text-xs shrink-0"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {row.size} &middot; {row.weight}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12. OUTCOME & NEXT STEPS */}
        <section
          data-zt-reveal
          className="py-16 sm:py-24 border-b grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="lg:col-span-5">
            <span
              className="font-mono-label text-xs uppercase tracking-wider block mb-3"
              style={{ color: 'var(--fg-muted)' }}
            >
              Outcome &amp; next steps
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              What this solves &amp; what comes next
            </h2>
            <p
              className="text-base sm:text-lg leading-relaxed max-w-[60ch]"
              style={{ color: 'var(--fg-muted)' }}
            >
              {zt.outcome.summary}
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3
              className="font-mono-label text-xs uppercase tracking-wider mb-4"
              style={{ color: 'var(--fg-muted)' }}
            >
              Next steps
            </h3>
            <ul className="border-t" style={{ borderColor: 'var(--border)' }}>
              {zt.outcome.nextSteps.map((step, idx) => (
                <li
                  key={step}
                  className="py-4 border-b flex items-baseline gap-4 text-base sm:text-lg"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <span
                    className="font-mono-label text-xs shrink-0 font-semibold"
                    style={{ color: '#5A4DFF' }}
                  >
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 13. NEXT PROJECT */}
        <section className="pt-12 sm:pt-16">
          <NextProjectBlock currentSlug={project.slug} />
        </section>
      </div>
    </article>
  );
};

const ZumloCaseStudy: React.FC<{ project: (typeof studioData.projects)[number] }> = ({
  project,
}) => {
  const { navigateWithWipe } = usePageTransition();
  const data = studioData.zumloCaseStudy;
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Zumlo 2.0 — RASH Studio';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const reveals = page.querySelectorAll<HTMLElement>('[data-zumlo-reveal]');
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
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
  }, []);

  return (
    <article ref={pageRef} className="pb-20">
      {/* 1. HERO — pure page bg with #EDE7DE tint strictly inside the rounded hero card */}
      <header
        className="pt-28 sm:pt-32 pb-10 sm:pb-14"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}
      >
        <div className="container-rash">
          <button
            type="button"
            onClick={() => navigateWithWipe('/work')}
            data-cursor="pointer"
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono-label text-xs uppercase tracking-wider mb-6 transition-colors hover:bg-[var(--border)] focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--fg)',
              outlineColor: 'var(--focus-ring)',
            }}
          >
            <ArrowLeft size={14} />
            Back to Work
          </button>

          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-3"
            style={{ color: 'var(--fg-muted)' }}
          >
            {project.year} &middot; Client Case Study &middot; Mobile App
          </span>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]">
            {data.hero.title}
          </h1>

          <p
            className="mt-4 text-lg sm:text-xl lg:text-2xl leading-relaxed max-w-[60ch]"
            style={{ color: 'var(--fg-muted)' }}
          >
            {data.hero.subline}
          </p>

          <dl
            className="mt-6 pt-5 border-t flex flex-wrap gap-x-8 gap-y-3"
            style={{ borderColor: 'var(--border)' }}
          >
            {data.hero.meta.map((item) => (
              <div key={item.label} className="flex items-baseline gap-2">
                <dt
                  className="font-mono-label text-xs uppercase tracking-wider"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {item.label}
                </dt>
                <dd className="text-sm sm:text-base font-medium" style={{ color: 'var(--fg)' }}>
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Rounded hero card keeping #EDE7DE tint strictly inside */}
        <div className="mt-8 sm:mt-10 w-full overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-0 sm:px-[var(--gutter)]">
            <div
              className="w-full aspect-[2880/1370] sm:rounded-[24px] overflow-hidden border"
              style={{ backgroundColor: '#EDE7DE', borderColor: 'var(--border-subtle)' }}
            >
              <picture className="block w-full h-full">
                <source
                  srcSet={`${data.hero.cover1440} 1440w, ${data.hero.cover} 2880w`}
                  sizes="(max-width: 1440px) 100vw, 1440px"
                  type="image/png"
                />
                <img
                  src={data.hero.cover}
                  alt={data.hero.coverAlt}
                  width={2880}
                  height={1370}
                  loading="eager"
                  fetchPriority="high"
                  style={{ viewTransitionName: `${project.slug}-cover` }}
                  className="w-full h-full object-cover object-center"
                />
              </picture>
            </div>
          </div>
        </div>
      </header>

      {/* 2. THE IDEA */}
      <section
        data-zumlo-reveal
        className="container-rash py-16 sm:py-24 border-b grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="lg:col-span-4">
          <span
            className="font-mono-label text-xs uppercase tracking-wider block"
            style={{ color: 'var(--fg-muted)' }}
          >
            {data.idea.eyebrow}
          </span>
        </div>
        <div className="lg:col-span-8">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] mb-5">
            {data.idea.heading}
          </h2>
          <p
            className="text-lg sm:text-xl leading-relaxed max-w-[60ch]"
            style={{ color: 'var(--fg-muted)' }}
          >
            {data.idea.body}
          </p>
        </div>
      </section>

      {/* 3–6. COMPOSITE FEATURE SECTIONS */}
      {data.composites.map((item) => {
        const isDarkBand = Boolean(item.bandBg);
        const textColor = item.bandText ?? 'var(--fg)';
        const mutedColor = isDarkBand ? 'rgba(255, 255, 255, 0.72)' : 'var(--fg-muted)';
        const borderColor = isDarkBand ? 'rgba(255, 255, 255, 0.14)' : 'var(--border)';

        return (
          <section
            key={item.eyebrow}
            data-zumlo-reveal
            className="py-16 sm:py-24 border-b"
            style={{
              backgroundColor: item.bandBg ?? 'transparent',
              color: textColor,
              borderColor,
            }}
          >
            <div className="container-rash">
              <div className="max-w-3xl mb-8 sm:mb-10">
                <span
                  className="font-mono-label text-xs uppercase tracking-wider block mb-3"
                  style={{ color: mutedColor }}
                >
                  {item.eyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.06]">
                  {item.heading}
                </h2>
              </div>

              <figure>
                <div
                  className="w-full rounded-[20px] sm:rounded-[28px] overflow-hidden border"
                  style={{
                    aspectRatio: `${item.width} / ${item.height}`,
                    borderColor: isDarkBand ? 'rgba(255, 255, 255, 0.12)' : 'var(--border-subtle)',
                  }}
                >
                  <picture className="block w-full h-full">
                    <source
                      srcSet={`${item.src1440} 1440w, ${item.src} 2880w`}
                      sizes="(max-width: 1440px) 100vw, 1344px"
                      type="image/png"
                    />
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </picture>
                </div>
                <figcaption
                  className="mt-4 text-sm sm:text-base max-w-[65ch]"
                  style={{ color: mutedColor }}
                >
                  {item.caption}
                </figcaption>
              </figure>
            </div>
          </section>
        );
      })}

      {/* 7. SCREENS — Horizontal scroll of 5 phone screens in CSS 44px frames */}
      <section
        data-zumlo-reveal
        className="py-16 sm:py-24 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="container-rash mb-8 sm:mb-10">
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-3"
            style={{ color: 'var(--fg-muted)' }}
          >
            {data.screens.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {data.screens.heading}
          </h2>
        </div>

        <div
          className="overflow-x-auto pb-4 px-[var(--gutter)] snap-x snap-mandatory"
          style={{ scrollbarWidth: 'thin' }}
        >
          <div className="flex gap-6 sm:gap-8 w-max max-w-none pr-[var(--gutter)]">
            {data.screens.items.map((screen) => (
              <figure key={screen.src} className="w-[240px] sm:w-[270px] shrink-0 snap-start">
                <div
                  className="rounded-[44px] p-2 border bg-[#0B0B0A] shadow-sm overflow-hidden"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="rounded-[36px] overflow-hidden bg-[#0B0B0A]">
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      loading="lazy"
                      className="block w-full h-auto"
                    />
                  </div>
                </div>
                <figcaption
                  className="mt-3 text-center font-mono-label text-xs uppercase tracking-wider"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {screen.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. COLOUR SYSTEM */}
      <section
        data-zumlo-reveal
        className="container-rash py-16 sm:py-24 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="max-w-3xl mb-10">
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-3"
            style={{ color: 'var(--fg-muted)' }}
          >
            {data.colourSystem.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {data.colourSystem.heading}
          </h2>
        </div>

        <div
          className="w-full rounded-[20px] sm:rounded-[28px] overflow-hidden border mb-10"
          style={{ borderColor: 'var(--border)', aspectRatio: '2880 / 1440' }}
        >
          <picture className="block w-full h-full">
            <source
              srcSet={`${data.colourSystem.paletteImage1440} 1440w, ${data.colourSystem.paletteImage} 2880w`}
              sizes="(max-width: 1440px) 100vw, 1344px"
              type="image/png"
            />
            <img
              src={data.colourSystem.paletteImage}
              alt={data.colourSystem.paletteAlt}
              width={2880}
              height={1440}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </picture>
        </div>

        <div className="mb-8">
          <h3
            className="font-mono-label text-xs uppercase tracking-wider mb-4"
            style={{ color: 'var(--fg-muted)' }}
          >
            Primary palette
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {data.colourSystem.primary.map((swatch) => (
              <div
                key={swatch.hex}
                className="rounded-[16px] overflow-hidden border"
                style={{ borderColor: 'var(--border)' }}
              >
                <div
                  className="h-24 w-full"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <div className="p-3" style={{ backgroundColor: 'var(--bg-card)' }}>
                  <p className="text-sm font-semibold leading-tight">{swatch.name}</p>
                  <p
                    className="font-mono-label text-xs mt-1 uppercase"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {swatch.hex}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3
            className="font-mono-label text-xs uppercase tracking-wider mb-4"
            style={{ color: 'var(--fg-muted)' }}
          >
            Accents
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {data.colourSystem.accents.map((swatch) => (
              <div
                key={swatch.hex}
                className="rounded-[16px] overflow-hidden border"
                style={{ borderColor: 'var(--border)' }}
              >
                <div
                  className="h-16 w-full"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <div className="p-3" style={{ backgroundColor: 'var(--bg-card)' }}>
                  <p className="text-sm font-semibold leading-tight">{swatch.name}</p>
                  <p
                    className="font-mono-label text-xs mt-1 uppercase"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {swatch.hex}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PRIVACY NOTE & NEXT PROJECT */}
      <div className="container-rash pt-12 sm:pt-16">
        <p
          className="font-mono-label text-xs uppercase tracking-wider mb-10 sm:mb-12"
          style={{ color: 'var(--fg-muted)' }}
        >
          {data.privacyNote}
        </p>

        <NextProjectBlock currentSlug={project.slug} />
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
  if (project.slug === 'zumlo') {
    return <ZumloCaseStudy project={project} />;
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
