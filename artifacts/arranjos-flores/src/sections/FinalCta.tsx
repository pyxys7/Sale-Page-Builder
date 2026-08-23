import { CheckoutButton } from '../components/CheckoutButton';
import { siteConfig } from '../config/site';

export function FinalCta() {
  return (
    <section className="py-12 bg-[#F8FAFC]">
      <div className="max-w-lg mx-auto px-5 text-center">
        <h2 data-reveal className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight mb-3">
          PARE DE VENDER COM FOTOS E PREÇOS IMPROVISADOS
        </h2>
        <p data-reveal className="text-gray-500 text-sm leading-relaxed mb-7" style={{ '--reveal-delay': '90ms' } as React.CSSProperties}>
          Escolha seus modelos, organize os custos e apresente opções mais claras aos seus clientes pelo WhatsApp.
        </p>
        <div data-reveal="image" style={{ '--reveal-delay': '150ms' } as React.CSSProperties}>
        <CheckoutButton plan="premium"
          label={`QUERO MONTAR MEU CATÁLOGO — R$ ${siteConfig.prices.premium.toFixed(2).replace('.', ',')}`}
          className="w-full h-14 bg-[#17B957] text-white rounded-[14px] font-black text-sm hover:bg-[#13a04c] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-md mb-3" />
        <CheckoutButton plan="basic"
          label={`QUERO APENAS 40 MODELOS — R$ ${siteConfig.prices.basic.toFixed(2).replace('.', ',')}`}
           className="w-full text-gray-400 hover:text-gray-600 text-xs font-semibold underline decoration-dashed transition-colors uppercase" />
        </div>
      </div>
    </section>
  );
}
