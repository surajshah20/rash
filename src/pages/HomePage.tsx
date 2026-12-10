import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { ManifestoSection } from '../sections/ManifestoSection';
import { SelectedWorkSection } from '../sections/SelectedWorkSection';
import { ServicesSection } from '../sections/ServicesSection';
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
      <ManifestoSection />
      <ServicesSection />
      <BehindRashSection />
      {studioData.faqMeta.showOnSite && <FaqSection />}
      <CtaSection />
    </>
  );
};
