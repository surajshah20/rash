import React from 'react';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { HalftonePortrait } from '../components/HalftonePortrait';
import { CtaSection } from '../sections/CtaSection';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-36">
      <div className="container-rash">
        <span
          className="text-xs uppercase tracking-wider block mb-3"
          style={{ color: 'var(--fg-muted)' }}
        >
          About RASH
        </span>
        <SplitText
          text={studioData.about.headline}
          as="h1"
          className="font-display text-5xl sm:text-7xl font-bold tracking-tight max-w-4xl"
          triggerOnScroll={false}
        />
        <p className="mt-6 text-lg sm:text-2xl max-w-3xl leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
          {studioData.about.intro}
        </p>

        {/* Values */}
        <section className="py-16 sm:py-24">
          <h2 className="font-mono-label text-xs uppercase mb-8" style={{ color: 'var(--fg-muted)' }}>
            How we work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studioData.about.values.map((val) => (
              <div
                key={val.number}
                className="rounded-[24px] border p-7"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
              >
                <span
                  className="font-mono-label text-xs px-2.5 py-1 rounded-full inline-block mb-6"
                  style={{
                    backgroundColor: 'var(--color-lime)',
                    color: 'var(--color-ink)',
                  }}
                >
                  {val.number}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight mb-2">{val.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {val.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Founders */}
        <section className="pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {studioData.founders.map((founder) => (
              <div key={founder.name} className="flex flex-col">
                <HalftonePortrait
                  src={founder.portraitSrc}
                  alt={`${founder.name} — ${founder.role}`}
                  fallbackWord={founder.fallbackWord}
                />
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {founder.name}
                  </h3>
                  {founder.linkedinUrl && (
                    <a
                      href={founder.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="pointer"
                      className="text-xs font-medium underline underline-offset-4 hover:opacity-75"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
                <p className="text-sm font-medium mt-1" style={{ color: 'var(--fg-muted)' }}>
                  {founder.role}
                </p>
                <p className="text-sm sm:text-base leading-relaxed mt-3" style={{ color: 'var(--fg-muted)' }}>
                  {founder.bio}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <CtaSection />
    </div>
  );
};
