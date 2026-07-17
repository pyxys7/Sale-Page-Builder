import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';

export function Solution() {
  const beforeItems = [
    "POUCAS IDEIAS",
    "PREÇOS NO ACHISMO",
    "ATENDIMENTO SEM DIREÇÃO",
    "CAMPANHAS DE ÚLTIMA HORA",
    "DIFICULDADE PARA CRIAR OFERTAS",
    "POUCO CONTROLE DO LUCRO"
  ];

  const afterItems = [
    "80 MODELOS PARA CONSULTAR",
    "PREÇOS CALCULADOS",
    "MENSAGENS PRONTAS",
    "CAMPANHAS PLANEJADAS",
    "OPÇÕES ECONÔMICA, CLÁSSICA E PREMIUM",
    "CONTROLE DE CUSTOS E MARGEM"
  ];

  return (
    <section className="py-20 bg-brand-verde-claro relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl text-brand-verde-escuro uppercase tracking-tight mb-6">
            PARE DE IMPROVISAR E TENHA UM CAMINHO PRONTO PARA MONTAR, PRECIFICAR, DIVULGAR E VENDER
          </h2>
          <p className="font-bold text-gray-700 text-lg uppercase leading-relaxed max-w-3xl mx-auto">
            O PACOTE PREMIUM ENTREGA A VOCÊ UM ACERVO DE INSPIRAÇÕES FLORAIS ALINHADO ÀS FERRAMENTAS EXATAS PARA TRANSFORMAR ESSES MODELOS EM UM NEGÓCIO LUCRATIVO E ORGANIZADO.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Comparison */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-100 flex flex-col md:flex-row gap-8">
              
              {/* Before */}
              <div className="flex-1 space-y-4">
                <div className="inline-block bg-brand-vermelho/10 text-brand-vermelho font-black px-4 py-1.5 rounded uppercase tracking-wider text-sm mb-2">
                  ANTES
                </div>
                <ul className="space-y-3">
                  {beforeItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 font-bold text-sm text-gray-500 uppercase">
                      <XCircle size={18} className="text-brand-vermelho shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Divider mobile/desktop */}
              <div className="hidden md:block w-px bg-gray-200"></div>
              <div className="md:hidden h-px bg-gray-200 w-full"></div>

              {/* After */}
              <div className="flex-1 space-y-4">
                <div className="inline-block bg-brand-verde-principal/10 text-brand-verde-principal font-black px-4 py-1.5 rounded uppercase tracking-wider text-sm mb-2">
                  DEPOIS
                </div>
                <ul className="space-y-3">
                  {afterItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 font-bold text-sm text-brand-verde-escuro uppercase">
                      <CheckCircle2 size={18} className="text-brand-verde-principal shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Urgency Box */}
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-5 shadow-sm flex gap-4 items-start">
              <Clock className="text-amber-500 shrink-0" size={24} />
              <div>
                <p className="font-bold text-amber-900 uppercase text-sm leading-relaxed">
                  CADA NOVO PEDIDO É UMA OPORTUNIDADE. QUANTO ANTES VOCÊ ORGANIZAR SEUS MODELOS, PREÇOS E ATENDIMENTO, MAIS PREPARADA ESTARÁ PARA APROVEITÁ-LA.
                </p>
              </div>
            </div>

            <CheckoutButton 
              plan="premium" 
              label="QUERO RECEBER TODOS OS MATERIAIS" 
              className="w-full h-16 bg-brand-verde-principal text-brand-texto text-lg rounded-xl shadow-lg border-2 border-[#15a862] hover:bg-[#15a862] hover:-translate-y-1 transition-all"
            />
          </div>

          {/* Right: Images */}
          <div className="relative h-full min-h-[400px] flex items-center justify-center p-8">
            <div className="absolute inset-0 bg-white/40 rounded-full blur-3xl"></div>
            
            <div className="relative w-full max-w-[450px] aspect-square">
              {/* Photo */}
              <img 
                src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&q=80&w=400&h=500" 
                alt="Arranjo floral finalizado" 
                className="absolute top-0 right-0 w-3/5 h-4/5 object-cover rounded-2xl shadow-2xl z-10 border-4 border-white rotate-3"
              />
              
              {/* Guides */}
              <img 
                src="/assets/manual-montagem.png" 
                alt="Manual de Montagem" 
                className="absolute bottom-0 left-0 w-1/2 z-20 drop-shadow-xl -rotate-6"
              />
              <img 
                src="/assets/planilha.png" 
                alt="Planilha" 
                className="absolute top-10 left-10 w-2/5 z-30 drop-shadow-xl -rotate-12"
              />
              <img 
                src="/assets/como-lucrar.png" 
                alt="Guia Como Lucrar Mais" 
                className="absolute bottom-20 right-10 w-1/3 z-30 drop-shadow-xl rotate-12"
              />
              
              {/* Deco */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-brand-verde-principal/20 rounded-full z-0 pointer-events-none scale-110"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
