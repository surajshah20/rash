import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { CtaSection } from '../sections/CtaSection';

export const WorkPage: React.FC = () => {
  const { isDevMode } = useTheme();
  const { navigateWithWipe } = usePageTransition();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    studioData.projects.forEach((p) => p.categories.forEach((c) => set.add(c)));
    return Array.from(set);
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return studioData.projects;
    return studioData.projects.filter((p) => p.categories.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <div className="pt-28 sm:pt-36">
      <div className="container-rash">
        <span
          className="font-mono-label text-xs uppercase block mb-3"
          style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
        >
          {isDevMode ? '// work.filter(category)' : 'Selected Archive'}
        </span>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SplitText
            text="Work that ships."
            as="h1"
            className="font-display text-5xl sm:text-7xl font-bold tracking-tight"
            triggerOnScroll={false}
          />
          <p className="max-w-md text-base" style={{ color: 'var(--fg-muted)' }}>
            Placeholder case studies showcasing how we pair sharp art direction with production engineering.
          </p>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-12" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                data-cursor="pointer"
                aria-pressed={active}
                className="rounded-full border px-4 py-2 text-xs sm:text-sm font-mono-label transition-colors"
                style={{
                  backgroundColor: active ? 'var(--color-lime)' : 'transparent',
                  color: active ? 'var(--color-ink)' : 'var(--fg)',
                  borderColor: active ? 'var(--color-lime)' : 'var(--border-strong)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {filtered.map((project) => (
            <article
              key={project.slug}
              data-cursor="view"
              onClick={() => navigateWithWipe(`/work/${project.slug}`)}
              className="group rounded-[24px] border overflow-hidden cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <ProjectArtwork slug={project.slug} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: project.isConcept ? 'rgba(11,11,10,0.78)' : 'var(--color-lime)',
                      color: project.isConcept ? '#F4F3EE' : 'var(--color-ink)',
                    }}
                  >
                    {project.isConcept ? 'Concept' : 'Real Case Study'}
                  </span>
                  <span className="rounded-full bg-[#F4F3EE]/90 text-[#0B0B0A] px-3 py-1 text-[11px] font-mono-label">
                    {project.year}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F3EE] tracking-tight group-hover:translate-x-1 transition-transform">
                    {project.title}
                  </h2>
                  <span
                    className="h-10 w-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--color-lime)', color: 'var(--color-ink)' }}
                  >
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border px-2.5 py-0.5 text-[11px] font-mono-label"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <p className="text-sm sm:text-base" style={{ color: 'var(--fg-muted)' }}>
                  {project.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <CtaSection />
    </div>
  );
};
