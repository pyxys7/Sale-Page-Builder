import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Problems } from './sections/Problems';
import { Solution } from './sections/Solution';
import { ProcessSteps } from './sections/ProcessSteps';
import { WhatYouGet } from './sections/WhatYouGet';
import { Bonus } from './sections/Bonus';
import { HowItWorks } from './sections/HowItWorks';
import { Plans } from './sections/Plans';
import { Guarantee } from './sections/Guarantee';
import { Faq } from './sections/Faq';
import { FinalCta } from './sections/FinalCta';
import { Footer } from './sections/Footer';
import { FloatingCta } from './components/FloatingCta';
import { useMetaPixel } from './hooks/useMetaPixel';
import { useEffect } from 'react';

function App() {
  useMetaPixel();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans overflow-x-hidden">
      <Header />

      <main className="flex-1">
        <Hero />
        <Problems />
        <Solution />
        <ProcessSteps />
        <WhatYouGet />
        <Bonus />
        <HowItWorks />
        <Plans />
        <Guarantee />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <FloatingCta />
    </div>
  );
}

export default App;
