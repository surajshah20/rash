import React from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { ProjectArtwork } from '../components/ProjectArtwork';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isDevMode } = useTheme();
  const { navigateWithWipe } = usePageTransition();

  const index = studioData.projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? studioData.projects[index] : studioData.projects[0];
  const nextProject = studioData.projects[(index + 1) % studioData.projects.length];

  return (
    <article className="pt-28 sm:pt-36 pb-20">
      <div className="container-rash">
        <button
          type="button"
          onClick={() => navigateWithWipe('/work')}
          data-cursor="pointer"
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-mono-label uppercase mb-8 transition-colors hover:bg-[var(--border)]"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <ArrowLeft size={14} />
          Back to Work
        </button>

        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span
              className="font-mono-label text-xs uppercase"
              style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
            >
              {isDevMode ? `// case_study.${project.slug}` : `Case Study ${project.id}`}
            </span>
            <span
              className="rounded-full px-3 py-0.5 text-xs font-semibold"
              style={{
                backgroundColor: project.isConcept ? 'var(--bg-elevated)' : 'var(--color-lime)',
                color: project.isConcept ? 'var(--fg)' : 'var(--color-ink)',
              }}
            >
              {project.isConcept ? 'Concept' : 'Real Case Study'}
            </span>
          </div>
          <SplitText
            text={project.title}
            as="h1"
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight"
            triggerOnScroll={false}
          />
          <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="text-lg sm:text-2xl max-w-3xl" style={{ color: 'var(--fg-muted)' }}>
              {project.summary}
            </p>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="pointer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shrink-0"
                style={{ backgroundColor: 'var(--color-lime)', color: 'var(--color-ink)' }}
              >
                Visit Live Site
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Hero Visual */}
        <div
          className="relative w-full h-[300px] sm:h-[460px] lg:h-[540px] rounded-[24px] border mb-6 overflow-hidden"
          style={{ borderColor: 'var(--border)' }}
        >
          <ProjectArtwork slug={project.slug} />
        </div>

        {project.requiredAssets && project.requiredAssets.length > 0 && (
          <div
            className="rounded-2xl border p-4 mb-10 text-xs"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)' }}
          >
            <strong className="uppercase tracking-wider block mb-1">
              Placeholder Frame — Needed in /public/work/{project.slug}/:
            </strong>
            <span style={{ color: 'var(--fg-muted)' }}>{project.requiredAssets.join(' · ')}</span>
          </div>
        )}

        {/* Meta Row */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-y mb-16"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <span className="font-mono-label text-xs uppercase block mb-1" style={{ color: 'var(--fg-muted)' }}>
              Client
            </span>
            <p className="font-semibold text-base">{project.client}</p>
          </div>
          <div>
            <span className="font-mono-label text-xs uppercase block mb-1" style={{ color: 'var(--fg-muted)' }}>
              Role
            </span>
            <p className="font-semibold text-base">{project.role}</p>
          </div>
          <div>
            <span className="font-mono-label text-xs uppercase block mb-1" style={{ color: 'var(--fg-muted)' }}>
              Timeline
            </span>
            <p className="font-semibold text-base">{project.timeline}</p>
          </div>
          <div>
            <span className="font-mono-label text-xs uppercase block mb-1" style={{ color: 'var(--fg-muted)' }}>
              Deliverables
            </span>
            <p className="font-semibold text-sm">{project.deliverables.join(' · ')}</p>
          </div>
        </div>

        {/* 3 Content Blocks */}
        <div className="flex flex-col gap-12 max-w-4xl mb-24">
          {project.blocks.map((block) => (
            <section key={block.label} className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4">
                <span className="font-mono-label text-xs uppercase" style={{ color: 'var(--fg-muted)' }}>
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

        {/* Next Project */}
        <div
          data-cursor="view"
          onClick={() => navigateWithWipe(`/work/${nextProject.slug}`)}
          className="group rounded-[24px] border p-8 sm:p-12 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-colors hover:bg-[var(--bg-elevated)]"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div>
            <span className="font-mono-label text-xs uppercase block mb-2" style={{ color: 'var(--fg-muted)' }}>
              Next Project →
            </span>
            <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight group-hover:translate-x-2 transition-transform">
              {nextProject.title}
            </h3>
          </div>
          <span
            className="h-14 w-14 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
            style={{ backgroundColor: 'var(--color-lime)', color: 'var(--color-ink)' }}
          >
            <ArrowUpRight size={22} />
          </span>
        </div>
      </div>
    </article>
  );
};
