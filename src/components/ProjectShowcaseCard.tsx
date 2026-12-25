import React, { useEffect, useMemo, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';

export interface ShowcaseTheme {
  bg: string;
  fg: string;
}

const SHOWCASE_THEMES: Record<string, ShowcaseTheme> = {
  blushbook: {
    bg: '#EFE7DA',
    fg: '#161514',
  },
  zentrade: {
    bg: '#0A1B4D',
    fg: '#FFFFFF',
  },
  aasan: {
    bg: '#1A1208',
    fg: '#FFFFFF',
  },
  zumlo: {
    bg: '#043A4E',
    fg: '#FFFFFF',
  },
  manzil: {
    bg: '#1D5A49',
    fg: '#F3E6CF',
  },
  jal: {
    bg: '#0C0B0A',
    fg: '#ECE7DC',
  },
};

export function getShowcaseTheme(project: ProjectItem): ShowcaseTheme {
  const fallback = SHOWCASE_THEMES[project.slug] ?? SHOWCASE_THEMES.zentrade;
  return {
    bg: project.barColor ?? fallback.bg,
    fg: project.barText ?? fallback.fg,
  };
}

function getCategoryCentre(project: ProjectItem): string {
  if (project.slug === 'blushbook') return 'PHOTOBOOKS';
  if (project.slug === 'zentrade') return 'TRADING APP';
  if (project.slug === 'zumlo') return 'MOBILE APP · UI/UX';
  if (project.slug === 'manzil') return 'PRODUCT + BRAND';
  if (project.slug === 'jal') return 'BRAND + INTERACTIVE';
  const primaryCat =
    project.categories.find((c) => c.toLowerCase() !== 'concept')?.toUpperCase() ?? '';
  return primaryCat;
}

function getTypeRight(project: ProjectItem): string {
  if (project.slug === 'zumlo') return 'WELLNESS';
  if (project.slug === 'manzil' || project.slug === 'jal') return 'SELF-INITIATED CONCEPT';
  return (project.type ?? (project.isConcept ? 'Concept' : 'Client')).toUpperCase();
}

interface ProjectShowcaseCardProps {
  project: ProjectItem;
  index: number;
  totalCount: number;
  onOpen: (project: ProjectItem) => void;
  mediaDataAttr?: 'data-work-media' | 'data-panel-media';
  titleDataAttr?: 'data-work-title' | 'data-panel-title';
  panelDataAttr?: 'data-work-panel' | 'data-work-stack-panel';
  fullBleed?: boolean;
  showIndexBadge?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const ProjectShowcaseCard: React.FC<ProjectShowcaseCardProps> = ({
  project,
  index,
  totalCount,
  onOpen,
  mediaDataAttr = 'data-work-media',
  titleDataAttr = 'data-work-title',
  panelDataAttr = 'data-work-panel',
  fullBleed = true,
  showIndexBadge = false,
  className = '',
  style,
}) => {
  const theme = getShowcaseTheme(project);
  const isLightBar = theme.fg.toUpperCase() !== '#FFFFFF';
  const defaultBorder = isLightBar ? 'rgba(22, 21, 20, 0.42)' : 'rgba(255, 255, 255, 0.6)';
  const isZenTrade = project.slug === 'zentrade';
  const categoryLabel = getCategoryCentre(project);
  const typeLabel = getTypeRight(project);

  const cardRef = useRef<HTMLAnchorElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const letterTrackRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const arrowCircleRef = useRef<HTMLSpanElement>(null);
  const arrowPrimaryRef = useRef<SVGSVGElement>(null);
  const arrowCloneRef = useRef<SVGSVGElement>(null);

  const chars = useMemo(() => Array.from(project.title), [project.title]);

  useEffect(() => {
    const card = cardRef.current;
    const titleEl = titleRef.current;
    const circle = arrowCircleRef.current;
    if (!card || prefersReducedMotion()) return;

    const noHover = window.matchMedia('(hover: none)').matches;
    const tracks = letterTrackRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );
    const arrow1 = arrowPrimaryRef.current;
    const arrow2 = arrowCloneRef.current;

    let isTitleHovered = false;
    let isArrowHovered = false;
    let isFocusVisible = false;

    const playTitleEnter = () => {
      if (!tracks.length) return;
      gsap.killTweensOf(tracks);
      gsap.set(tracks, { yPercent: 0 });
      gsap.to(tracks, {
        yPercent: -100,
        duration: 0.55,
        ease: 'expo.out',
        stagger: 0.03,
        overwrite: true,
      });
    };

    const playTitleLeave = () => {
      if (!tracks.length) return;
      gsap.killTweensOf(tracks);
      gsap.set(tracks, { yPercent: 0 });
      gsap.to(tracks, {
        yPercent: -100,
        duration: 0.55,
        ease: 'expo.out',
        stagger: 0.03,
        overwrite: true,
        onComplete: () => {
          gsap.set(tracks, { yPercent: 0 });
        },
      });
    };

    const playArrowEnter = () => {
      if (circle) {
        gsap.to(circle, {
          backgroundColor: theme.fg,
          borderColor: theme.fg,
          color: theme.bg,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: true,
        });
      }
      if (arrow1 && arrow2) {
        gsap.killTweensOf([arrow1, arrow2]);
        gsap.to(arrow1, {
          x: 14,
          y: -14,
          opacity: 0,
          duration: 0.4,
          ease: 'power3.out',
          overwrite: true,
        });
        gsap.fromTo(
          arrow2,
          { x: -14, y: 14, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: 'power3.out',
            overwrite: true,
          }
        );
      }
    };

    const playArrowLeave = () => {
      if (circle) {
        gsap.to(circle, {
          backgroundColor: 'transparent',
          borderColor: defaultBorder,
          color: theme.fg,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: true,
        });
      }
      if (arrow1 && arrow2) {
        gsap.killTweensOf([arrow1, arrow2]);
        gsap.to(arrow2, {
          x: 14,
          y: -14,
          opacity: 0,
          duration: 0.4,
          ease: 'power3.out',
          overwrite: true,
        });
        gsap.fromTo(
          arrow1,
          { x: -14, y: 14, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: 'power3.out',
            overwrite: true,
          }
        );
      }
    };

    const onTitleEnter = () => {
      if (noHover) return;
      isTitleHovered = true;
      if (!isFocusVisible) playTitleEnter();
    };
    const onTitleLeave = () => {
      if (noHover) return;
      isTitleHovered = false;
      if (!isFocusVisible) playTitleLeave();
    };
    const onArrowEnter = () => {
      if (noHover) return;
      isArrowHovered = true;
      if (!isFocusVisible) playArrowEnter();
    };
    const onArrowLeave = () => {
      if (noHover) return;
      isArrowHovered = false;
      if (!isFocusVisible) playArrowLeave();
    };
    const onFocusIn = () => {
      if (!card.matches(':focus-visible')) return;
      isFocusVisible = true;
      if (!isTitleHovered) playTitleEnter();
      if (!isArrowHovered) playArrowEnter();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (card.contains(e.relatedTarget as Node)) return;
      if (!isFocusVisible) return;
      isFocusVisible = false;
      if (!isTitleHovered) playTitleLeave();
      if (!isArrowHovered) playArrowLeave();
    };

    titleEl?.addEventListener('pointerenter', onTitleEnter);
    titleEl?.addEventListener('pointerleave', onTitleLeave);
    circle?.addEventListener('pointerenter', onArrowEnter);
    circle?.addEventListener('pointerleave', onArrowLeave);
    card.addEventListener('focusin', onFocusIn);
    card.addEventListener('focusout', onFocusOut);

    return () => {
      titleEl?.removeEventListener('pointerenter', onTitleEnter);
      titleEl?.removeEventListener('pointerleave', onTitleLeave);
      circle?.removeEventListener('pointerenter', onArrowEnter);
      circle?.removeEventListener('pointerleave', onArrowLeave);
      card.removeEventListener('focusin', onFocusIn);
      card.removeEventListener('focusout', onFocusOut);
      gsap.killTweensOf([...tracks, circle, arrow1, arrow2].filter(Boolean));
    };
  }, [theme.bg, theme.fg, defaultBorder]);

  const panelAttr = { [panelDataAttr]: '' };
  const mediaAttr = { [mediaDataAttr]: '' };
  const titleAttr = { [titleDataAttr]: '' };

  const radiusClass = fullBleed
    ? 'rounded-[24px] motion-safe:min-[900px]:rounded-none'
    : 'rounded-[32px]';

  const indexLabel = `${String(index + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`;

  return (
    <a
      ref={cardRef}
      href={`/work/${project.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onOpen(project);
      }}
      aria-label={`Open ${project.title} case study`}
      {...panelAttr}
      className={`group flex flex-col w-full ${radiusClass} overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
      style={{
        backgroundColor: 'transparent',
        color: theme.fg,
        border: 'none',
        boxShadow: 'none',
        outlineColor: 'var(--focus-ring)',
        ...style,
      }}
    >
      {/* Continuous Image Area */}
      <div
        data-cursor="view"
        className="relative w-full aspect-[4/3] motion-safe:min-[900px]:aspect-auto motion-safe:min-[900px]:flex-1 motion-safe:min-[900px]:min-h-0 overflow-hidden shrink-0"
        style={{ backgroundColor: 'transparent', border: 'none', boxShadow: 'none' }}
      >
        {showIndexBadge && (
          <span
            aria-hidden="true"
            className="hidden min-[900px]:inline-block absolute top-[20px] right-[20px] z-10 text-[12px] leading-none font-medium tracking-wider text-white bg-black/62 px-2.5 py-1.5 rounded-full pointer-events-none select-none"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            {indexLabel}
          </span>
        )}

        <div {...mediaAttr} className="w-full h-full">
          {project.homeCover ? (
            <img
              src={project.homeCover}
              alt={project.coverAlt ?? project.title}
              width={project.homeCoverWidth}
              height={project.homeCoverHeight}
              loading="lazy"
              style={{
                objectPosition: '50% 50%',
                viewTransitionName: `${project.slug}-cover`,
              }}
              className="w-full h-full object-cover"
            />
          ) : (
            <picture className="block w-full h-full">
              {(project.coverSrcSet || project.cover) && (
                <source
                  srcSet={project.coverSrcSet ?? project.cover}
                  sizes="(min-width: 900px) 82vw, 100vw"
                  type="image/webp"
                />
              )}
              <img
                src={project.coverFallback ?? project.cover}
                alt={project.coverAlt ?? project.title}
                width={project.coverWidth}
                height={project.coverHeight}
                loading="lazy"
                style={{
                  objectPosition: isZenTrade ? 'center 40%' : '50% 50%',
                  viewTransitionName: `${project.slug}-cover`,
                }}
                className="w-full h-full object-cover"
              />
            </picture>
          )}
        </div>
      </div>

      {/* Editorial Caption Bar */}
      <div
        className="w-full motion-safe:min-[900px]:min-h-[clamp(124px,15svh,158px)] motion-safe:min-[900px]:shrink-0 px-5 py-4 sm:px-8 min-[900px]:pt-4 min-[900px]:px-[40px] min-[900px]:pb-5 flex flex-col justify-between gap-2.5 overflow-hidden"
        style={{
          backgroundColor: theme.bg,
          color: theme.fg,
          fontFamily: "'Instrument Sans', sans-serif",
        }}
      >
        {/* Top Meta Row */}
        <div className="flex flex-col gap-2 sm:grid sm:grid-cols-3 sm:items-center w-full sm:gap-4">
          <div className="sm:justify-self-start">
            <span
              className="inline-block font-medium text-[13px] sm:text-[16px] leading-none"
              style={{
                border: `1px solid ${defaultBorder}`,
                padding: '5px 10px',
              }}
            >
              {project.year}
            </span>
          </div>

          {/* Mobile (<= 640px): wrapped tags row with zero truncation */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:hidden">
            {project.slug === 'zumlo' && project.tags ? (
              project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-medium text-[13px] uppercase tracking-[0.02em] leading-snug"
                >
                  {tag}
                </span>
              ))
            ) : (
              <>
                <span className="font-medium text-[13px] uppercase tracking-[0.02em] leading-snug">
                  {categoryLabel}
                </span>
                <span className="font-medium text-[13px] uppercase tracking-[0.02em] leading-snug">
                  {typeLabel}
                </span>
              </>
            )}
          </div>

          {/* Desktop (> 640px): unchanged 3-column meta row */}
          <span className="hidden sm:inline text-center font-medium text-[16px] uppercase tracking-[0.02em] leading-none truncate">
            {categoryLabel}
          </span>

          <span className="hidden sm:inline text-right font-medium text-[16px] uppercase tracking-[0.02em] leading-none truncate">
            {typeLabel}
          </span>
        </div>

        {/* Bottom Row: Letter-roll Title + Clipped Arrow */}
        <div className="flex items-end justify-between gap-6">
          <div className="min-w-0">
            <h2
              ref={titleRef}
              {...titleAttr}
              aria-label={project.title}
              className="inline-block w-fit font-normal uppercase leading-[0.95] tracking-[-0.02em] whitespace-nowrap text-[clamp(34px,8.5vw,52px)] sm:text-[clamp(40px,5.2vw,84px)]"
              style={{
                color: theme.fg,
                fontFamily: "'Instrument Sans', sans-serif",
                fontKerning: 'normal',
                textRendering: 'optimizeLegibility',
              }}
            >
              {chars.map((ch, i) => {
                const display = ch === ' ' ? '\u00A0' : ch;
                return (
                  <span
                    key={i}
                    aria-hidden="true"
                    className="relative inline-block overflow-hidden align-top leading-[0.95]"
                  >
                    <span
                      ref={(el) => {
                        letterTrackRefs.current[i] = el;
                      }}
                      className="block relative"
                    >
                      <span className="block">{display}</span>
                      <span className="block absolute left-0 top-full w-full">{display}</span>
                    </span>
                  </span>
                );
              })}
            </h2>
          </div>

          <div className="shrink-0">
            <span
              ref={arrowCircleRef}
              aria-hidden="true"
              className="relative h-12 w-12 min-[900px]:h-14 min-[900px]:w-14 rounded-full flex items-center justify-center shrink-0 border overflow-hidden"
              style={{
                backgroundColor: 'transparent',
                borderColor: defaultBorder,
                color: theme.fg,
              }}
            >
              <ArrowUpRight ref={arrowPrimaryRef} size={24} strokeWidth={1.75} />
              <ArrowUpRight
                ref={arrowCloneRef}
                size={24}
                strokeWidth={1.75}
                className="absolute opacity-0"
                style={{ transform: 'translate(-14px, 14px)' }}
              />
            </span>
          </div>
        </div>
      </div>
    </a>
  );
};
