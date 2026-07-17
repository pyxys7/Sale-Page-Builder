import { FaqAccordion } from '../components/FaqAccordion';

export function Faq() {
  const faqs = [
    {
      value: "item-1",
      question: "COMO VOU RECEBER OS MATERIAIS?",
      answer: "Após a confirmação do pagamento, você receberá um e-mail com o link de acesso à pasta do Google Drive contendo todos os arquivos."
    },
    {
      value: "item-2",
      question: "O PRODUTO É FÍSICO?",
      answer: "NÃO. O PRODUTO É 100% DIGITAL. Você não receberá nada em sua casa, todos os materiais são arquivos digitais em PDF ou planilhas."
    },
    {
      value: "item-3",
      question: "POSSO ACESSAR PELO CELULAR?",
      answer: "SIM. Você pode acessar e baixar os materiais pelo celular, tablet ou computador, basta ter acesso à internet."
    },
    {
      value: "item-4",
      question: "QUAL É A DIFERENÇA ENTRE OS PLANOS?",
      answer: "O Plano Básico dá acesso apenas ao primeiro catálogo com 40 modelos. O Plano Premium oferece os 80 modelos completos mais todos os guias, planilha e materiais bônus."
    },
    {
      value: "item-5",
      question: "PRECISO TER EXPERIÊNCIA COM FLORES?",
      answer: "NÃO É OBRIGATÓRIO. Os materiais foram feitos para serem claros e incluem um manual de montagem para ajudar quem está começando."
    },
    {
      value: "item-6",
      question: "AS FLORES ESTÃO INCLUÍDAS?",
      answer: "NÃO. O pacote inclui SOMENTE os arquivos digitais com modelos e instruções. Você precisará comprar suas próprias flores para montar os arranjos."
    },
    {
      value: "item-7",
      question: "POSSO IMPRIMIR OS MATERIAIS?",
      answer: "SIM, você pode imprimir os PDFs para uso próprio. Porém, NÃO É PERMITIDO revender ou distribuir os arquivos."
    },
    {
      value: "item-8",
      question: "POSSO COMPARTILHAR O LINK DO DRIVE?",
      answer: "NÃO. O acesso é individual e monitorado. O compartilhamento indevido pode resultar no bloqueio do seu acesso."
    },
    {
      value: "item-9",
      question: "O PRODUTO GARANTE LUCRO?",
      answer: "NÃO. Fornecemos ferramentas e ideias, mas os resultados financeiros dependem exclusivamente da sua aplicação, do seu mercado e da sua dedicação individual."
    },
    {
      value: "item-10",
      question: "COMO FUNCIONA A GARANTIA?",
      answer: "Você tem 7 DIAS CORRIDOS após a compra para solicitar o cancelamento e reembolso, caso não se adapte ao material."
    },
    {
      value: "item-11",
      question: "COMO SOLICITO AJUDA OU SUPORTE?",
      answer: "Basta utilizar o canal de contato que será informado no e-mail de entrega do produto."
    },
    {
      value: "item-12",
      question: "O ACESSO EXPIRA?",
      answer: "Mantenha o link salvo ou baixe os arquivos para o seu dispositivo. O acesso à pasta no Drive não tem prazo de expiração definido, mas recomendamos baixar tudo."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl text-brand-verde-escuro uppercase tracking-tight mb-4">
            DÚVIDAS FREQUENTES
          </h2>
          <p className="font-bold text-gray-500 text-sm sm:text-base uppercase">
            RESPOSTAS RÁPIDAS PARA AS PRINCIPAIS PERGUNTAS SOBRE O PACOTE DIGITAL.
          </p>
        </div>

        <FaqAccordion items={faqs} />
      </div>
    </section>
  );
}
