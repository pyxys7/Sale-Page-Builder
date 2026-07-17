import { useEffect, useRef, useState } from 'react';

const images = [
  { src: '/assets/carousel-1.png', alt: 'Página do catálogo de arranjos' },
  { src: '/assets/carousel-2.png', alt: 'Material do pacote digital' },
  { src: '/assets/carousel-3.png', alt: 'Conteúdo digital do pacote' },
];

// Duplicate for seamless loop
const track = [...images, ...images, ...images];

export function AutoCarousel() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (reducedMotion) {
    return (
      <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory">
        {images.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.alt}
            className="rounded-xl shadow-md flex-shrink-0 w-[80vw] sm:w-[42vw] lg:w-[36vw] max-w-[560px] object-contain snap-start"
            loading="lazy"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden w-full select-none" aria-label="Carrossel de imagens do pacote">
      <div className="flex gap-3 w-max animate-auto-scroll">
        {track.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.alt}
            draggable={false}
            className="rounded-xl shadow-md flex-shrink-0 w-[82vw] sm:w-[42vw] lg:w-[34vw] max-w-[560px] object-contain pointer-events-none"
            loading={i < 3 ? 'eager' : 'lazy'}
          />
        ))}
      </div>
    </div>
  );
}
