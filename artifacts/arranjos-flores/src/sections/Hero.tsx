import { Check } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';

function getTodayDate() {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function Hero() {
  const scrollToPlans = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#153D2C] text-white">

      {/* Red scarcity bar */}
      <div className="bg-[#E5252A] text-white text-center py-2 px-4 text-xs sm:text-sm font-black uppercase tracking-wide w-full">
        OFERTA ESPECIAL DISPONÍVEL APENAS HOJE — {getTodayDate()}
      </div>

      <div className="max-w-lg mx-auto px-5 pt-8 pb-10 flex flex-col items-center text-center">

        {/* Headline */}
        <h1 className="font-montserrat font-black text-3xl sm:text-4xl leading-[1.1] uppercase mb-4">
          MONTE SEU{' '}
          <span className="text-[#FFCA3A]">CATÁLOGO DE ARRANJOS</span>
          , <span className="text-[#FFCA3A]">DEFINA SEUS PREÇOS</span>{' '}
          E COMECE A{' '}
          <span className="text-[#FFCA3A]">OFERECER PELO WHATSAPP</span>
        </h1>

        {/* Subtitle */}
        <p className="text-green-200 text-sm sm:text-[15px] leading-relaxed mb-6">
          Use 80 modelos como base para escolher seus produtos, organizar seus preços e
          apresentar opções mais claras aos clientes — sem precisar criar tudo do zero.
        </p>

        {/* Mockup */}
        <div className="relative w-full max-w-xs mb-6">
          <img
            src="/assets/mockup-preview.png"
            alt="Conteúdo do pacote completo"
            className="w-full rounded-[12px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] object-contain"
          />
        </div>

        {/* 3 benefits */}
        <ul className="w-full text-left space-y-3 mb-6">
          {[
            "80 modelos para escolher e adaptar",
            "Ferramentas para organizar custos e preços",
            "Mensagens prontas para apresentar suas opções",
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-[#17B957] flex items-center justify-center flex-shrink-0">
                <Check size={11} className="text-white" strokeWidth={3.5} />
              </div>
              <span className="text-green-100 text-sm">{item}</span>
            </li>
          ))}
        </ul>

        {/* Primary CTA */}
        <CheckoutButton
          plan="premium"
          label="QUERO MONTAR MEU CATÁLOGO AGORA"
          className="w-full h-14 bg-[#17B957] text-white rounded-[14px] font-black text-sm sm:text-base shadow-lg hover:bg-[#13a04c] hover:-translate-y-0.5 transition-all uppercase tracking-wide mb-3"
        />

        <p className="text-[#FFCA3A] font-black text-sm uppercase mb-1">
          ACESSO DIGITAL POR R$ 29,90
        </p>

        <p className="text-green-300 text-xs leading-relaxed mb-4">
          Após a confirmação do pagamento, você recebe por e-mail o link de acesso ao Google Drive.
        </p>

        {/* Secondary link */}
        <button
          onClick={scrollToPlans}
          className="text-green-400 hover:text-white text-xs font-bold underline decoration-dashed transition-colors uppercase"
        >
          QUERO APENAS 40 MODELOS POR R$ 10,90
        </button>

      </div>
    </section>
  );
}
