import { Check } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';

export function Hero() {
  return (
    <section className="bg-[#0F4C81] text-white">

      {/* 1. Red scarcity strip */}
      <div className="bg-red-600 text-white text-center py-2 px-4 text-xs sm:text-sm font-black uppercase tracking-wide">
        ⚡ OFERTA ESPECIAL DISPONÍVEL APENAS HOJE — 17/07/2026
      </div>

      <div className="max-w-lg mx-auto px-5 pt-8 pb-10 flex flex-col items-center text-center">

        {/* 2. Headline */}
        <h1 className="font-montserrat font-black text-3xl sm:text-4xl leading-[1.12] uppercase mb-2.5">
          <span className="text-[#F4C542]">80 ARRANJOS DE FLORES</span>{' '}
          PARA CRIAR, ADAPTAR E{' '}
          <span className="text-[#F4C542]">VENDER COM LUCRO</span>
        </h1>

        {/* 3. Subheadline */}
        <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-5">
          Catálogo completo em PDF com modelos prontos para inspiração, ferramentas
          de precificação e materiais para atender e vender — acesse agora pelo celular,
          tablet ou computador.
        </p>

        {/* 4. Mockup */}
        <div className="relative w-full max-w-xs mb-5 flex items-end justify-center">
          <img
            src="/assets/arranjos-41-80.png"
            alt="Arranjos 41-80"
            className="absolute bottom-0 left-0 w-[38%] drop-shadow-2xl -rotate-6"
          />
          <img
            src="/assets/arranjos-1-40.png"
            alt="Arranjos 1-40"
            className="relative z-10 w-[50%] drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
          />
          <img
            src="/assets/manual-montagem.png"
            alt="Manual de Montagem"
            className="absolute bottom-0 right-0 w-[34%] drop-shadow-2xl rotate-6"
          />
        </div>

        {/* 5. Short text */}
        <p className="text-[#F4C542] font-bold text-sm uppercase mb-4">
          MODELOS E FERRAMENTAS PARA COMEÇAR A LUCRAR AINDA HOJE.
        </p>

        {/* 6. 3 bullets */}
        <ul className="w-full text-left space-y-3 mb-6">
          {[
            "80 modelos de arranjos florais prontos em PDF",
            "Planilha de precificação para calcular o preço certo",
            "Pack WhatsApp com mensagens prontas para vender",
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-[#16A34A] flex items-center justify-center flex-shrink-0">
                <Check size={11} className="text-white" strokeWidth={3.5} />
              </div>
              <span className="text-blue-100 text-sm leading-snug">{item}</span>
            </li>
          ))}
        </ul>

        {/* 7. CTA Button */}
        <div className="w-full flex flex-col items-center gap-3">
          <CheckoutButton
            plan="premium"
            label="SIM! QUERO ACESSAR O PACOTE AGORA"
            className="w-full h-14 bg-[#16A34A] text-white rounded-[14px] font-black text-base shadow-lg hover:bg-[#15803d] hover:-translate-y-0.5 transition-all uppercase tracking-wide"
          />

          {/* 8. Small text */}
          <p className="text-blue-200 font-bold text-xs uppercase">
            ACESSO IMEDIATO POR APENAS R$ 29,90
          </p>
          <p className="text-blue-300 text-xs">
            Você recebe tudo na hora, direto no seu{' '}
            <span className="text-green-400 font-bold">WhatsApp</span>{' '}
            e no seu{' '}
            <span className="text-red-300 font-bold">e-mail</span>
          </p>
        </div>

      </div>
    </section>
  );
}
