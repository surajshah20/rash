import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { studioData } from '../data/studioData';

export const TestimonialSection: React.FC = () => {
  const { isDevMode } = useTheme();

  return (
    <section className="relative z-10 py-12 sm:py-20">
      <div className="container-rash">
        <div
          className="rounded-[24px] p-8 sm:p-14 lg:p-16 text-[#F4F3EE]"
          style={{ backgroundColor: 'var(--color-deep-green)' }}
        >
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono-label text-xs uppercase text-[#C8E01C]">
              {isDevMode ? studioData.testimonial.codeLabel : '06 / Client Note'}
            </span>
            <span className="font-mono-label text-xs text-[#F4F3EE]/60">★★★★★</span>
          </div>

          <blockquote className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.16] tracking-tight max-w-4xl">
            {studioData.testimonial.quote}
          </blockquote>

          <div className="mt-10 flex items-center gap-4">
            <div
              className="h-12 w-12 rounded-full flex items-center justify-center font-mono-label text-sm font-bold"
              style={{
                backgroundColor: 'var(--color-lime)',
                color: 'var(--color-ink)',
              }}
            >
              {studioData.testimonial.initials}
            </div>
            <div>
              <p className="font-semibold text-base text-[#F4F3EE]">
                {studioData.testimonial.author}
              </p>
              <p className="text-sm text-[#F4F3EE]/70">{studioData.testimonial.role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
