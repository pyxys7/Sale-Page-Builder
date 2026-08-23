const images = [
  { src: '/assets/carousel-1-new.jpeg', alt: 'Página do catálogo de arranjos' },
  { src: '/assets/carousel-2-new.jpeg', alt: 'Material do pacote digital' },
  { src: '/assets/carousel-3-new.jpeg', alt: 'Conteúdo digital do pacote' },
  { src: '/assets/carousel-4-new.jpeg', alt: 'Material de organização e vendas' },
  { src: '/assets/carousel-5-new.jpeg', alt: 'Guia digital para floristas' },
];

const track = [...images, ...images];

export function AutoCarousel() {
  return (
    <div className="overflow-hidden w-full select-none touch-none" aria-label="Carrossel de imagens do pacote">
      <div className="flex gap-3 w-max animate-auto-scroll" style={{ animationDuration: '26s' }}>
        {track.map((img, i) => (
          <img key={i} src={img.src} alt={img.alt} draggable={false}
            className="rounded-xl shadow-md flex-shrink-0 w-[62vw] sm:w-[30vw] lg:w-[22vw] max-w-[360px] object-contain pointer-events-none"
            loading={i < 3 ? 'eager' : 'lazy'} />
        ))}
      </div>
    </div>
  );
}
