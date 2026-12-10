import React from 'react';
import { SplitText } from '../components/reactbits/SplitText';
import { ServicesSection } from '../sections/ServicesSection';
import { ProcessSection } from '../sections/ProcessSection';
import { CtaSection } from '../sections/CtaSection';

export const ServicesPage: React.FC = () => {
  return (
    <div>
      {/* Services Intro on Paper */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24" style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}>
        <div className="container-rash">
          <SplitText
            text="Design and code, built together."
            as="h1"
            className="type-display font-bold max-w-5xl"
            triggerOnScroll={false}
          />
          <p className="mt-6 type-body max-w-2xl" style={{ color: 'var(--fg-muted)' }}>
            We are a two-person studio from Nepal. One designs, one builds, and everything ships under one roof.
          </p>
        </div>
      </section>

      {/* Services List on Ink */}
      <ServicesSection />

      {/* Process on Deep Green */}
      <ProcessSection />

      {/* Oversized CTA on Ink */}
      <CtaSection />
    </div>
  );
};
