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
    <section id="conteudo" className="py-12 bg-[#F8FAFC]">
      <div className="max-w-2xl mx-auto px-5">

        <div className="text-center mb-5">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#1F2937] uppercase leading-tight mb-2.5">
            VEJA TUDO O QUE VOCÊ RECEBE NO PACOTE PREMIUM
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Não são apenas imagens soltas. É um ecossistema completo de produtos digitais
            para facilitar cada etapa do seu trabalho. Arraste para o lado e confira cada item.
          </p>
        </div>

        <div className="mb-5">
          <ProductCarousel items={items} />
        </div>

        <CheckoutButton
          plan="premium"
          label="QUERO RECEBER O PACOTE COMPLETO"
          className="w-full h-14 bg-[#16A34A] text-white rounded-[14px] font-black text-sm hover:bg-[#15803d] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-sm"
        />
        <p className="mt-3 text-center text-xs text-gray-400 uppercase font-medium">
          ACESSO IMEDIATO APÓS A CONFIRMAÇÃO DO PAGAMENTO
        </p>

      </div>
    </section>
  );
}
