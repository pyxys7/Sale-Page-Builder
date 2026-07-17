import { ProductCarousel } from '../components/ProductCarousel';
import { CheckoutButton } from '../components/CheckoutButton';

export function WhatYouGet() {
  const items = [
    {
      id: "arranjos-1-40",
      name: "CATÁLOGO 1 A 40",
      image: "/assets/arranjos-1-40.png",
      description: "PRIMEIRO MÓDULO DO CATÁLOGO COM 40 REFERÊNCIAS FLORAIS PRONTAS PARA INSPIRAÇÃO E ADAPTAÇÃO.",
      status: "INCLUSO NO PREMIUM"
    },
    {
      id: "arranjos-41-80",
      name: "CATÁLOGO 41 A 80",
      image: "/assets/arranjos-41-80.png",
      description: "SEGUNDO MÓDULO COM MAIS 40 REFERÊNCIAS PARA DIVERSIFICAR AINDA MAIS O SEU PORTFÓLIO.",
      status: "INCLUSO NO PREMIUM"
    },
    {
      id: "manual",
      name: "MANUAL DE MONTAGEM",
      image: "/assets/manual-montagem.png",
      description: "GUIA PRÁTICO COM O PASSO A PASSO ESSENCIAL PARA MONTAR ARRANJOS MAIS ESTRUTURADOS E BONITOS.",
      oldPrice: "DE R$ 29",
      status: "HOJE GRÁTIS NO PREMIUM"
    },
    {
      id: "lucrar",
      name: "COMO LUCRAR MAIS",
      image: "/assets/como-lucrar.png",
      description: "ESTRATÉGIAS DIRETAS PARA AUMENTAR A MARGEM DE LUCRO SEM PRECISAR AUMENTAR O PREÇO DE TUDO.",
      oldPrice: "DE R$ 37",
      status: "HOJE GRÁTIS NO PREMIUM"
    },
    {
      id: "planilha",
      name: "PLANILHA DE PRECIFICAÇÃO",
      image: "/assets/planilha.png",
      description: "FERRAMENTA AUTOMÁTICA PARA CALCULAR O CUSTO REAL DAS FLORES, MATERIAIS E DEFINIR O PREÇO DE VENDA CORRETO.",
      oldPrice: "DE R$ 47",
      status: "HOJE GRÁTIS NO PREMIUM"
    },
    {
      id: "whatsapp",
      name: "PACK WHATSAPP",
      image: "/assets/pack-whatsapp.jpeg",
      description: "SCRIPTS E MENSAGENS PRONTAS PARA RESPONDER ORÇAMENTOS E FECHAR VENDAS PELO WHATSAPP.",
      oldPrice: "DE R$ 19",
      status: "HOJE GRÁTIS NO PREMIUM"
    },
    {
      id: "calendario",
      name: "CALENDÁRIO DE DATAS",
      image: "/assets/calendario.png",
      description: "PLANEJAMENTO ANUAL COM AS PRINCIPAIS DATAS COMERCIAIS PARA VOCÊ PREPARAR CAMPANHAS ANTECIPADAS.",
      oldPrice: "DE R$ 19",
      status: "HOJE GRÁTIS NO PREMIUM"
    },
    {
      id: "comece",
      name: "GUIA COMECE AQUI",
      image: "/assets/guia-comece.png",
      description: "UM MAPA RÁPIDO PARA VOCÊ ENTENDER COMO UTILIZAR TODOS OS MATERIAIS DO PACOTE DA MELHOR FORMA.",
      oldPrice: "DE R$ 9",
      status: "HOJE GRÁTIS NO PREMIUM"
    }
  ];

  return (
    <section id="conteudo" className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl text-brand-verde-escuro uppercase tracking-tight mb-6">
            VEJA TUDO O QUE VOCÊ RECEBE NO PACOTE PREMIUM
          </h2>
          <p className="font-bold text-gray-600 text-lg uppercase leading-relaxed">
            NÃO SÃO APENAS IMAGENS SOLTAS. É UM ECOSSISTEMA COMPLETO DE PRODUTOS DIGITAIS PARA FACILITAR CADA ETAPA DO SEU TRABALHO. ARRASTE PARA O LADO E CONFIRA CADA ITEM.
          </p>
        </div>

        <div className="mb-12">
          <ProductCarousel items={items} />
        </div>

        <div className="max-w-2xl mx-auto text-center">
          <CheckoutButton 
            plan="premium" 
            label="QUERO RECEBER O PACOTE COMPLETO" 
            className="w-full sm:w-auto px-8 h-16 bg-brand-verde-principal text-brand-texto text-lg rounded-xl shadow-lg border-2 border-[#15a862] hover:bg-[#15a862] hover:-translate-y-1 transition-all mx-auto"
          />
          <p className="mt-4 text-xs font-bold text-gray-400 uppercase">
            ACESSO IMEDIATO APÓS A CONFIRMAÇÃO DO PAGAMENTO
          </p>
        </div>

      </div>
    </section>
  );
}
