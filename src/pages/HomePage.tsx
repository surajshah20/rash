import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { ManifestoSection } from '../sections/ManifestoSection';
import { SelectedWorkSection } from '../sections/SelectedWorkSection';
import { ServicesSection } from '../sections/ServicesSection';
import { ProcessSection } from '../sections/ProcessSection';
import { BehindRashSection } from '../sections/BehindRashSection';
import { ClientsSection } from '../sections/ClientsSection';
import { FaqSection } from '../sections/FaqSection';
import { CtaSection } from '../sections/CtaSection';

interface HomePageProps {
  preloaderReady: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({ preloaderReady }) => {
  return (
    <>
      <HeroSection ready={preloaderReady} />
      <ManifestoSection />
      <SelectedWorkSection />
      <ServicesSection />
      <ProcessSection />
      <BehindRashSection />
      <ClientsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
};
