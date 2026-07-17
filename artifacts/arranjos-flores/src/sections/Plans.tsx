import { Check, Star } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';
import { siteConfig } from '../config/site';

export function Plans() {
  const premiumItems = [
    "80 MODELOS DE ARRANJOS FLORAIS",
    "MANUAL DE MONTAGEM",
    "GUIA COMO LUCRAR MAIS",
    "PLANILHA DE PRECIFICAÇÃO",
    "PACK WHATSAPP",
    "CALENDÁRIO DE DATAS",
    "GUIA COMECE AQUI",
    "ACESSO PELO GOOGLE DRIVE",
    "ARQUIVOS DIGITAIS EM PDF",
    "ACESSO PELO CELULAR OU COMPUTADOR",
    "GARANTIA DE 7 DIAS",
  ];

  return (
    <section id="planos" className="py-12 bg-white">
      <div className="max-w-2xl mx-auto px-5">

        <div className="text-center mb-5">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#1F2937] uppercase leading-tight mb-2.5">
            ESCOLHA O MELHOR PLANO PARA VOCÊ
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Comece pelo catálogo básico ou garanta o pacote Premium completo com todos os bônus e ferramentas.
          </p>
        </div>

        <div className="flex flex-col gap-4">

          {/* PREMIUM — highlighted first */}
          <div className="bg-white rounded-[18px] border-2 border-[#16A34A] shadow-sm relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#16A34A] text-white font-black text-xs py-1 px-5 rounded-full flex items-center gap-1.5 whitespace-nowrap">
              <Star size={11} fill="currentColor" /> MAIS ESCOLHIDO <Star size={11} fill="currentColor" />
            </div>

            <div className="p-5 pt-7">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-black text-xl text-[#1F2937] uppercase">PLANO PREMIUM</h3>
                  <p className="text-gray-500 text-xs mt-0.5">Tudo para criar, precificar, divulgar e vender.</p>
                </div>
                <div className="text-right">
                  <div className="text-red-400 text-xs line-through font-bold">
                    DE R$ {siteConfig.prices.reference.toFixed(2).replace('.', ',')}
                  </div>
                  <div className="font-montserrat font-black text-3xl text-[#1F2937]">
                    R$ {siteConfig.prices.premium.toFixed(2).replace('.', ',')}
                  </div>
                </div>
              </div>

              <ul className="space-y-2.5 mb-5">
                {premiumItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-[#16A34A] flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-white" strokeWidth={3.5} />
                    </div>
                    <span className="text-[#1F2937] text-xs font-semibold uppercase">{item}</span>
                  </li>
                ))}
              </ul>

              <CheckoutButton
                plan="premium"
                label="GARANTIR PACOTE COMPLETO"
                className="w-full h-14 bg-[#16A34A] text-white rounded-[14px] font-black text-sm hover:bg-[#15803d] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-sm"
              />
              <p className="text-center text-[10px] text-gray-400 uppercase mt-2 font-medium">
                ACESSO DIGITAL ENVIADO APÓS A CONFIRMAÇÃO DO PAGAMENTO.
              </p>
            </div>
          </div>

          {/* BASIC */}
          <div className="bg-white rounded-[18px] border border-gray-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-black text-lg text-gray-500 uppercase">PLANO BÁSICO</h3>
                <p className="text-gray-400 text-xs mt-0.5">Acesso apenas ao catálogo.</p>
              </div>
              <div className="font-montserrat font-black text-2xl text-gray-600">
                R$ {siteConfig.prices.basic.toFixed(2).replace('.', ',')}
              </div>
            </div>

            <ul className="space-y-2.5 mb-5">
              <li className="flex items-center gap-2.5">
                <Check size={14} className="text-gray-400 flex-shrink-0" />
                <span className="text-gray-600 text-xs font-semibold uppercase">40 MODELOS DE ARRANJOS FLORAIS EM PDF</span>
              </li>
              {["MANUAL DE MONTAGEM", "PLANILHA DE PRECIFICAÇÃO", "OUTROS BÔNUS EXCLUSIVOS"].map((item, i) => (
                <li key={i} className="flex items-center gap-2.5 opacity-40">
                  <span className="text-red-400 font-bold text-xs flex-shrink-0">✕</span>
                  <span className="text-gray-500 text-xs font-semibold uppercase line-through">{item}</span>
                </li>
              ))}
            </ul>

            <CheckoutButton
              plan="basic"
              label="ACESSAR PLANO BÁSICO"
              className="w-full h-14 bg-white border-2 border-gray-200 text-gray-500 rounded-[14px] font-bold text-sm hover:border-gray-300 hover:bg-gray-50 transition-all uppercase"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
