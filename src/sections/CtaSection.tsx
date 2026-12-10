import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { Magnet } from '../components/reactbits/Magnet';

export const CtaSection: React.FC = () => {
  const { isDevMode } = useTheme();
  const { navigateWithWipe } = usePageTransition();

  return (
    <section className="relative z-10 py-14 sm:py-24">
      <div className="container-rash">
        <div
          className="rounded-[20px] p-8 sm:p-16 lg:p-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10 border"
          style={{
            backgroundColor: isDevMode ? '#161614' : '#0B0B0A',
            color: '#F4F3EE',
            borderColor: 'rgba(244, 243, 238, 0.18)',
          }}
        >
          <div className="max-w-3xl">
            <SplitText
              text="Ready to build something real?"
              as="h2"
              className="type-display font-bold"
            />
            <p className="mt-6 type-body text-[#F4F3EE]/80">
              Email us directly at{' '}
              <a
                href={`mailto:${studioData.brand.email}`}
                className="underline underline-offset-4 text-[#F4F3EE] hover:opacity-80"
              >
                {studioData.brand.email}
              </a>
            </p>
          </div>

          <Magnet padding={32} magnetStrength={2.5}>
            <button
              type="button"
              onClick={() => navigateWithWipe('/contact')}
              className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-base sm:text-lg font-semibold transition-transform hover:-translate-y-0.5 active:scale-95 shrink-0"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-fg)',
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
