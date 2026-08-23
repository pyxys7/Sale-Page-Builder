import { FaqAccordion } from '../components/FaqAccordion';

const faqs = [
  { value: "1", question: "COMO VOU RECEBER OS MATERIAIS?", answer: "Após a confirmação do pagamento, você receberá um e-mail com o link de acesso à pasta do Google Drive contendo todos os arquivos." },
  { value: "2", question: "O PRODUTO É FÍSICO?", answer: "Não. O produto é 100% digital. Você não receberá nada em sua casa, todos os materiais são arquivos digitais em PDF ou planilhas." },
  { value: "3", question: "POSSO ACESSAR PELO CELULAR?", answer: "Sim. Você pode acessar e baixar os materiais pelo celular, tablet ou computador, basta ter acesso à internet." },
  { value: "4", question: "QUAL É A DIFERENÇA ENTRE OS PLANOS?", answer: "Os dois planos oferecem 80 arranjos florais. O Kit Completo inclui também os guias, material de precificação, mensagens para WhatsApp, calendário e garantia de 7 dias." },
  { value: "5", question: "PRECISO TER EXPERIÊNCIA COM FLORES?", answer: "Não é obrigatório. Os materiais foram feitos para serem claros e incluem um manual de montagem para ajudar quem está começando." },
  { value: "6", question: "AS FLORES ESTÃO INCLUÍDAS?", answer: "Não. O pacote inclui somente os arquivos digitais com modelos e instruções. Você precisará comprar suas próprias flores para montar os arranjos." },
  { value: "7", question: "POSSO IMPRIMIR OS MATERIAIS?", answer: "Sim, você pode imprimir os PDFs para uso próprio. Porém, não é permitido revender ou distribuir os arquivos." },
  { value: "8", question: "POSSO COMPARTILHAR O LINK DO DRIVE?", answer: "Não. O acesso é individual e monitorado. O compartilhamento indevido pode resultar no bloqueio do seu acesso." },
  { value: "9", question: "O PRODUTO GARANTE LUCRO?", answer: "Não. Fornecemos ferramentas e modelos, mas os resultados financeiros dependem exclusivamente da sua aplicação, do seu mercado e da sua dedicação individual." },
  { value: "10", question: "COMO FUNCIONA A GARANTIA?", answer: "Você tem 7 dias corridos após a compra para solicitar o cancelamento e reembolso, caso não se adapte ao material." },
  { value: "11", question: "COMO SOLICITO AJUDA OU SUPORTE?", answer: "Basta utilizar o canal de contato que será informado no e-mail de entrega do produto." },
  { value: "12", question: "O ACESSO EXPIRA?", answer: "Mantenha o link salvo ou baixe os arquivos para o seu dispositivo. O acesso à pasta no Drive não tem prazo de expiração definido, mas recomendamos baixar tudo." },
];

export function Faq() {
  return (
    <section id="faq" className="py-12 bg-white">
      <div className="max-w-2xl mx-auto px-5">
        <div className="text-center mb-5">
          <h2 data-reveal className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight mb-2.5">
            DÚVIDAS FREQUENTES
          </h2>
          <p data-reveal className="text-gray-500 text-sm" style={{ '--reveal-delay': '90ms' } as React.CSSProperties}>Respostas rápidas para as principais perguntas sobre o pacote digital.</p>
        </div>
        <div data-reveal="image" style={{ '--reveal-delay': '140ms' } as React.CSSProperties}><FaqAccordion items={faqs} /></div>
      </div>
    </section>
  );
}
