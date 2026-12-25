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
    () => studioData.projects.filter((p) => p.featured !== false && p.showOnHome !== false),
    []
  );
  const totalCount = featuredProjects.length;
  const allProjectsCount = studioData.projects.length;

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

          {/* Desktop (>= 1024px): "All projects" as the last panel inside the horizontal track */}
          <a
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              navigateWithWipe('/work');
            }}
            data-cursor="pointer"
            data-work-endcap-desktop
            aria-label="View all projects"
            className="group hidden min-[1024px]:flex flex-col w-[33vw] h-full shrink-0 border-l border-t border-b transition-[border-color] duration-200 ease-out hover:!border-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--fg)',
              outlineColor: 'var(--focus-ring)',
              fontFamily: "'Instrument Sans', sans-serif",
            }}
          >
            {/* Top image area: quiet off-white / dark-mode surface with count tag */}
            <div
              className="flex-1 min-h-0 flex items-end p-[40px]"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <span
                className="font-medium text-[13px] tracking-[0.02em] leading-none"
                style={{ color: 'var(--fg-muted)' }}
              >
                See all {allProjectsCount} {allProjectsCount === 1 ? 'project' : 'projects'}
              </span>
            </div>

            {/* Bottom info bar matching project cards' height & title style */}
            <div
              className="w-full min-h-[clamp(124px,15svh,158px)] shrink-0 px-[40px] pt-4 pb-5 flex items-end justify-between gap-4 border-t transition-[border-color] duration-200 ease-out group-hover:!border-[var(--fg)]"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
              }}
            >
              <span
                className="font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[clamp(30px,2.9vw,48px)]"
                style={{
                  fontFamily: "'Instrument Sans', sans-serif",
                  fontKerning: 'normal',
                  textRendering: 'optimizeLegibility',
                }}
              >
                All projects
              </span>
              <span
                aria-hidden="true"
                className="h-14 w-14 rounded-full flex items-center justify-center shrink-0 border transition-[transform,border-color] duration-200 ease-out group-hover:rotate-45 group-hover:!border-[var(--fg)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--fg)',
                }}
              >
                <ArrowUpRight size={24} strokeWidth={1.75} />
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* Mobile (< 1024px): unchanged full-width "ALL PROJECTS" row under stacked cards */}
      <div className="min-[1024px]:hidden px-[var(--gutter)] pb-6 pt-0 min-[900px]:px-0 min-[900px]:py-0">
        <a
          href="/work"
          onClick={(e) => {
            e.preventDefault();
            navigateWithWipe('/work');
          }}
          data-cursor="pointer"
          data-work-endcap
          aria-label="View all projects"
          className="group w-full h-[88px] min-[900px]:h-[clamp(124px,15svh,158px)] px-5 sm:px-8 min-[900px]:px-[40px] rounded-[24px] motion-safe:min-[900px]:rounded-none flex items-center justify-between gap-6 border transition-[border-color] duration-200 ease-out hover:!border-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: 'var(--border)',
            color: 'var(--fg)',
            outlineColor: 'var(--focus-ring)',
            fontFamily: "'Instrument Sans', sans-serif",
          }}
        >
          <span
            className="font-normal uppercase leading-[0.95] tracking-[-0.02em] whitespace-nowrap text-[clamp(34px,8.5vw,52px)] sm:text-[clamp(40px,5.2vw,84px)]"
            style={{
              fontFamily: "'Instrument Sans', sans-serif",
              fontKerning: 'normal',
              textRendering: 'optimizeLegibility',
            }}
          >
            All projects
          </span>
          <span
            aria-hidden="true"
            className="h-12 w-12 min-[900px]:h-14 min-[900px]:w-14 rounded-full flex items-center justify-center shrink-0 border transition-[transform,border-color] duration-200 ease-out group-hover:rotate-45 group-hover:!border-[var(--fg)]"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--fg)',
            }}
          >
            <ArrowUpRight size={24} strokeWidth={1.75} />
          </span>
        </a>
      </div>
    </div>
  );
};
