import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';
import { ProjectArtwork } from '../components/ProjectArtwork';

export const SelectedWorkSection: React.FC = () => {
  const { isDevMode } = useTheme();
  const { navigateWithWipe } = usePageTransition();

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 64);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative z-10 py-16 sm:py-24 overflow-hidden"
    >
      <div className="container-rash mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span
            className="font-mono-label text-xs uppercase block mb-2"
            style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
          >
            {isDevMode ? '// 02 selected_work.map()' : '02 / Selected Work'}
          </span>
          <SplitText
            text="Built to be noticed."
            as="h2"
            className="font-display text-4xl sm:text-6xl font-bold tracking-tight"
          />
        </div>
        <button
          type="button"
          onClick={() => navigateWithWipe('/work')}
          data-cursor="pointer"
          className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--border)]"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          All Projects ({studioData.projects.length})
          <ArrowUpRight size={15} />
        </button>
      </div>

      {/* Horizontal Track on Desktop / Vertical Stack on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col md:flex-row gap-6 px-[var(--gutter)] md:w-max"
      >
        {studioData.projects.map((project) => (
          <article
            key={project.slug}
            data-cursor="view"
            onClick={() => navigateWithWipe(`/work/${project.slug}`)}
            className="group relative w-full md:w-[76vw] lg:w-[68vw] max-w-[980px] shrink-0 rounded-[24px] border overflow-hidden cursor-pointer transition-transform duration-300"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border)',
            }}
          >
            {/* Visual Canvas */}
            <div className="relative h-[260px] sm:h-[380px] lg:h-[420px] overflow-hidden">
              <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                <ProjectArtwork slug={project.slug} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

              {/* Top Overlay Row */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full bg-[#0B0B0A]/75 backdrop-blur-sm text-[#F4F3EE] px-3 py-1 text-[11px] font-mono-label"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <span className="rounded-full bg-[#F4F3EE]/90 text-[#0B0B0A] px-3 py-1 text-xs font-mono-label font-medium">
                  {project.year}
                </span>
              </div>

              {/* Bottom Title + Arrow */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <span className="font-mono-label text-xs text-[#C8E01C] block mb-1">
                    {project.id}
                  </span>
                  <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F4F3EE] tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-2">
                    {project.title}
                  </h3>
                </div>
                <span
                  className="shrink-0 h-12 w-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: 'var(--color-lime)',
                    color: 'var(--color-ink)',
                  }}
                >
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </div>

            {/* Card Footer */}
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm sm:text-base max-w-xl" style={{ color: 'var(--fg-muted)' }}>
                {project.summary}
              </p>
              <span className="font-mono-label text-xs uppercase shrink-0" style={{ color: 'var(--fg-subtle)' }}>
                Case Study →
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
