import React, { useEffect } from 'react';
import { HeroSection } from '../sections/HeroSection';
import { ManifestoSection } from '../sections/ManifestoSection';
import { SelectedWorkSection } from '../sections/SelectedWorkSection';
import { ServicesSection } from '../sections/ServicesSection';
import { ProcessSection } from '../sections/ProcessSection';
import { BehindRashSection } from '../sections/BehindRashSection';
import { FaqSection } from '../sections/FaqSection';
import { CtaSection } from '../sections/CtaSection';
import { studioData } from '../data/studioData';
import { ScrollTrigger } from '../lib/animations';

interface HomePageProps {
  preloaderReady: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({ preloaderReady }) => {
  useEffect(() => {
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    const rafId = requestAnimationFrame(refresh);
    document.fonts?.ready.then(refresh).catch(() => {});
    if (document.readyState === 'complete') {
      refresh();
    } else {
      window.addEventListener('load', refresh, { once: true });
    }
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('load', refresh);
    };
  }, []);

  return (
    <>
      <HeroSection ready={preloaderReady} />
      <ManifestoSection />
      <SelectedWorkSection />
      <ServicesSection />
      <ProcessSection />
      <BehindRashSection />
      {studioData.faqMeta.showOnSite && <FaqSection />}
      <CtaSection />
    </>
  );
};
