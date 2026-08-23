import { AutoCarousel } from '../components/AutoCarousel';
import { CheckoutButton } from '../components/CheckoutButton';

export function WhatYouGet() {
  return (
    <section id="conteudo" className="py-12 bg-white">
      <div className="max-w-2xl mx-auto px-5">
        <h2 data-reveal className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight text-center mb-2.5">
          VEJA O QUE VAI RECEBER
        </h2>
        <p data-reveal className="text-gray-500 text-sm leading-relaxed text-center mb-6" style={{ '--reveal-delay': '90ms' } as React.CSSProperties}>
          80 modelos de arranjos + materiais para montar, precificar e vender seus produtos com mais organização,
        </p>
      </div>

        <div data-reveal="image" className="mb-8" style={{ '--reveal-delay': '130ms' } as React.CSSProperties}>
        <AutoCarousel />
      </div>

      <div className="max-w-2xl mx-auto px-5">
        <div data-reveal="image" style={{ '--reveal-delay': '180ms' } as React.CSSProperties}>
        <CheckoutButton
          plan="premium"
          label="QUERO ACESSAR O PACOTE COMPLETO"
          className="w-full h-14 bg-[#17B957] text-white rounded-[14px] font-black text-sm hover:bg-[#13a04c] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-sm"
        />
        </div>
        <p className="mt-3 text-center text-xs text-gray-400">
          Após a confirmação do pagamento, você recebe por e-mail o link de acesso ao Google Drive.
        </p>
      </div>
    </section>
  );
}
