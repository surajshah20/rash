import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { ManifestoSection } from '../sections/ManifestoSection';
import { SelectedWorkSection } from '../sections/SelectedWorkSection';
import { ServicesSection } from '../sections/ServicesSection';
import { ProcessSection } from '../sections/ProcessSection';
import { ClientsSection } from '../sections/ClientsSection';
import { TestimonialSection } from '../sections/TestimonialSection';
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
      <ClientsSection />
      <TestimonialSection />
      <FaqSection />
      <CtaSection />
    </>
  );
};
