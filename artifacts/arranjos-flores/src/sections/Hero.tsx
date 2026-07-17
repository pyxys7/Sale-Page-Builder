import { Check, Target } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';

export function Hero() {
  return (
    <section className="bg-[#0d2b1a] text-white">

      {/* ── Main hero body ── */}
      {/* pt accounts for sticky header (~64px nav) + announcement bar (~32px) */}
      <div className="max-w-2xl mx-auto px-5 sm:px-8 pt-28 pb-12 flex flex-col items-center text-center">

        {/* Headline */}
        <h1 className="font-montserrat font-black text-3xl sm:text-4xl md:text-5xl leading-[1.12] uppercase mb-5">
          <span className="text-[#FFD700]">80 ARRANJOS DE FLORES</span>{' '}
          <span className="text-white">PARA CRIAR, ADAPTAR E</span>{' '}
          <span className="text-[#19C875]">VENDER</span>{' '}
          <span className="text-white">COM</span>{' '}
          <span className="text-[#FFD700]">LUCRO DE VERDADE</span>
        </h1>

        {/* Sub-description */}
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl mb-8">
          Tenha acesso a um catálogo completo de modelos florais, orientações de
          montagem e materiais práticos para calcular preços, divulgar seu trabalho
          e atender clientes — tudo em PDF, pronto para acessar no celular,
          computador ou imprimir quando quiser.
        </p>

        {/* Product mockup image */}
        <div className="relative w-full max-w-sm sm:max-w-md mb-8 flex items-end justify-center">
          {/* Back item */}
          <img
            src="/assets/arranjos-41-80.png"
            alt="Arranjos 41-80"
            className="absolute bottom-0 left-0 w-2/5 drop-shadow-2xl -rotate-6 translate-y-2"
          />
          {/* Front center item */}
          <img
            src="/assets/arranjos-1-40.png"
            alt="Arranjos 1-40"
            className="relative z-10 w-[52%] drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
          />
          {/* Right accent */}
          <img
            src="/assets/manual-montagem.png"
            alt="Manual de Montagem"
            className="absolute bottom-0 right-0 w-[35%] drop-shadow-2xl rotate-6 translate-y-2"
          />
          {/* Top floating badge */}
          <div className="absolute -top-4 -right-2 z-20 bg-[#FFD700] text-[#0d2b1a] font-black uppercase text-[10px] sm:text-xs px-3 py-2 rounded-full shadow-xl border-2 border-white rotate-[-6deg]">
            6 BÔNUS EXCLUSIVOS
          </div>
        </div>

        {/* Bullet points */}
        <ul className="w-full max-w-md text-left space-y-4 mb-8">
          <li className="flex items-start gap-3">
            <Target size={22} className="text-[#FFD700] flex-shrink-0 mt-0.5" />
            <span className="text-white text-sm sm:text-base font-bold leading-snug">
              Um material completo para criar arranjos profissionais sem precisar de
              curso caro ou experiência prévia.
            </span>
          </li>
          {[
            "80 modelos de arranjos prontos para inspiração e adaptação",
            "Manual de montagem passo a passo com materiais e técnicas",
            "Planilha de precificação para saber o preço certo de cada peça",
            "Material 100% digital, com acesso imediato e pronto para imprimir",
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 mt-0.5 rounded-full bg-[#19C875] flex items-center justify-center">
                <Check size={12} className="text-[#0d2b1a]" strokeWidth={3.5} />
              </div>
              <span className="text-gray-200 text-sm sm:text-base leading-snug">{item}</span>
            </li>
          ))}
        </ul>

        {/* CTA button */}
        <div className="w-full max-w-md flex flex-col items-center gap-3">
          <CheckoutButton
            plan="premium"
            label="SIM! QUERO ACESSAR O PACOTE AGORA"
            className="w-full h-16 bg-[#19C875] text-[#0d2b1a] text-base sm:text-lg font-black rounded-xl shadow-[0_8px_30px_rgba(25,200,117,0.45)] border-2 border-[#15a862] hover:bg-[#15a862] hover:-translate-y-1 transition-all uppercase tracking-wide"
          />
          <p className="text-[#19C875] font-black text-sm uppercase">
            ACESSO IMEDIATO POR APENAS R$ 29,90
          </p>
          <p className="text-gray-400 text-xs font-medium">
            Você recebe tudo na hora, direto no seu{' '}
            <span className="inline-flex items-center gap-1 text-green-400 font-bold">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.556 4.122 1.528 5.852L0 24l6.336-1.504A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.796 9.796 0 01-5.007-1.375l-.36-.213-3.726.885.93-3.618-.235-.373A9.793 9.793 0 012.182 12C2.182 6.574 6.574 2.182 12 2.182S21.818 6.574 21.818 12 17.426 21.818 12 21.818z"/>
              </svg>
              WhatsApp
            </span>{' '}
            e no seu{' '}
            <span className="inline-flex items-center gap-1 text-red-400 font-bold">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              e-mail
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}
