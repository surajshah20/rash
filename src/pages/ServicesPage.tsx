import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { SplitText } from '../components/reactbits/SplitText';
import { ServicesSection } from '../sections/ServicesSection';
import { ProcessSection } from '../sections/ProcessSection';
import { CtaSection } from '../sections/CtaSection';

export const ServicesPage: React.FC = () => {
  const { isDevMode } = useTheme();

  return (
    <div className="pt-28 sm:pt-36">
      <div className="container-rash mb-6">
        <span
          className="font-mono-label text-xs uppercase block mb-3"
          style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
        >
          {isDevMode ? '// capabilities.export()' : 'Capabilities'}
        </span>
        <SplitText
          text="Design and code, built together."
          as="h1"
          className="font-display text-5xl sm:text-7xl font-bold tracking-tight max-w-4xl"
          triggerOnScroll={false}
        />
      </div>
      <ServicesSection />
      <ProcessSection />
      <CtaSection />
    </div>
  );
};
