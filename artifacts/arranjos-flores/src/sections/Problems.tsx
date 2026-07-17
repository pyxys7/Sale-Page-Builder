import { LayoutGrid, DollarSign, MessageSquare, CalendarClock } from 'lucide-react';

export function Problems() {
  const cards = [
    {
      icon: LayoutGrid,
      title: "PRODUTOS DESORGANIZADOS",
      text: "Você tem várias referências salvas, mas não sabe quais modelos colocar no seu catálogo.",
    },
    {
      icon: DollarSign,
      title: "PREÇO NO ACHISMO",
      text: "Você tem medo de cobrar caro ou descobre depois que trabalhou muito e ganhou pouco.",
    },
    {
      icon: MessageSquare,
      title: "CLIENTE INDECISO",
      text: "Você envia várias fotos pelo WhatsApp, o cliente fica confuso e a conversa não avança.",
    },
    {
      icon: CalendarClock,
      title: "DIVULGAÇÃO DE ÚLTIMA HORA",
      text: "As datas comemorativas chegam e você ainda não definiu modelos, preços e mensagens.",
    },
  ];

  return (
    <section className="py-12 bg-[#F8FAFC]">
      <div className="max-w-2xl mx-auto px-5">

        <div className="text-center mb-5">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight mb-2.5">
            VOCÊ SABE MONTAR ARRANJOS, MAS AINDA VENDE NO IMPROVISO?
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            O problema nem sempre é falta de habilidade com flores. Muitas vezes, o que falta é
            transformar essa habilidade em produtos organizados, precificados e fáceis de apresentar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div key={i} className="bg-white rounded-[18px] p-5 border border-gray-100 shadow-sm">
                <div className="w-11 h-11 rounded-[12px] bg-[#DCEEFF] flex items-center justify-center mb-3">
                  <Icon size={22} className="text-[#125386]" />
                </div>
                <h3 className="font-black text-sm text-[#132238] uppercase mb-2">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{card.text}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
