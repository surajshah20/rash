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
            className="font-display text-[clamp(48px,6.5vw,112px)] font-semibold leading-[1.08] tracking-tight max-w-5xl"
            triggerOnScroll={false}
          />
          <p className="mt-6 text-lg sm:text-xl leading-relaxed max-w-[65ch]" style={{ color: 'var(--fg)' }}>
            We are a two-person studio from Nepal. One designs, one builds, and everything ships under one roof.
          </p>
        </div>
      </section>

      {/* Services List on Ink */}
      <ServicesSection />

      {/* Process on Deep Green */}
      <ProcessSection variant="page" />

      {/* Oversized CTA on Ink */}
      <CtaSection />
    </div>
  );
};
