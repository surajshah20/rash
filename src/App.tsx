import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { TransitionProvider } from './context/TransitionContext';
import { destroyLenis, initLenis } from './lib/animations';
import { Preloader } from './components/Preloader';
import { PillNav } from './components/PillNav';
import { CustomCursor } from './components/CustomCursor';
import { ScrollLine } from './components/ScrollLine';
import { PageTransition } from './components/PageTransition';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const AppShell: React.FC = () => {
  const [preloaderReady, setPreloaderReady] = useState(false);

  useEffect(() => {
    initLenis();
    return () => {
      destroyLenis();
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      <Preloader onComplete={() => setPreloaderReady(true)} />
      {/* Subtle tactile film-grain texture (inspired by backgrounds.supply) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
      <CustomCursor />
      <PageTransition />
      <ScrollLine />
      <PillNav ready={preloaderReady} />
      <main className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<HomePage preloaderReady={preloaderReady} />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage preloaderReady={preloaderReady} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <TransitionProvider>
          <AppShell />
        </TransitionProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
