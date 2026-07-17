import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';

export function Solution() {
  const before = [
    "POUCAS IDEIAS",
    "PREÇOS NO ACHISMO",
    "ATENDIMENTO SEM DIREÇÃO",
    "CAMPANHAS DE ÚLTIMA HORA",
    "DIFICULDADE PARA CRIAR OFERTAS",
    "POUCO CONTROLE DO LUCRO",
  ];

  const after = [
    "80 MODELOS PARA CONSULTAR",
    "PREÇOS CALCULADOS",
    "MENSAGENS PRONTAS",
    "CAMPANHAS PLANEJADAS",
    "OPÇÕES ECONÔMICA, CLÁSSICA E PREMIUM",
    "CONTROLE DE CUSTOS E MARGEM",
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-2xl mx-auto px-5">

        <div className="text-center mb-5">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#1F2937] uppercase leading-tight mb-2.5">
            PARE DE IMPROVISAR E TENHA UM CAMINHO PRONTO PARA MONTAR, PRECIFICAR, DIVULGAR E VENDER
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            O pacote Premium entrega um acervo de inspirações florais alinhado às ferramentas
            certas para transformar esses modelos em um negócio lucrativo e organizado.
          </p>
        </div>

        {/* Before / After card */}
        <div className="bg-white rounded-[18px] border border-gray-100 shadow-sm overflow-hidden mb-4">
          <div className="grid grid-cols-2 divide-x divide-gray-100">
            <div className="p-5">
              <div className="inline-block bg-red-50 text-red-600 font-black text-xs px-3 py-1 rounded-full uppercase mb-4">
                ANTES
              </div>
              <ul className="space-y-2.5">
                {before.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <XCircle size={15} className="text-red-400 shrink-0 mt-0.5" />
                    <span className="text-gray-500 text-xs font-semibold uppercase leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-5">
              <div className="inline-block bg-green-50 text-[#16A34A] font-black text-xs px-3 py-1 rounded-full uppercase mb-4">
                DEPOIS
              </div>
              <ul className="space-y-2.5">
                {after.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#16A34A] shrink-0 mt-0.5" />
                    <span className="text-[#1F2937] text-xs font-semibold uppercase leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Urgency note */}
        <div className="bg-amber-50 border border-amber-200 rounded-[18px] p-4 flex gap-3 items-start mb-5">
          <Clock size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <p className="text-amber-900 text-xs font-semibold uppercase leading-relaxed">
            CADA NOVO PEDIDO É UMA OPORTUNIDADE. QUANTO ANTES VOCÊ ORGANIZAR SEUS MODELOS,
            PREÇOS E ATENDIMENTO, MAIS PREPARADA ESTARÁ PARA APROVEITÁ-LA.
          </p>
        </div>

        <CheckoutButton
          plan="premium"
          label="QUERO RECEBER TODOS OS MATERIAIS"
          className="w-full h-14 bg-[#16A34A] text-white rounded-[14px] font-black text-sm hover:bg-[#15803d] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-sm"
        />

      </div>
    </section>
  );
}
