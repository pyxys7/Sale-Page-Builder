import { ListChecks, Calculator, FolderOpen, Send } from 'lucide-react';

export function ProcessSteps() {
  const steps = [
    {
      Icon: ListChecks,
      label: "SELECIONE",
      desc: "Escolha entre os 80 modelos quais arranjos farão parte do seu catálogo.",
    },
    {
      Icon: Calculator,
      label: "PRECIFIQUE",
      desc: "Organize os custos e defina preços para opções econômica, clássica e premium.",
    },
    {
      Icon: FolderOpen,
      label: "ORGANIZE",
      desc: "Transforme referências soltas em uma seleção clara de produtos para apresentar aos clientes.",
    },
    {
      Icon: Send,
      label: "OFEREÇA",
      desc: "Use as mensagens prontas para enviar suas opções pelo WhatsApp e conduzir o atendimento.",
    },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-2xl mx-auto px-5">
        <h2 data-reveal className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight text-center mb-8">
          DO MODELO AO PEDIDO EM 4 ETAPAS
        </h2>

        {/* Desktop */}
        <div className="hidden sm:grid grid-cols-4 gap-0 relative">
          <div className="absolute top-[28px] left-[12.5%] right-[12.5%] h-0.5 bg-gray-200 z-0" />
          {steps.map(({ Icon, label, desc }, i) => (
            <div key={i} data-reveal="card" className="flex flex-col items-center text-center px-3 relative z-10">
              <div className="w-14 h-14 rounded-full bg-[#125386] flex items-center justify-center mb-3 border-4 border-white shadow-md">
                <Icon size={22} className="text-white" />
              </div>
              <div className="font-black text-xs text-[#125386] uppercase mb-1">{label}</div>
              <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Mobile */}
        <div className="sm:hidden space-y-0 relative">
          <div className="absolute left-6 top-7 bottom-7 w-0.5 bg-gray-200 z-0" />
          {steps.map(({ Icon, label, desc }, i) => (
            <div key={i} data-reveal="card" className="flex items-start gap-4 pb-6 relative z-10">
              <div className="w-12 h-12 rounded-full bg-[#125386] flex items-center justify-center flex-shrink-0 border-4 border-white shadow-md">
                <Icon size={18} className="text-white" />
              </div>
              <div className="pt-2">
                <div className="font-black text-sm text-[#125386] uppercase mb-1">{label}</div>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
