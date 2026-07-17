import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselItem {
  id: string;
  name: string;
  image: string;
  description: string;
  oldPrice?: string;
  status: string;
}

interface ProductCarouselProps {
  items: CarouselItem[];
}

export function ProductCarousel({ items }: ProductCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start', skipSnaps: false });
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative max-w-[1400px] mx-auto">
      <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
        <div className="flex touch-pan-y -ml-4">
          {items.map((item) => (
            <div key={item.id} className="min-w-[85vw] sm:min-w-[60vw] md:min-w-[320px] max-w-[320px] pl-4 flex-[0_0_auto]">
              <div className="h-full bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:border-[#EAF8F0] group">
                <div className="inline-block px-3 py-1 mb-4 bg-[#EAF8F0] text-brand-verde-principal text-xs font-bold rounded-full uppercase tracking-wider">
                  {item.status}
                </div>
                
                <div className="w-48 h-48 mb-6 relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#EAF8F0] to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-110"></div>
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-contain relative z-10 drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                
                <h3 className="font-extrabold text-brand-verde-escuro text-lg mb-3 uppercase leading-tight">
                  {item.name}
                </h3>
                
                <p className="text-gray-600 text-sm font-medium mb-6 flex-grow">
                  {item.description}
                </p>
                
                {item.oldPrice && (
                  <div className="mt-auto pt-4 border-t border-gray-100 w-full">
                    <span className="text-red-500 font-bold line-through text-sm">
                      {item.oldPrice}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Navigation Buttons (Desktop) */}
      <button 
        onClick={scrollPrev} 
        disabled={!prevBtnEnabled}
        className="hidden md:flex absolute top-1/2 -left-12 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center text-brand-verde-escuro disabled:opacity-30 disabled:pointer-events-none hover:bg-brand-verde-principal hover:text-white transition-colors z-10"
        aria-label="Anterior"
      >
        <ChevronLeft size={24} />
      </button>
      
      <button 
        onClick={scrollNext} 
        disabled={!nextBtnEnabled}
        className="hidden md:flex absolute top-1/2 -right-12 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center text-brand-verde-escuro disabled:opacity-30 disabled:pointer-events-none hover:bg-brand-verde-principal hover:text-white transition-colors z-10"
        aria-label="Próximo"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots Navigation */}
      <div className="flex justify-center mt-8 gap-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === selectedIndex 
                ? 'bg-brand-verde-principal w-8' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
