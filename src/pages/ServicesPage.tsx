import React from 'react';
import { SplitText } from '../components/reactbits/SplitText';
import { ServicesSection } from '../sections/ServicesSection';
import { ProcessSection } from '../sections/ProcessSection';
import { CtaSection } from '../sections/CtaSection';

export const ServicesPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-36">
      <div className="container-rash mb-6">
        <span
          className="text-xs uppercase tracking-wider block mb-3"
          style={{ color: 'var(--fg-muted)' }}
        >
          Capabilities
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
