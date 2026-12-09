import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { Magnet } from '../components/reactbits/Magnet';

export const CtaSection: React.FC = () => {
  const { isDevMode } = useTheme();
  const { navigateWithWipe } = usePageTransition();

  return (
    <section className="relative z-10 py-10 sm:py-16">
      <div className="container-rash">
        <div
          className="rounded-[24px] p-8 sm:p-16 lg:p-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border"
          style={{
            backgroundColor: isDevMode ? '#161614' : '#0B0B0A',
            color: '#F4F3EE',
            borderColor: 'rgba(244, 243, 238, 0.18)',
          }}
        >
          <div>
            <span className="font-mono-label text-xs uppercase text-[#C8E01C] block mb-3">
              {isDevMode ? '// 08 init_project()' : '08 / Start a Project'}
            </span>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.98]">
              Have an idea?
              <br />
              Let&apos;s build it.
            </h2>
          </div>

          <Magnet padding={40} magnetStrength={3}>
            <button
              type="button"
              onClick={() => navigateWithWipe('/contact')}
              data-cursor="pointer"
              className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-base sm:text-lg font-semibold transition-transform active:scale-95"
              style={{
                backgroundColor: 'var(--color-lime)',
                color: 'var(--color-ink)',
              }}
            >
              Let&apos;s talk
              <ArrowUpRight size={20} />
            </button>
          </Magnet>
        </div>
      </div>
    </section>
  );
};
