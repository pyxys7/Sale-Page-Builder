import { Check, Star } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';
import { siteConfig } from '../config/site';

export function Plans() {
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

  return (
    <section id="planos" className="py-12 bg-white">
      <div className="max-w-2xl mx-auto px-5">

        <div className="text-center mb-6">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight mb-2.5">
            ESCOLHA COMO DESEJA COMEÇAR
          </h2>
        </div>

        <div className="flex flex-col gap-4">

          {/* PREMIUM */}
          <div className="bg-white rounded-[18px] border-2 border-[#17B957] shadow-md relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#17B957] text-white font-black text-xs py-1 px-5 rounded-full flex items-center gap-1.5 whitespace-nowrap">
              <Star size={10} fill="currentColor" /> MAIS ESCOLHIDO <Star size={10} fill="currentColor" />
            </div>

            <div className="p-5 pt-7">
              <h3 className="font-black text-xl text-[#132238] uppercase text-center mb-1">
                KIT CATÁLOGO VENDEDOR COMPLETO
              </h3>
              <p className="text-gray-500 text-xs text-center mb-4">
                Para quem quer escolher modelos, organizar preços e começar a apresentar seus arranjos pelo WhatsApp.
              </p>

              {/* Mockup image */}
              <div className="flex justify-center mb-5">
                <img
                  src="/assets/mockup-preview.png"
                  alt="Conteúdo do kit completo"
                  className="w-full max-w-sm rounded-[12px] object-contain drop-shadow-md"
                  loading="lazy"
                />
              </div>

              {/* Bullet points */}
              <ul className="space-y-2.5 mb-6">
                {premiumItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-[#17B957] flex items-center justify-center flex-shrink-0">
                      <Check size={9} className="text-white" strokeWidth={3.5} />
                    </div>
                    <span className="text-[#132238] text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Price above button */}
              <div className="text-center mb-4">
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <span className="text-[#E5252A] font-bold text-base line-through">de R$ 140,00</span>
                  <span className="bg-[#d1fae5] text-[#15803d] font-black text-xl px-3 py-1 rounded-[8px]">
                    por apenas R$ {siteConfig.prices.premium.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              <CheckoutButton
                plan="premium"
                label="QUERO O KIT COMPLETO"
                className="w-full h-14 bg-[#17B957] text-white rounded-[14px] font-black text-sm hover:bg-[#13a04c] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-sm"
              />
              <p className="text-center text-[10px] text-gray-400 uppercase mt-2 font-medium">
                Após a confirmação do pagamento, você recebe por e-mail o link de acesso ao Google Drive.
              </p>
            </div>
          </div>

          {/* BASIC */}
          <div className="bg-white rounded-[18px] border border-gray-200 shadow-sm p-5">
            <h3 className="font-black text-lg text-gray-500 uppercase text-center mb-1">
              CATÁLOGO INICIAL
            </h3>
            <p className="text-gray-400 text-xs text-center mb-4">
              Para quem quer apenas uma seleção de modelos para inspiração e adaptação.
            </p>

            {/* Basic mockup image */}
            <div className="flex justify-center mb-4">
              <img
                src="/assets/basic-mockup.jpeg"
                alt="Catálogo inicial"
                className="w-full max-w-[260px] rounded-[12px] object-contain drop-shadow-md"
                loading="lazy"
              />
            </div>

            <div className="text-center mb-4">
              <div className="font-montserrat font-black text-3xl text-gray-600">
                R$ {siteConfig.prices.basic.toFixed(2).replace('.', ',')}
              </div>
            </div>

            <ul className="mb-5">
              <li className="flex items-center gap-2.5">
                <Check size={14} className="text-gray-400 flex-shrink-0" />
                <span className="text-gray-600 text-sm">40 modelos de arranjos florais em PDF</span>
              </li>
            </ul>

            <CheckoutButton
              plan="basic"
              label="QUERO 40 MODELOS"
              className="w-full h-14 bg-white border-2 border-gray-200 text-gray-500 rounded-[14px] font-bold text-sm hover:border-gray-300 hover:bg-gray-50 transition-all uppercase"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
