import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { SelectedWorkSection } from '../sections/SelectedWorkSection';
import { ProofStripSection } from '../sections/ProofStripSection';
import { ManifestoSection } from '../sections/ManifestoSection';
import { ServicesSection } from '../sections/ServicesSection';
import { ProcessSection } from '../sections/ProcessSection';
import { BehindRashSection } from '../sections/BehindRashSection';
import { FaqSection } from '../sections/FaqSection';
import { CtaSection } from '../sections/CtaSection';
import { studioData } from '../data/studioData';

interface HomePageProps {
  preloaderReady: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({ preloaderReady }) => {
  return (
    <>
      <HeroSection ready={preloaderReady} />
      <SelectedWorkSection />
      <ProofStripSection />
      <ManifestoSection />
      <ServicesSection />
      <ProcessSection />
      <BehindRashSection />
      {studioData.faqMeta.showOnSite && <FaqSection />}
      <CtaSection />
    </>
  );
};
