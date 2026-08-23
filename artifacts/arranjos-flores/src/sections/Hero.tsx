import { Check } from 'lucide-react';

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

        <h1 data-reveal className="font-montserrat font-black text-2xl sm:text-3xl leading-[1.1] uppercase mb-3 max-w-md">
          <span className="text-[#FFCA3A]">80 MODELOS</span> PARA VOCÊ
          MONTAR SEU CATÁLOGO DE ARRANJOS
        </h1>

        <p data-reveal className="text-green-200 text-sm sm:text-[15px] leading-relaxed mb-5 max-w-md" style={{ '--reveal-delay': '90ms' } as React.CSSProperties}>
          Escolha seus modelos, organize os preços e use mensagens prontas para apresentar
          seus arranjos pelo WhatsApp.
        </p>

        <div data-reveal="image" className="relative w-full max-w-xs mb-6" style={{ '--reveal-delay': '140ms' } as React.CSSProperties}>
          <img
            src="/assets/mockup-preview-new.png"
            alt="Conteúdo do pacote completo"
            className="w-full rounded-[12px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] object-contain"
          />
        </div>

        <ul data-reveal className="w-full text-left space-y-3 mb-6" style={{ '--reveal-delay': '200ms' } as React.CSSProperties}>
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

        <button data-reveal="image"
          onClick={scrollToPlans}
          style={{ '--reveal-delay': '260ms' } as React.CSSProperties}
          className="w-full h-14 bg-[#17B957] text-white rounded-[14px] font-black text-sm sm:text-base shadow-lg hover:bg-[#13a04c] hover:-translate-y-0.5 transition-all uppercase tracking-wide mb-3"
        >
          QUERO AGORA
        </button>

        <p className="text-[#FFCA3A] font-black text-sm uppercase mb-1">
          ACESSO DIGITAL POR R$ 29,90
        </p>
        <p className="text-green-300 text-xs leading-relaxed mb-4">
          Após a confirmação do pagamento, você recebe por e-mail o link de acesso ao Google Drive.
        </p>

        <button
          onClick={scrollToPlans}
          className="text-green-400 hover:text-white text-xs font-bold underline decoration-dashed transition-colors uppercase"
        >
          QUERO 80 MODELOS POR R$ 10,90
        </button>

      </div>
    </section>
  );
}
