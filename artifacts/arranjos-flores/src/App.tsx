import { Hero } from './sections/Hero';
import { Problems } from './sections/Problems';
import { Solution } from './sections/Solution';
import { ProcessSteps } from './sections/ProcessSteps';
import { WhatYouGet } from './sections/WhatYouGet';
import { Bonus } from './sections/Bonus';
import { Plans } from './sections/Plans';
import { Guarantee } from './sections/Guarantee';
import { Faq } from './sections/Faq';
import { FinalCta } from './sections/FinalCta';
import { Footer } from './sections/Footer';
import { FloatingCta } from './components/FloatingCta';
import { useScrollReveal } from './hooks/useScrollReveal';

function App() {
  useScrollReveal();

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>
      <main style={{ flex: 1 }}>
        <Hero />
        <Problems />
        <WhatYouGet />
        <Solution />
        <ProcessSteps />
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
