import { Gift } from 'lucide-react';

export function Bonus() {
  const bonuses = [
    {
      num: 1,
      title: "MANUAL DE MONTAGEM",
      desc: "GUIA PRÁTICO COM O PASSO A PASSO ESSENCIAL PARA MONTAR ARRANJOS MAIS ESTRUTURADOS E BONITOS, DO PREPARO DA ESPUMA À FINALIZAÇÃO.",
      image: "/assets/bonus-manual.png",
      oldPrice: "DE R$ 29"
    },
    {
      num: 2,
      title: "GUIA COMO LUCRAR MAIS",
      desc: "ESTRATÉGIAS DIRETAS PARA AUMENTAR A MARGEM DE LUCRO SEM PRECISAR AUMENTAR O PREÇO DE TUDO, APRENDENDO A COMPRAR MELHOR E APROVEITAR MATERIAIS.",
      image: "/assets/bonus-lucrar.png",
      oldPrice: "DE R$ 37"
    },
    {
      num: 3,
      title: "PLANILHA DE PRECIFICAÇÃO",
      desc: "FERRAMENTA AUTOMÁTICA ONDE VOCÊ INSERE OS CUSTOS E ELA CALCULA O PREÇO DE VENDA IDEAL PARA GARANTIR SEU LUCRO. FÁCIL DE USAR.",
      image: "/assets/bonus-planilha.png",
      oldPrice: "DE R$ 47"
    },
    {
      num: 4,
      title: "PACK WHATSAPP",
      desc: "SCRIPTS E MENSAGENS PRONTAS PARA VOCÊ COPIAR E COLAR. RESPONDA ORÇAMENTOS COM CONFIANÇA E QUEBRE AS OBJEÇÕES DOS CLIENTES.",
      image: "/assets/bonus-whatsapp.jpeg",
      oldPrice: "DE R$ 19"
    },
    {
      num: 5,
      title: "CALENDÁRIO DE DATAS",
      desc: "PLANEJAMENTO ANUAL COM AS PRINCIPAIS DATAS COMERCIAIS PARA VOCÊ PREPARAR CAMPANHAS ANTECIPADAS E NÃO PERDER OPORTUNIDADES.",
      image: "/assets/bonus-calendario.png",
      oldPrice: "DE R$ 19"
    },
    {
      num: 6,
      title: "GUIA COMECE AQUI",
      desc: "UM MAPA RÁPIDO E DIRETO PARA VOCÊ ENTENDER COMO UTILIZAR TODOS OS MATERIAIS DO PACOTE DA MELHOR FORMA, SEM SE SENTIR PERDIDA.",
      image: "/assets/bonus-guia.jpeg",
      oldPrice: "DE R$ 9"
    }
  ];

  return (
    <section id="bonus" className="py-24 bg-brand-verde-escuro relative">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 bg-brand-dourado/20 text-brand-dourado border border-brand-dourado/30 px-4 py-1.5 rounded-full uppercase font-bold text-sm tracking-widest mb-6">
            <Gift size={16} /> BÔNUS EXCLUSIVOS
          </div>
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight mb-6">
            ALÉM DOS 80 ARRANJOS, VOCÊ RECEBE 6 MATERIAIS EXCLUSIVOS
          </h2>
          <p className="font-bold text-brand-verde-claro/80 text-lg uppercase leading-relaxed max-w-3xl mx-auto">
            FERRAMENTAS CRIADAS PARA AJUDAR VOCÊ A MONTAR, PRECIFICAR, DIVULGAR E ORGANIZAR SEU NEGÓCIO FLORAL. TUDO ISSO DE GRAÇA AO GARANTIR O PLANO PREMIUM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {bonuses.map((bonus) => (
            <div key={bonus.num} className="bg-[#112F22] rounded-2xl border border-white/10 overflow-hidden flex flex-col hover:border-brand-verde-principal/50 transition-colors group">
              
              <div className="h-48 relative bg-black/20 flex items-center justify-center p-6">
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-brand-verde-principal text-brand-texto font-black text-xs px-3 py-1 rounded uppercase tracking-wider">
                    BÔNUS {bonus.num}
                  </span>
                </div>
                <img 
                  src={bonus.image} 
                  alt={bonus.title} 
                  className="h-full object-contain filter drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <h3 className="font-black text-xl text-white uppercase mb-3 leading-tight">
                  {bonus.title}
                </h3>
                <p className="font-semibold text-gray-400 text-sm uppercase mb-6 flex-1">
                  {bonus.desc}
                </p>
                
                <div className="mt-auto pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-red-400/80 font-bold line-through text-sm">
                      {bonus.oldPrice}
                    </span>
                    <span className="text-brand-verde-principal font-black text-lg">
                      HOJE GRÁTIS
                    </span>
                  </div>
                  <div className="w-full text-center bg-white/5 text-white/60 font-bold text-[10px] py-1.5 rounded uppercase tracking-widest border border-white/5">
                    INCLUÍDO NO PLANO PREMIUM
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
