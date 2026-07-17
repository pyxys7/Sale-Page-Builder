export function Bonus() {
  const bonuses = [
    {
      num: 1,
      title: "MANUAL DE MONTAGEM",
      desc: "Passo a passo essencial para montar arranjos mais estruturados e bonitos, do preparo da espuma à finalização.",
      image: "/assets/bonus-manual.png",
      oldPrice: "R$ 29",
    },
    {
      num: 2,
      title: "GUIA COMO LUCRAR MAIS",
      desc: "Estratégias para aumentar sua margem sem precisar aumentar o preço de tudo.",
      image: "/assets/bonus-lucrar.png",
      oldPrice: "R$ 37",
    },
    {
      num: 3,
      title: "PLANILHA DE PRECIFICAÇÃO",
      desc: "Ferramenta automática: insira os custos e ela calcula o preço de venda ideal.",
      image: "/assets/bonus-planilha.png",
      oldPrice: "R$ 47",
    },
    {
      num: 4,
      title: "PACK WHATSAPP",
      desc: "Mensagens prontas para copiar e colar, responder orçamentos e fechar vendas.",
      image: "/assets/bonus-whatsapp.jpeg",
      oldPrice: "R$ 19",
    },
    {
      num: 5,
      title: "CALENDÁRIO DE DATAS",
      desc: "Planejamento anual com as principais datas comerciais para campanhas antecipadas.",
      image: "/assets/bonus-calendario.png",
      oldPrice: "R$ 19",
    },
    {
      num: 6,
      title: "GUIA COMECE AQUI",
      desc: "Mapa rápido para usar todos os materiais do pacote da melhor forma possível.",
      image: "/assets/bonus-guia.jpeg",
      oldPrice: "R$ 9",
    },
  ];

  return (
    <section id="bonus" className="py-12 bg-white">
      <div className="max-w-2xl mx-auto px-5">

        <div className="text-center mb-5">
          <div className="inline-block bg-[#DCEEFF] text-[#0F4C81] font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-wide mb-2.5">
            BÔNUS EXCLUSIVOS
          </div>
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#1F2937] uppercase leading-tight mb-2.5">
            ALÉM DOS 80 ARRANJOS, VOCÊ RECEBE 6 MATERIAIS EXCLUSIVOS
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Ferramentas criadas para ajudar você a montar, precificar, divulgar e organizar
            seu negócio floral — tudo de graça ao garantir o Plano Premium.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {bonuses.map((bonus) => (
            <div
              key={bonus.num}
              className="bg-white rounded-[18px] p-5 border border-gray-100 shadow-sm flex gap-4 items-start hover:border-gray-200 transition-colors"
            >
              <img
                src={bonus.image}
                alt={bonus.title}
                className="w-16 h-16 object-contain flex-shrink-0 rounded-lg"
                loading="lazy"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-[#0F4C81] text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                    BÔNUS {bonus.num}
                  </span>
                </div>
                <h3 className="font-black text-sm text-[#1F2937] uppercase leading-tight mb-1">
                  {bonus.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-2">
                  {bonus.desc}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-xs line-through">{bonus.oldPrice}</span>
                  <span className="text-[#16A34A] font-black text-xs uppercase">GRÁTIS</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
