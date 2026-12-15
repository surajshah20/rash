import React, { useEffect, useMemo, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData, type ProjectItem } from '../data/studioData';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/animations';
import { ProjectShowcaseCard } from '../components/ProjectShowcaseCard';

export const SelectedWorkSection: React.FC = () => {
  const { navigateWithWipe, navigateWithCrossfade } = usePageTransition();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const featuredProjects = useMemo(
    () => studioData.projects.filter((p) => p.featured !== false),
    []
  );
  const totalCount = featuredProjects.length;

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || totalCount === 0) return;

    const reduced = prefersReducedMotion();
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const trackTween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Scroll-driven media clip-path reveal for cards after the first (first card uses 9vw start gap)
      const panels = Array.from(track.querySelectorAll<HTMLElement>('[data-work-panel]'));
      panels.forEach((panel, idx) => {
        if (idx === 0) return;
        const mediaWrap = panel.querySelector<HTMLElement>('[data-work-media]');
        if (!mediaWrap) return;

        gsap.fromTo(
          mediaWrap,
          { clipPath: 'inset(18% 3% 0% 3%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: trackTween,
              start: 'left 90%',
              end: 'left 30%',
              scrub: true,
            },
          }
        );
      });

      return () => {
        trackTween.kill();
      };
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [totalCount]);

  if (totalCount === 0) return null;

  const openProject = (project: ProjectItem) => {
    navigateWithCrossfade(`/work/${project.slug}`);
  };

  return (
    <div id="work" className="relative z-10 w-full pt-[12vh]">
      <section
        ref={sectionRef}
        aria-label="Selected work"
        className="relative w-full motion-safe:min-[900px]:h-[100svh] motion-safe:min-[900px]:overflow-hidden flex flex-col"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}
      >
        {/* Track: 9vw starting gap on left, 82vw cards (9vw next card peek), 40vw end-cap */}
        <div
          ref={trackRef}
          className="flex-1 min-h-0 flex flex-col gap-6 px-[var(--gutter)] py-6 motion-safe:min-[900px]:flex-row motion-safe:min-[900px]:items-stretch motion-safe:min-[900px]:w-max motion-safe:min-[900px]:gap-0 motion-safe:min-[900px]:pl-[9vw] motion-safe:min-[900px]:pr-0 motion-safe:min-[900px]:py-0"
        >
          {featuredProjects.map((project, idx) => (
            <ProjectShowcaseCard
              key={project.slug}
              project={project}
              index={idx}
              totalCount={totalCount}
              onOpen={openProject}
              mediaDataAttr="data-work-media"
              titleDataAttr="data-work-title"
              panelDataAttr="data-work-panel"
              fullBleed
              showIndexBadge
              className="motion-safe:min-[900px]:w-[82vw] motion-safe:min-[900px]:h-full motion-safe:min-[900px]:shrink-0"
            />
          ))}

          {/* End-cap (~40vw on desktop, full height, page ink/paper bg, 72px round arrow) */}
          <button
            type="button"
            onClick={() => navigateWithWipe('/work')}
            data-cursor="pointer"
            data-work-endcap
            aria-label="View all projects"
            className="group w-full rounded-[24px] p-8 flex items-center justify-between gap-6 border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:min-[900px]:w-[40vw] motion-safe:min-[900px]:h-full motion-safe:min-[900px]:shrink-0 motion-safe:min-[900px]:rounded-none motion-safe:min-[900px]:flex-col motion-safe:min-[900px]:justify-between motion-safe:min-[900px]:items-start motion-safe:min-[900px]:p-12 motion-safe:min-[900px]:border-y-0 motion-safe:min-[900px]:border-r-0"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--fg)',
              outlineColor: 'var(--focus-ring)',
            }}
          >
            <span
              className="hidden min-[900px]:block font-mono-label text-xs uppercase tracking-wider"
              style={{ color: 'var(--fg-muted)' }}
            >
              Archive
            </span>

            <div className="w-full flex items-center justify-between gap-6">
              <span className="font-display font-bold tracking-tight leading-[0.95] text-[32px] sm:text-[clamp(40px,5vw,80px)]">
                All projects
              </span>
              <span
                aria-hidden="true"
                className="relative h-14 w-14 min-[900px]:h-[72px] min-[900px]:w-[72px] rounded-full flex items-center justify-center shrink-0 overflow-hidden"
                style={{ backgroundColor: 'var(--fg)', color: 'var(--bg)' }}
              >
                <ArrowUpRight
                  size={26}
                  className="motion-safe:transition-all motion-safe:duration-[400ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-6 motion-safe:group-hover:-translate-y-6 motion-safe:group-hover:opacity-0"
                />
                <ArrowUpRight
                  size={26}
                  className="motion-reduce:hidden absolute -translate-x-6 translate-y-6 opacity-0 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                />
              </span>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
