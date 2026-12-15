import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { usePageTransition } from '../context/TransitionContext';
import { studioData, type ProjectItem } from '../data/studioData';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/animations';

function toTypeSlug(type: string): string {
  return type.trim().toLowerCase().replace(/\s+/g, '-');
}

function getProjectType(project: ProjectItem): string {
  return project.type ?? (project.isConcept ? 'Concept' : 'Client');
}

function getMonoMetaLine(project: ProjectItem): string {
  const year = project.year;
  const typeLabel = getProjectType(project).toUpperCase();
  const primaryCat =
    project.categories.find((c) => c.toLowerCase() !== 'concept')?.toUpperCase() ?? '';
  return [year, typeLabel, primaryCat].filter(Boolean).join(' · ');
}

export const WorkPage: React.FC = () => {
  const { navigateWithWipe, navigateWithCrossfade } = usePageTransition();
  const [searchParams, setSearchParams] = useSearchParams();
  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isFirstRenderRef = useRef(true);

  const allProjects = studioData.projects;

  // Build filter pills dynamically from distinct `type` values in studioData.ts
  const filterOptions = useMemo(() => {
    const counts = new Map<string, number>();
    allProjects.forEach((p) => {
      const t = getProjectType(p);
      counts.set(t, (counts.get(t) ?? 0) + 1);
    });
    const pills: { key: string; slug: string; label: string; count: number }[] = [
      { key: 'All', slug: 'all', label: `All (${allProjects.length})`, count: allProjects.length },
    ];
    counts.forEach((count, typeName) => {
      pills.push({
        key: typeName,
        slug: toTypeSlug(typeName),
        label: `${typeName} (${count})`,
        count,
      });
    });
    return pills;
  }, [allProjects]);

  const urlTypeParam = searchParams.get('type')?.toLowerCase() ?? 'all';
  const initialActiveType = useMemo(() => {
    const match = filterOptions.find((f) => f.slug === urlTypeParam);
    return match ? match.key : 'All';
  }, [filterOptions, urlTypeParam]);

  const [activeType, setActiveType] = useState<string>(initialActiveType);
  const [isFiltering, setIsFiltering] = useState(false);

  // Keep state synced if URL changes via browser back/forward
  useEffect(() => {
    setActiveType(initialActiveType);
  }, [initialActiveType]);

  const filteredProjects = useMemo(() => {
    if (activeType === 'All') return allProjects;
    return allProjects.filter((p) => getProjectType(p) === activeType);
  }, [allProjects, activeType]);

  // Group filtered projects into 2-cell rows (1-cell if odd last row)
  const rows = useMemo(() => {
    const out: ProjectItem[][] = [];
    for (let i = 0; i < filteredProjects.length; i += 2) {
      out.push(filteredProjects.slice(i, i + 2));
    }
    return out;
  }, [filteredProjects]);

  const handleFilterClick = useCallback(
    (nextKey: string, nextSlug: string) => {
      if (nextKey === activeType || isFiltering) return;

      const updateUrl = () => {
        if (nextKey === 'All') {
          setSearchParams({}, { replace: false });
        } else {
          setSearchParams({ type: nextSlug }, { replace: false });
        }
      };

      if (prefersReducedMotion() || !gridRef.current) {
        setActiveType(nextKey);
        updateUrl();
        return;
      }

      const cells = gridRef.current.querySelectorAll<HTMLElement>('[data-archive-cell]');
      if (!cells.length) {
        setActiveType(nextKey);
        updateUrl();
        return;
      }

      setIsFiltering(true);
      gsap.to(cells, {
        opacity: 0,
        scale: 0.96,
        duration: 0.25,
        ease: 'power3.out',
        onComplete: () => {
          setActiveType(nextKey);
          updateUrl();
          requestAnimationFrame(() => {
            if (!gridRef.current) {
              setIsFiltering(false);
              return;
            }
            const nextCells = gridRef.current.querySelectorAll<HTMLElement>('[data-archive-cell]');
            const mediaMasks = gridRef.current.querySelectorAll<HTMLElement>('[data-archive-mask]');
            const mediaImgs = gridRef.current.querySelectorAll<HTMLElement>('[data-archive-img]');
            const captions = gridRef.current.querySelectorAll<HTMLElement>('[data-archive-caption]');

            gsap.set(mediaMasks, { clearProps: 'clipPath' });
            gsap.set(mediaImgs, { clearProps: 'transform' });
            gsap.set(captions, { clearProps: 'opacity,transform' });

            gsap.fromTo(
              nextCells,
              { opacity: 0, y: 12, scale: 0.98 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.45,
                stagger: 0.06,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                onComplete: () => {
                  setIsFiltering(false);
                  ScrollTrigger.refresh();
                },
              }
            );
          });
        },
      });
    },
    [activeType, isFiltering, setSearchParams]
  );

  // Header entrance + Closing CTA reveal (runs once on mount)
  useEffect(() => {
    const root = pageRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = root.querySelector<HTMLElement>('[data-work-eyebrow]');
      const headerLines = root.querySelectorAll<HTMLElement>('[data-work-header-line]');
      const headerRight = root.querySelector<HTMLElement>('[data-work-header-right]');

      if (eyebrow) {
        gsap.fromTo(eyebrow, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power3.out' });
      }
      if (headerLines.length > 0) {
        gsap.fromTo(
          headerLines,
          { yPercent: 105 },
          { yPercent: 0, duration: 0.9, stagger: 0.06, ease: 'power3.out' }
        );
      }
      if (headerRight) {
        gsap.fromTo(
          headerRight,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.15, ease: 'power3.out' }
        );
      }

      const ctaSection = root.querySelector<HTMLElement>('[data-work-cta]');
      if (ctaSection) {
        const ctaLines = ctaSection.querySelectorAll<HTMLElement>('[data-cta-line]');
        const ctaBtn = ctaSection.querySelector<HTMLElement>('[data-cta-btn]');

        if (ctaLines.length > 0) {
          gsap.fromTo(
            ctaLines,
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.9,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: { trigger: ctaSection, start: 'top 75%', once: true },
            }
          );
        }
        if (ctaBtn) {
          gsap.fromTo(
            ctaBtn,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: 0.2,
              ease: 'power3.out',
              scrollTrigger: { trigger: ctaSection, start: 'top 75%', once: true },
            }
          );
        }
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Scroll-triggered clip-path + scale reveals per row (initial mount)
  useEffect(() => {
    if (!isFirstRenderRef.current) return;
    isFirstRenderRef.current = false;

    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const rowEls = grid.querySelectorAll<HTMLElement>('[data-archive-row]');
      rowEls.forEach((rowEl) => {
        const masks = rowEl.querySelectorAll<HTMLElement>('[data-archive-mask]');
        const imgs = rowEl.querySelectorAll<HTMLElement>('[data-archive-img]');
        const captions = rowEl.querySelectorAll<HTMLElement>('[data-archive-caption]');

        if (masks.length > 0) {
          gsap.fromTo(
            masks,
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)',
              duration: 1.0,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: { trigger: rowEl, start: 'top 82%', once: true },
            }
          );
        }
        if (imgs.length > 0) {
          gsap.fromTo(
            imgs,
            { scale: 1.12 },
            {
              scale: 1,
              duration: 1.0,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: { trigger: rowEl, start: 'top 82%', once: true },
            }
          );
        }
        if (captions.length > 0) {
          gsap.fromTo(
            captions,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: 0.15,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: rowEl, start: 'top 82%', once: true },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, gridRef);

    return () => ctx.revert();
  }, []);

  const openProject = (project: ProjectItem) => {
    navigateWithCrossfade(`/work/${project.slug}`);
  };

  const countLabel = `${String(filteredProjects.length).padStart(2, '0')} ${
    filteredProjects.length === 1 ? 'PROJECT' : 'PROJECTS'
  }`;

  return (
    <div ref={pageRef} className="pt-28 sm:pt-36">
      {/* 1. Editorial Page Header */}
      <div className="container-rash pb-8 sm:pb-10">
        <span
          data-work-eyebrow
          className="font-mono-label text-xs sm:text-[13px] uppercase tracking-wider block mb-3"
          style={{ color: 'var(--fg-muted)' }}
        >
          Selected Archive
        </span>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight leading-[0.98]">
            <span className="block overflow-hidden">
              <span data-work-header-line className="block">
                Work that
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-work-header-line className="block">
                ships.
              </span>
            </span>
          </h1>

          <div data-work-header-right className="max-w-md flex flex-col gap-2 lg:items-end lg:text-right">
            <p className="text-base sm:text-lg" style={{ color: 'var(--fg-muted)' }}>
              Selected work designed and built by our two-person studio.
            </p>
            <span
              className="font-mono-label text-xs uppercase tracking-wider tabular-nums"
              style={{ color: 'var(--fg)' }}
              aria-live="polite"
            >
              {countLabel}
            </span>
          </div>
        </div>

        {/* 2. Filter Row */}
        <div
          role="group"
          aria-label="Filter projects by type"
          className="mt-8 sm:mt-10 flex items-center gap-2.5 overflow-x-auto flex-nowrap whitespace-nowrap -mx-[var(--gutter)] px-[var(--gutter)] pb-2 min-[900px]:mx-0 min-[900px]:px-0 min-[900px]:pb-0 min-[900px]:flex-wrap"
        >
          {filterOptions.map((pill) => {
            const active = activeType === pill.key;
            return (
              <button
                key={pill.key}
                type="button"
                aria-pressed={active}
                data-cursor="pointer"
                onClick={() => handleFilterClick(pill.key, pill.slug)}
                className="rounded-full border px-4 py-2 text-xs sm:text-[13px] font-medium transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
                style={{
                  backgroundColor: active ? 'var(--fg)' : 'transparent',
                  color: active ? 'var(--bg)' : 'var(--fg)',
                  borderColor: active ? 'var(--fg)' : 'var(--border-strong)',
                }}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Asymmetric 12-Column Editorial Grid */}
      <div ref={gridRef} className="container-rash pb-16 sm:pb-24 flex flex-col gap-12 sm:gap-16">
        {rows.map((row, rowIndex) => {
          const isSingle = row.length === 1;
          const reversePair = rowIndex % 2 === 1;

          return (
            <div
              key={row.map((p) => p.slug).join('-')}
              data-archive-row
              className="grid grid-cols-1 min-[900px]:grid-cols-12 gap-6 min-[900px]:gap-6 items-start"
            >
              {row.map((project, cellIndex) => {
                const isPortraitSlot = !isSingle && (reversePair ? cellIndex === 1 : cellIndex === 0);

                const colClass = isSingle
                  ? 'min-[900px]:col-span-7'
                  : isPortraitSlot
                  ? 'min-[900px]:col-span-5'
                  : 'min-[900px]:col-span-7';

                const aspectClass =
                  'aspect-[4/3] min-[900px]:aspect-auto min-[900px]:h-[clamp(340px,36vw,560px)]';

                const sizesAttr = isPortraitSlot
                  ? '(min-width: 900px) 38vw, 94vw'
                  : '(min-width: 900px) 55vw, 94vw';

                const monoMeta = getMonoMetaLine(project);

                return (
                  <div key={project.slug} data-archive-cell className={colClass}>
                    <a
                      href={`/work/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openProject(project);
                      }}
                      aria-label={`Open ${project.title} case study`}
                      className="group block rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                    >
                      {/* Media box: 20px rounded corners, VIEW cursor only here */}
                      <div
                        data-cursor="view"
                        data-archive-mask
                        className={`w-full ${aspectClass} rounded-[20px] overflow-hidden`}
                        style={{
                          backgroundColor: project.slug === 'zentrade' ? '#141920' : '#F9F2EA',
                        }}
                      >
                        <div data-archive-img className="w-full h-full">
                          <picture className="block w-full h-full">
                            {project.coverSrcSet && (
                              <source
                                srcSet={project.coverSrcSet}
                                sizes={sizesAttr}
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
                                objectPosition: project.coverPosition ?? 'center center',
                                viewTransitionName: `${project.slug}-cover`,
                              }}
                              className="w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-[600ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.03]"
                            />
                          </picture>
                        </div>
                      </div>

                      {/* Caption UNDER each image */}
                      <div
                        data-archive-caption
                        className="mt-4 flex items-start justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <h2
                            className="text-[28px] sm:text-[32px] font-normal tracking-[-0.02em] leading-[1.05]"
                            style={{
                              color: 'var(--fg)',
                              fontFamily: "'Instrument Sans', sans-serif",
                            }}
                          >
                            {project.title}
                          </h2>
                          <p
                            className="mt-[6px] text-xs font-medium uppercase tracking-[0.04em] opacity-75"
                            style={{
                              color: 'var(--fg)',
                              fontFamily: "'Instrument Sans', sans-serif",
                            }}
                          >
                            {monoMeta}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className="relative h-12 w-12 rounded-full flex items-center justify-center shrink-0 overflow-hidden"
                          style={{
                            backgroundColor: 'var(--fg)',
                            color: 'var(--bg)',
                          }}
                        >
                          <ArrowUpRight
                            size={19}
                            className="motion-safe:transition-all motion-safe:duration-[400ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-5 motion-safe:group-hover:-translate-y-5 motion-safe:group-hover:opacity-0"
                          />
                          <ArrowUpRight
                            size={19}
                            className="motion-reduce:hidden absolute -translate-x-5 translate-y-5 opacity-0 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                          />
                        </span>
                      </div>
                    </a>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* 4. Closing CTA */}
      <section
        data-work-cta
        className="py-20 sm:py-28 border-t"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)', borderColor: 'var(--border)' }}
      >
        <div className="container-rash">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="type-display font-bold max-w-4xl">
              <span className="block overflow-hidden">
                <span data-cta-line className="block">
                  Your project
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-cta-line className="block">
                  could be next.
                </span>
              </span>
            </h2>
            <div data-cta-btn className="shrink-0">
              <button
                type="button"
                onClick={() => navigateWithWipe('/contact')}
                data-cursor="pointer"
                className="inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                Let&apos;s talk
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
