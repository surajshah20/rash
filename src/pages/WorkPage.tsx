import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { Magnet } from '../components/reactbits/Magnet';

export const WorkPage: React.FC = () => {
  const { navigateWithWipe } = usePageTransition();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const realProjects = useMemo(
    () => studioData.projects.filter((p) => !p.isConcept),
    []
  );
  const showFilters = realProjects.length >= 3;

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    realProjects.forEach((p) => p.categories.forEach((c) => set.add(c)));
    return Array.from(set);
  }, [realProjects]);

  const filtered = useMemo(() => {
    if (!showFilters || selectedCategory === 'All') return realProjects;
    return realProjects.filter((p) => p.categories.includes(selectedCategory));
  }, [realProjects, selectedCategory, showFilters]);

  const featured = filtered[0];

  return (
    <div className="pt-28 sm:pt-36">
      <div className="container-rash pb-12 sm:pb-16">
        <span
          className="text-[13px] font-medium uppercase tracking-wider block mb-3"
          style={{ color: 'var(--fg-muted)' }}
        >
          Selected Archive
        </span>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SplitText
            text="Work that ships."
            as="h1"
            className="font-display text-5xl sm:text-7xl font-bold tracking-tight"
            triggerOnScroll={false}
          />
          <p className="max-w-md text-base sm:text-lg" style={{ color: 'var(--fg-muted)' }}>
            Selected work designed and built by our two-person studio.
          </p>
        </div>

        {/* Category Filter Chips (only shown when 3+ real projects exist) */}
        {showFilters && (
          <div className="flex flex-wrap gap-2 mt-10" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  data-cursor="pointer"
                  aria-pressed={active}
                  className="rounded-full border px-4 py-2 text-[13px] font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active ? 'var(--accent-fg)' : 'var(--fg)',
                    borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-width Blushbook Feature Card (same scale as Home panel) */}
      {featured && (
        <section
          className="w-full py-14 sm:py-20"
          style={{ backgroundColor: '#FB5093', color: '#0B0B0A' }}
        >
          <div className="container-rash">
            <article
              data-cursor="view"
              onClick={() => navigateWithWipe(`/work/${featured.slug}`)}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center cursor-pointer"
            >
              {/* Left: Display title, tags >= 13px, summary, and cream outcome bar */}
              <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3.5 py-1 text-[13px] font-semibold"
                    style={{ backgroundColor: '#F9F2EA', color: '#0B0B0A' }}
                  >
                    {featured.year} · Own product
                  </span>
                  {featured.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full px-3.5 py-1 text-[13px] font-medium"
                      style={{ backgroundColor: '#F9F2EA', color: '#0B0B0A' }}
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                <h2
                  className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.86]"
                  style={{
                    fontSize: 'clamp(3.15rem, 6.2vw, 6.75rem)',
                    color: '#FFFFFF',
                  }}
                >
                  {featured.title}
                </h2>

                <p className="type-body max-w-xl font-medium" style={{ color: '#0B0B0A' }}>
                  {featured.summary}
                </p>

                <div
                  className="w-full max-w-xl rounded-[16px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  style={{ backgroundColor: '#F9F2EA', color: '#0B0B0A' }}
                >
                  <div>
                    <span className="text-[13px] font-semibold uppercase tracking-wider block opacity-75">
                      Outcome
                    </span>
                    <p className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                      {featured.outcome}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {featured.liveUrl && (
                      <a
                        href={featured.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 hover:opacity-70"
                        style={{ color: '#0B0B0A' }}
                      >
                        Live site
                        <ExternalLink size={14} />
                      </a>
                    )}
                    <span
                      aria-hidden="true"
                      className="h-12 w-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundColor: '#0B0B0A', color: '#F9F2EA' }}
                    >
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Large Blushbook Product Photography */}
              <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
                <div className="col-span-8 rounded-[16px] overflow-hidden shadow-2xl h-[44vh] sm:h-[58vh] lg:h-[66vh] bg-[#F9F2EA]">
                  <img
                    src="/work/blushbook/book-dashain-kathmandu.jpg"
                    alt="Printed Blushbook Dashain 2025 photo book held over Kathmandu"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="col-span-4 rounded-[16px] overflow-hidden shadow-xl aspect-[3/4] bg-[#F9F2EA]">
                  <img
                    src="/work/blushbook/postcard-front.jpg"
                    alt="Blushbook thank-you postcard"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Closing CTA directly under the feature card */}
      <section className="py-20 sm:py-28" style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}>
        <div className="container-rash">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="type-display font-bold max-w-4xl">
              Your project could be next.
            </h2>
            <div className="shrink-0">
              <Magnet>
                <button
                  type="button"
                  onClick={() => navigateWithWipe('/contact')}
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold transition-transform hover:scale-[1.02]"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                >
                  Let&apos;s talk
                  <ArrowUpRight size={18} />
                </button>
              </Magnet>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
