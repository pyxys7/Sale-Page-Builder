import { Check } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

const borderColors = [
  '#E5252A', // 1 - vermelho
  '#125386', // 2 - azul
  '#17B957', // 3 - verde
  '#F59E0B', // 4 - âmbar
  '#8B5CF6', // 5 - roxo
  '#0891B2', // 6 - teal
];

const labelBgColors = [
  '#E5252A',
  '#125386',
  '#17B957',
  '#F59E0B',
  '#8B5CF6',
  '#0891B2',
];

export function Bonus() {
  const bonuses = [
    {
      num: 1,
      title: "MANUAL DE MONTAGEM",
      tagline: "Do preparo ao acabamento, passo a passo.",
      image: "/assets/bonus-manual.png",
      oldPrice: "R$ 29",
      benefits: [
        "Sequência de montagem explicada",
        "Tipos de materiais por arranjo",
        "Técnicas básicas de acabamento",
      ],
    },
    {
      num: 2,
      title: "GUIA COMO LUCRAR MAIS",
      tagline: "Estratégias práticas para aumentar sua margem.",
      image: "/assets/bonus-lucrar.png",
      oldPrice: "R$ 37",
      benefits: [
        "Como comprar flores com mais estratégia",
        "Como aproveitar sobras de materiais",
        "Como aumentar margem sem subir preço",
      ],
    },
    {
      num: 3,
      title: "MATERIAL DE PRECIFICAÇÃO",
      tagline: "Ficha prática para registrar custos e calcular preços.",
      image: "/assets/bonus-planilha.png",
      oldPrice: "R$ 47",
      benefits: [
        "Registre seus custos de forma organizada",
        "Calcule o preço de venda com base na margem",
        "Analise o resultado de cada tipo de arranjo",
      ],
    },
    {
      num: 4,
      title: "PACK WHATSAPP",
      tagline: "Mensagens prontas para copiar e usar.",
      image: "/assets/bonus-whatsapp.jpeg",
      oldPrice: "R$ 19",
      benefits: [
        "Mensagens para apresentar orçamentos",
        "Scripts para responder objeções",
        "Textos para fechar pedidos",
      ],
    },
    {
      num: 5,
      title: "CALENDÁRIO DE DATAS",
      tagline: "Planeje campanhas antes das datas chegarem.",
      image: "/assets/bonus-calendario.png",
      oldPrice: "R$ 19",
      benefits: [
        "Datas comemorativas do ano",
        "Espaço para planejar campanhas",
        "Antecipação de momentos sazonais",
      ],
    },
    {
      num: 6,
      title: "GUIA COMECE AQUI",
      tagline: "Por onde começar e como usar tudo do pacote.",
      image: "/assets/bonus-guia.jpeg",
      oldPrice: "R$ 9",
      benefits: [
        "Sequência de uso dos materiais",
        "Por onde começar se for iniciante",
        "Como montar sua seleção de modelos",
      ],
    },
  ];

  return (
    <section id="bonus" className="py-12 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-5">

        <div className="text-center mb-6">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight mb-2.5">
            LEVE JUNTO:
          </h2>
          <p className="text-gray-500 text-sm">
            Cada material ajuda em uma etapa: montagem, precificação, atendimento ou planejamento.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {bonuses.map((bonus, idx) => (
            <div
              key={bonus.num}
              className="bg-white rounded-[18px] flex flex-col overflow-hidden"
              style={{ border: `2px solid ${borderColors[idx]}` }}
            >
              {/* Colored label */}
              <div
                className="text-white text-center text-xs font-black uppercase py-1.5 tracking-widest"
                style={{ backgroundColor: labelBgColors[idx] }}
              >
                BÔNUS {bonus.num}
              </div>

              {/* Image */}
              <div className="flex items-center justify-center pt-5 px-5 pb-3 h-36">
                <img
                  src={bonus.image}
                  alt={bonus.title}
                  className="max-h-full max-w-full object-contain drop-shadow-md"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="px-5 pb-0 flex-1 flex flex-col">
                <h3 className="font-black text-sm text-[#125386] uppercase leading-tight mb-1 text-center">
                  {bonus.title}
                </h3>
                <p className="text-gray-500 text-xs italic text-center mb-3">
                  {bonus.tagline}
                </p>

                <ul className="space-y-1.5 flex-1">
                  {bonus.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check size={13} className="text-[#17B957] flex-shrink-0 mt-0.5" strokeWidth={3} />
                      <span className="text-gray-600 text-xs leading-snug">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price box */}
              <div className="m-4 mt-4 bg-[#FFF8E8] rounded-[10px] px-4 py-3 flex items-center justify-center gap-2">
                <span className="text-[#E5252A] text-xs font-bold line-through">{bonus.oldPrice}</span>
                <ArrowRight size={14} className="text-[#17B957]" />
                <span className="text-[#17B957] font-black text-sm uppercase">GRÁTIS</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
