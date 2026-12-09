import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';

export const FaqSection: React.FC = () => {
  const { isDevMode } = useTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative z-10 py-20 sm:py-32">
      <div className="container-rash grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <span
            className="font-mono-label text-xs uppercase block mb-2"
            style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
          >
            {isDevMode ? '// 07 faq.accordion()' : '07 / FAQ'}
          </span>
          <SplitText
            text="Common questions."
            as="h2"
            className="font-display text-4xl sm:text-5xl font-bold tracking-tight"
          />
        </div>

        <div className="lg:col-span-8 border-t" style={{ borderColor: 'var(--border)' }}>
          {studioData.faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="border-b"
                style={{ borderColor: 'var(--border)' }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  data-cursor="pointer"
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-lg sm:text-2xl font-semibold tracking-tight">
                    {item.question}
                  </span>
                  <span
                    className="shrink-0 h-8 w-8 rounded-full border flex items-center justify-center transition-transform duration-300"
                    style={{
                      borderColor: 'var(--border-strong)',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    }}
                  >
                    <Plus size={16} />
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p
                      className="pb-6 pr-8 text-sm sm:text-base leading-relaxed"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
