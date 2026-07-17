import { XCircle } from 'lucide-react';

export function Problems() {
  const problems = [
    "VOCÊ ACABA CRIANDO SEMPRE OS MESMOS MODELOS DE ARRANJOS.",
    "NÃO SABE EXATAMENTE QUANTO COBRAR POR CADA ARRANJO.",
    "CALCULA APENAS AS FLORES E ESQUECE DE INCLUIR OUTROS CUSTOS.",
    "ENVIA VÁRIAS FOTOS SOLTAS E O CLIENTE NÃO CONSEGUE DECIDIR.",
    "NÃO SABE O QUE PUBLICAR NO INSTAGRAM OU COMO OFERTAR NO WHATSAPP.",
    "COMEÇA A PREPARAR CAMPANHAS APENAS EM CIMA DA DATA COMERCIAL.",
    "TEM DIFICULDADE PARA APRESENTAR OPÇÕES ECONÔMICA, CLÁSSICA E PREMIUM.",
    "NÃO CONSEGUE VISUALIZAR CLARAMENTE QUANTO REALMENTE LUCROU NO MÊS.",
  ];

  return (
    <section className="py-12 bg-[#F8FAFC]">
      <div className="max-w-2xl mx-auto px-5">

        <div className="text-center mb-5">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#1F2937] uppercase leading-tight mb-2.5">
            SE VOCÊ TRABALHA COM FLORES, PROVAVELMENTE JÁ PASSOU POR ISSO...
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Criar um arranjo bonito é apenas uma parte do trabalho. Para transformar flores
            em vendas, também é preciso ter ideias, calcular preços e apresentar boas opções ao cliente.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {problems.map((text, i) => (
            <div
              key={i}
              className="bg-white rounded-[18px] p-5 border border-gray-100 shadow-sm flex items-start gap-3"
            >
              <XCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-[#1F2937] text-sm font-semibold leading-snug uppercase">
                {text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 bg-[#DCEEFF] rounded-[18px] p-5 border border-[#0F4C81]/10 text-center">
          <p className="font-black text-[#0F4C81] text-base sm:text-lg uppercase leading-snug">
            FOI PARA RESOLVER EXATAMENTE ESSAS ETAPAS QUE O PACOTE{' '}
            <span className="text-[#16A34A]">80 ARRANJOS DE FLORES</span>{' '}
            FOI CRIADO.
          </p>
        </div>

      </div>
    </section>
  );
}
