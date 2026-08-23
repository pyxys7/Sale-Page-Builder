import { Check, Star } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';
import { siteConfig } from '../config/site';

const premiumItems = [
  "80 modelos de arranjos florais",
  "Manual de montagem",
  "Guia Como Lucrar Mais",
  "Material de precificação",
  "Pack WhatsApp",
  "Calendário de datas comerciais",
  "Guia Comece Aqui",
  "Acesso pelo Google Drive",
  "Garantia de 7 dias",
];

export function Plans() {
  return (
    <section id="planos" className="py-12 bg-white">
      <div className="max-w-2xl mx-auto px-5">
        <h2 data-reveal className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight text-center mb-6">
          ESCOLHA COMO DESEJA COMEÇAR
        </h2>

        <div className="flex flex-col gap-4">

          {/* PREMIUM */}
          <div data-reveal="card" className="bg-white rounded-[18px] border-2 border-[#17B957] shadow-md relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#17B957] text-white font-black text-xs py-1 px-5 rounded-full flex items-center gap-1.5 whitespace-nowrap">
              <Star size={10} fill="currentColor" /> MAIS ESCOLHIDO <Star size={10} fill="currentColor" />
            </div>
            <div className="p-5 pt-7">
              <h3 className="font-black text-xl text-[#132238] uppercase text-center mb-1">KIT CATÁLOGO VENDEDOR COMPLETO</h3>
              <p className="text-gray-500 text-xs text-center mb-4">Para quem quer escolher modelos, organizar preços e começar a apresentar seus arranjos pelo WhatsApp.</p>
              <div className="flex justify-center mb-5">
                <img data-reveal="image" src="/assets/premium-card-new.jpeg" alt="Conteúdo do kit completo" className="w-full max-w-sm rounded-[12px] object-contain drop-shadow-md" loading="lazy" style={{ '--reveal-delay': '80ms' } as React.CSSProperties} />
              </div>
              <ul data-reveal className="space-y-2.5 mb-6" style={{ '--reveal-delay': '160ms' } as React.CSSProperties}>
                {premiumItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-[#17B957] flex items-center justify-center flex-shrink-0">
                      <Check size={9} className="text-white" strokeWidth={3.5} />
                    </div>
                    <span className="text-[#132238] text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div data-reveal className="text-center mb-4" style={{ '--reveal-delay': '240ms' } as React.CSSProperties}>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <span className="text-[#E5252A] font-bold text-base line-through">de R$ 140,00</span>
                  <span className="bg-[#d1fae5] text-[#15803d] font-black text-xl px-3 py-1 rounded-[8px]">
                    por apenas R$ {siteConfig.prices.premium.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>
              <div data-reveal="image" style={{ '--reveal-delay': '320ms' } as React.CSSProperties}>
              <CheckoutButton plan="premium" label="QUERO O KIT COMPLETO"
                className="w-full h-14 bg-[#17B957] text-white rounded-[14px] font-black text-sm hover:bg-[#13a04c] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-sm" />
              </div>
              <p className="text-center text-[10px] text-gray-400 uppercase mt-2 font-medium">
                Após a confirmação do pagamento, você recebe por e-mail o link de acesso ao Google Drive.
              </p>
            </div>
          </div>

          {/* BASIC */}
          <div data-reveal="card" className="bg-white rounded-[18px] border border-gray-200 shadow-sm p-5">
            <h3 className="font-black text-lg text-gray-500 uppercase text-center mb-1">CATÁLOGO INICIAL</h3>
              <p className="text-gray-400 text-xs text-center mb-4">Para quem quer começar com uma seleção prática de arranjos.</p>
            <div className="flex justify-center mb-4">
               <img data-reveal="image" src="/assets/basic-card-new.png" alt="Catálogo inicial" className="w-full max-w-[260px] rounded-[12px] object-contain drop-shadow-md" loading="lazy" style={{ '--reveal-delay': '80ms' } as React.CSSProperties} />
            </div>
              <div data-reveal className="text-center mb-4" style={{ '--reveal-delay': '160ms' } as React.CSSProperties}>
              <div className="font-montserrat font-black text-3xl text-gray-600">
                R$ {siteConfig.prices.basic.toFixed(2).replace('.', ',')}
              </div>
            </div>
            <ul data-reveal className="mb-5" style={{ '--reveal-delay': '240ms' } as React.CSSProperties}>
              <li className="flex items-center gap-2.5">
                <Check size={14} className="text-gray-400 flex-shrink-0" />
                 <span className="text-gray-600 text-sm">Rápido e Prático</span>
               </li>
               <li className="flex items-center gap-2.5">
                 <Check size={14} className="text-gray-400 flex-shrink-0" />
                 <span className="text-gray-600 text-sm">Organizado e Transformador</span>
               </li>
               <li className="flex items-center gap-2.5">
                 <Check size={14} className="text-gray-400 flex-shrink-0" />
                 <span className="text-gray-600 text-sm">80 Arranjos Florais</span>
              </li>
            </ul>
            <div data-reveal="image" style={{ '--reveal-delay': '320ms' } as React.CSSProperties}>
            <CheckoutButton plan="basic" label="QUERO 80 MODELOS"
              className="w-full h-14 bg-white border-2 border-gray-200 text-gray-500 rounded-[14px] font-bold text-sm hover:border-gray-300 hover:bg-gray-50 transition-all uppercase" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
