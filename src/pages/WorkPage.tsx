import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData, type ProjectItem } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';

function getProjectType(project: ProjectItem): string {
  return project.type ?? (project.isConcept ? 'Concept' : 'Client');
}

function getMonoMetaLine(project: ProjectItem): string {
  const year = project.year;
  if (project.slug === 'zumlo' && project.tags) {
    return [year, ...project.tags.map((t) => t.toUpperCase())].join(' · ');
  }
  if (project.slug === 'manzil') return '2026 · CONCEPT · BRAND + PRODUCT + WEB';
  if (project.slug === 'jal') return '2026 · CONCEPT · BRAND + WEBGL';
  if (project.slug === 'ukalo') return '2026 · CONCEPT · BRAND + WEBGL';
  const typeLabel = getProjectType(project).toUpperCase();
  const primaryCat =
    project.categories.find((c) => c.toLowerCase() !== 'concept')?.toUpperCase() ?? '';
  return [year, typeLabel, primaryCat].filter(Boolean).join(' · ');
}

export const WorkPage: React.FC = () => {
  const { navigateWithWipe, navigateWithCrossfade } = usePageTransition();
  const pageRef = useRef<HTMLDivElement>(null);

  const projects = studioData.projects;

  // Header entrance + Closing CTA reveal (runs once on mount)
  useEffect(() => {
    const root = pageRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = root.querySelector<HTMLElement>('[data-work-eyebrow]');
      const headerLines = root.querySelectorAll<HTMLElement>('[data-work-header-line]');
      const headerRight = root.querySelector<HTMLElement>('[data-work-header-right]');
      const ctaLines = root.querySelectorAll<HTMLElement>('[data-cta-line]');
      const ctaBtn = root.querySelector<HTMLElement>('[data-cta-btn]');
      const ctaEl = root.querySelector<HTMLElement>('[data-work-cta]');

      if (eyebrow) {
        gsap.fromTo(
          eyebrow,
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: 'power3.out', clearProps: 'opacity' }
        );
      }

      if (headerLines.length > 0) {
        gsap.fromTo(
          headerLines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      if (headerRight) {
        gsap.fromTo(
          headerRight,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay: 0.15,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      if (ctaEl && ctaLines.length > 0) {
        gsap.fromTo(
          ctaLines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: ctaEl, start: 'top 75%', once: true },
          }
        );
      }
      if (ctaEl && ctaBtn) {
        gsap.fromTo(
          ctaBtn,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.2,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: ctaEl, start: 'top 75%', once: true },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const openProject = (project: ProjectItem) => {
    navigateWithCrossfade(`/work/${project.slug}`);
  };

  const countLabel = `${String(projects.length).padStart(2, '0')} ${
    projects.length === 1 ? 'PROJECT' : 'PROJECTS'
  }`;

  return (
    <div ref={pageRef} className="pt-28 sm:pt-36">
      {/* 1. Editorial Page Header */}
      <div className="container-rash pb-12 sm:pb-16">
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
            >
              {countLabel}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Stacked Full-Width Project Rows */}
      <div className="container-rash pb-20 sm:pb-28 flex flex-col gap-20 sm:gap-28">
        {projects.map((project, idx) => {
          const monoMeta = getMonoMetaLine(project);
          const imgSrc = project.workCover ?? project.coverFallback ?? project.cover;
          const imgAlt = project.workCoverAlt ?? project.coverAlt ?? project.title;

          return (
            <a
              key={project.slug}
              href={`/work/${project.slug}`}
              onClick={(e) => {
                e.preventDefault();
                openProject(project);
              }}
              aria-label={`Open ${project.title} case study`}
              className="group block rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            >
              {/* Full container width 2880:1370 image */}
              <div
                className="w-full aspect-[2880/1370] rounded-[20px] overflow-hidden border"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <picture className="block w-full h-full">
                  {project.coverSrcSet && (
                    <source
                      srcSet={project.coverSrcSet}
                      sizes="(min-width: 1440px) 1360px, 94vw"
                      type="image/webp"
                    />
                  )}
                  <img
                    src={imgSrc}
                    alt={imgAlt}
                    width={2880}
                    height={1370}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    style={{ viewTransitionName: `${project.slug}-cover` }}
                    className="w-full h-full object-cover object-center motion-safe:transition-transform motion-safe:duration-[400ms] motion-safe:ease-out motion-safe:group-hover:scale-[1.02] motion-safe:group-focus-visible:scale-[1.02] motion-reduce:transition-none"
                  />
                </picture>
              </div>

              {/* Single row below image: Left (Title + Meta + Outcome), Right (Arrow) */}
              <div className="mt-5 sm:mt-6 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
                    {project.title}
                  </h2>
                  <p
                    className="mt-1.5 font-mono-label text-xs uppercase tracking-[0.04em] opacity-75"
                    style={{ color: 'var(--fg)' }}
                  >
                    {monoMeta}
                  </p>
                  {project.workOutcome && (
                    <p
                      className="mt-2.5 type-body leading-relaxed"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {project.workOutcome}
                    </p>
                  )}
                </div>

                <span
                  aria-hidden="true"
                  className="relative h-12 w-12 rounded-full flex items-center justify-center shrink-0 overflow-hidden bg-[var(--fg)] text-[var(--bg)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)] group-focus-visible:bg-[var(--accent)] group-focus-visible:text-[var(--accent-fg)]"
                >
                  <ArrowUpRight
                    size={19}
                    className="motion-safe:transition-all motion-safe:duration-[400ms] motion-safe:ease-out motion-safe:group-hover:translate-x-5 motion-safe:group-hover:-translate-y-5 motion-safe:group-hover:opacity-0"
                  />
                  <ArrowUpRight
                    size={19}
                    className="motion-reduce:hidden absolute -translate-x-5 translate-y-5 opacity-0 transition-all duration-[400ms] ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                  />
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {/* 3. Closing CTA */}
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
