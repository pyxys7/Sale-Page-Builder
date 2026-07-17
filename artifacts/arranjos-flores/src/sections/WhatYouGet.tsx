import { AutoCarousel } from '../components/AutoCarousel';
import { CheckoutButton } from '../components/CheckoutButton';

export function WhatYouGet() {
  return (
    <section id="conteudo" className="py-12 bg-white">
      <div className="max-w-2xl mx-auto px-5">

        <div className="text-center mb-6">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight mb-2.5">
            VEJA O QUE VAI RECEBER
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Conheça algumas páginas e materiais que estarão disponíveis no seu acesso.
          </p>
        </div>

      </div>

      {/* Full-width carousel — no px constraint */}
      <div className="mb-8">
        <AutoCarousel />
      </div>

      <div className="max-w-2xl mx-auto px-5">
        <CheckoutButton
          plan="premium"
          label="QUERO ACESSAR O PACOTE COMPLETO"
          className="w-full h-14 bg-[#17B957] text-white rounded-[14px] font-black text-sm hover:bg-[#13a04c] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-sm"
        />
        <p className="mt-3 text-center text-xs text-gray-400">
          Após a confirmação do pagamento, você recebe por e-mail o link de acesso ao Google Drive.
        </p>
      </div>
    </section>
  );
}
