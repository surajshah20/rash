import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { HalftoneFigure } from '../components/HalftoneFigure';
import { CtaSection } from '../sections/CtaSection';

export const AboutPage: React.FC = () => {
  const { isDevMode } = useTheme();

  return (
    <div className="pt-28 sm:pt-36">
      <div className="container-rash">
        <span
          className="font-mono-label text-xs uppercase block mb-3"
          style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
        >
          {isDevMode ? '// about.studio' : 'About RASH'}
        </span>
        <SplitText
          text={studioData.about.headline}
          as="h1"
          className="font-display text-5xl sm:text-7xl font-bold tracking-tight max-w-4xl"
          triggerOnScroll={false}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-6 mb-8">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <p className="text-lg sm:text-2xl max-w-3xl leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
              {studioData.about.intro}
            </p>
            <div className="mt-8 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
              <p className="font-display text-xl font-bold">{studioData.behindRash.name}</p>
              <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
                {studioData.behindRash.role}
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <HalftoneFigure />
          </div>
        </div>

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

        {/* Team Placeholders */}
        <section className="pb-16">
          <h2 className="font-mono-label text-xs uppercase mb-8" style={{ color: 'var(--fg-muted)' }}>
            Team (Placeholders)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studioData.about.team.map((member) => (
              <div
                key={member.name}
                className="rounded-[24px] border p-7 flex flex-col justify-between gap-6"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
              >
                <div
                  className="h-14 w-14 rounded-full flex items-center justify-center font-mono-label font-bold"
                  style={{
                    backgroundColor: 'var(--fg)',
                    color: 'var(--bg)',
                  }}
                >
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight">{member.name}</h3>
                  <p className="font-mono-label text-xs mt-1" style={{ color: 'var(--fg-muted)' }}>
                    {member.role}
                  </p>
                  <p className="text-sm mt-3" style={{ color: 'var(--fg-muted)' }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <CtaSection />
    </div>
  );
};
