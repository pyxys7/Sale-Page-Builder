import { 
  RefreshCw, 
  Tag, 
  Calculator, 
  Images, 
  Megaphone, 
  CalendarClock, 
  Package, 
  TrendingDown,
  AlertTriangle,
  XCircle,
  AlertOctagon
} from 'lucide-react';

export function Problems() {
  const problems = [
    {
      icon: RefreshCw,
      color: "text-brand-rosa",
      bg: "bg-brand-rosa/10",
      alert: AlertTriangle,
      text: "VOCÊ ACABA CRIANDO SEMPRE OS MESMOS MODELOS DE ARRANJOS."
    },
    {
      icon: Tag,
      color: "text-brand-terracota",
      bg: "bg-brand-terracota/10",
      alert: XCircle,
      text: "NÃO SABE EXATAMENTE QUANTO COBRAR POR CADA ARRANJO."
    },
    {
      icon: Calculator,
      color: "text-brand-vermelho",
      bg: "bg-brand-vermelho/10",
      alert: AlertOctagon,
      text: "CALCULA APENAS AS FLORES E ESQUECE DE INCLUIR OUTROS CUSTOS."
    },
    {
      icon: Images,
      color: "text-brand-terracota",
      bg: "bg-brand-terracota/10",
      alert: XCircle,
      text: "ENVIA VÁRIAS FOTOS SOLTAS E O CLIENTE NÃO CONSEGUE DECIDIR."
    },
    {
      icon: Megaphone,
      color: "text-brand-rosa",
      bg: "bg-brand-rosa/10",
      alert: AlertTriangle,
      text: "NÃO SABE O QUE PUBLICAR NO INSTAGRAM OU COMO OFERTAR NO WHATSAPP."
    },
    {
      icon: CalendarClock,
      color: "text-brand-vermelho",
      bg: "bg-brand-vermelho/10",
      alert: XCircle,
      text: "COMEÇA A PREPARAR CAMPANHAS APENAS EM CIMA DA DATA COMERCIAL."
    },
    {
      icon: Package,
      color: "text-brand-terracota",
      bg: "bg-brand-terracota/10",
      alert: AlertOctagon,
      text: "TEM DIFICULDADE PARA APRESENTAR OPÇÕES ECONÔMICA, CLÁSSICA E PREMIUM."
    },
    {
      icon: TrendingDown,
      color: "text-brand-vermelho",
      bg: "bg-brand-vermelho/10",
      alert: XCircle,
      text: "NÃO CONSEGUE VISUALIZAR CLARAMENTE QUANTO REALMENTE LUCROU NO MÊS."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl text-brand-verde-escuro uppercase tracking-tight mb-6">
            SE VOCÊ TRABALHA COM FLORES, PROVAVELMENTE JÁ PASSOU POR ISSO...
          </h2>
          <p className="font-bold text-gray-600 text-lg uppercase leading-relaxed">
            CRIAR UM ARRANJO BONITO É APENAS UMA PARTE DO TRABALHO. PARA TRANSFORMAR FLORES EM VENDAS, TAMBÉM É PRECISO TER IDEIAS, CALCULAR PREÇOS E APRESENTAR BOAS OPÇÕES AO CLIENTE.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            const AlertIcon = problem.alert;
            
            return (
              <div 
                key={index} 
                className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-start gap-5 relative overflow-hidden group"
              >
                <div className={`absolute top-0 right-0 w-2 h-full ${problem.bg}`}></div>
                
                <div className={`w-14 h-14 rounded-full flex-shrink-0 flex items-center justify-center ${problem.bg} ${problem.color}`}>
                  <Icon size={28} strokeWidth={2.5} />
                </div>
                
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertIcon size={16} className={problem.color} />
                    <span className={`text-xs font-black uppercase tracking-widest ${problem.color}`}>
                      ERRO COMUM
                    </span>
                  </div>
                  <p className="font-bold text-gray-800 uppercase leading-snug">
                    {problem.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center bg-gray-50 border border-gray-100 p-8 rounded-2xl max-w-4xl mx-auto">
          <p className="font-black text-brand-verde-escuro text-xl sm:text-2xl uppercase">
            FOI PARA RESOLVER EXATAMENTE ESSAS ETAPAS QUE O PACOTE <span className="text-brand-verde-principal">80 ARRANJOS DE FLORES</span> FOI CRIADO.
          </p>
        </div>

      </div>
    </section>
  );
}
