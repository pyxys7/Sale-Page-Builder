import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Problems } from './sections/Problems';
import { Solution } from './sections/Solution';
import { WhatYouGet } from './sections/WhatYouGet';
import { HowItWorks } from './sections/HowItWorks';
import { Bonus } from './sections/Bonus';
import { Plans } from './sections/Plans';
import { Guarantee } from './sections/Guarantee';
import { Faq } from './sections/Faq';
import { FinalCta } from './sections/FinalCta';
import { Footer } from './sections/Footer';
import { FloatingCta } from './components/FloatingCta';
import { useMetaPixel } from './hooks/useMetaPixel';
import { useEffect } from 'react';

function App() {
  // Initialize Meta Pixel tracking logic
  useMetaPixel();

  // Scroll to top on mount for clean refresh
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans">
      <Header />
      
      <main className="flex-1">
        <Hero />
        <Problems />
        <Solution />
        <WhatYouGet />
        <HowItWorks />
        <Bonus />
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
