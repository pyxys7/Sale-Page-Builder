import { Check, Star } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';
import { siteConfig } from '../config/site';

export function Plans() {
  return (
    <section id="planos" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl text-brand-verde-escuro uppercase tracking-tight mb-4">
            ESCOLHA O MELHOR PLANO PARA VOCÊ
          </h2>
          <p className="font-bold text-gray-600 text-lg uppercase leading-relaxed">
            VOCÊ PODE COMEÇAR PELO CATÁLOGO BÁSICO OU GARANTIR O PACOTE PREMIUM COMPLETO COM TODOS OS BÔNUS E FERRAMENTAS.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-stretch justify-center">
          
          {/* BASIC PLAN */}
          <div className="w-full lg:w-[400px] bg-white rounded-2xl border-2 border-gray-200 p-8 flex flex-col hover:border-gray-300 transition-colors mt-0 lg:mt-8">
            <div className="text-center mb-8 pb-8 border-b border-gray-100">
              <h3 className="font-black text-2xl text-gray-600 uppercase mb-4">
                PLANO BÁSICO
              </h3>
              <div className="text-gray-500 font-bold text-sm uppercase mb-1">
                ACESSO APENAS AO CATÁLOGO
              </div>
              <div className="font-montserrat font-black text-4xl text-brand-verde-escuro">
                R$ {siteConfig.prices.basic.toFixed(2).replace('.', ',')}
              </div>
            </div>

            <div className="flex-1">
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check size={20} className="text-gray-400 shrink-0" />
                  <span className="font-bold text-gray-600 uppercase text-sm">
                    40 MODELOS DE ARRANJOS FLORAIS EM PDF
                  </span>
                </li>
                <li className="flex items-start gap-3 opacity-30">
                  <span className="w-5 h-5 flex items-center justify-center shrink-0 text-red-500 font-bold">X</span>
                  <span className="font-bold text-gray-500 uppercase text-sm line-through">
                    MANUAL DE MONTAGEM
                  </span>
                </li>
                <li className="flex items-start gap-3 opacity-30">
                  <span className="w-5 h-5 flex items-center justify-center shrink-0 text-red-500 font-bold">X</span>
                  <span className="font-bold text-gray-500 uppercase text-sm line-through">
                    PLANILHA DE PRECIFICAÇÃO
                  </span>
                </li>
                <li className="flex items-start gap-3 opacity-30">
                  <span className="w-5 h-5 flex items-center justify-center shrink-0 text-red-500 font-bold">X</span>
                  <span className="font-bold text-gray-500 uppercase text-sm line-through">
                    OUTROS BÔNUS EXCLUSIVOS
                  </span>
                </li>
              </ul>
            </div>

            <CheckoutButton 
              plan="basic" 
              label="ACESSAR PLANO BÁSICO" 
              className="w-full py-4 border-2 border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 bg-white"
            />
          </div>

          {/* PREMIUM PLAN */}
          <div className="w-full lg:w-[480px] bg-gradient-to-b from-brand-azul-premium to-brand-azul-escuro rounded-2xl p-1 shadow-2xl relative transform lg:-translate-y-4">
            
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-verde-principal text-brand-texto font-black uppercase tracking-widest text-xs py-2 px-6 rounded-full border-2 border-white shadow-lg flex items-center gap-2 whitespace-nowrap">
              <Star size={14} fill="currentColor" /> MAIS ESCOLHIDO <Star size={14} fill="currentColor" />
            </div>

            <div className="bg-[#0A2647]/40 h-full rounded-xl p-8 flex flex-col border border-white/10 backdrop-blur-sm">
              <div className="text-center mb-6 pb-6 border-b border-white/10">
                <h3 className="font-black text-3xl text-white uppercase mb-3 text-shadow-sm">
                  PLANO PREMIUM
                </h3>
                <p className="text-brand-verde-principal font-bold text-sm uppercase px-4">
                  TUDO O QUE VOCÊ PRECISA PARA CRIAR, PRECIFICAR, DIVULGAR E VENDER.
                </p>
              </div>

              <div className="flex-1 mb-8">
                <ul className="space-y-3">
                  {[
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
                    "GARANTIA DE 7 DIAS"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-0.5">
                        <Check size={18} className="text-brand-verde-principal shrink-0" strokeWidth={3} />
                      </div>
                      <span className="font-bold text-white uppercase text-sm leading-tight">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center bg-black/20 rounded-xl p-6 border border-white/5 mb-6">
                <div className="text-white/60 font-bold text-xs uppercase mb-1">
                  VALOR TOTAL DOS MATERIAIS
                </div>
                <div className="text-red-400 font-bold line-through mb-2">
                  DE R$ {siteConfig.prices.reference.toFixed(2).replace('.', ',')}
                </div>
                <div className="text-white font-bold text-sm uppercase mb-1">
                  POR APENAS
                </div>
                <div className="font-montserrat font-black text-5xl text-brand-verde-principal drop-shadow-md">
                  R$ {siteConfig.prices.premium.toFixed(2).replace('.', ',')}
                </div>
              </div>

              <CheckoutButton 
                plan="premium" 
                label="GARANTIR PACOTE COMPLETO" 
                className="w-full py-5 bg-brand-verde-principal text-brand-texto rounded-xl text-lg shadow-[0_5px_15px_rgba(25,200,117,0.3)] hover:bg-[#15a862] hover:scale-[1.02] active:scale-95 border-2 border-[#15a862]"
              />
              <p className="mt-4 text-center text-[10px] font-bold text-white/50 uppercase tracking-wider">
                ACESSO DIGITAL ENVIADO APÓS A CONFIRMAÇÃO DO PAGAMENTO.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
