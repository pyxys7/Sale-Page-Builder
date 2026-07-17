import { ShoppingCart, Mail, FolderOpen, Download, Lightbulb, TrendingUp } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    { icon: ShoppingCart, title: "COMPROU", desc: "Escolha o plano e finalize o pagamento pelo checkout seguro." },
    { icon: Mail, title: "RECEBEU O ACESSO", desc: "Após a confirmação, você recebe um e-mail com o link." },
    { icon: FolderOpen, title: "ABRIU O DRIVE", desc: "Acesse a pasta organizada no Google Drive com todos os materiais." },
    { icon: Download, title: "BAIXOU OS MATERIAIS", desc: "Baixe os arquivos ou consulte diretamente pelo celular ou computador." },
    { icon: Lightbulb, title: "APLICOU O CONTEÚDO", desc: "Escolha modelos, calcule preços e prepare suas ofertas." },
    { icon: TrendingUp, title: "MONTOU E VENDEU", desc: "Coloque em prática e comece a buscar novos pedidos." },
  ];

  return (
    <section className="py-12 bg-[#F8FAFC]">
      <div className="max-w-2xl mx-auto px-5">

        <div className="text-center mb-5">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#1F2937] uppercase leading-tight mb-2.5">
            COMO VOCÊ RECEBE E COMEÇA A UTILIZAR
          </h2>
          <p className="text-gray-500 text-sm">
            O processo é simples, rápido e totalmente digital.
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="bg-white rounded-[18px] p-5 border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#DCEEFF] flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-[#0F4C81]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[#0F4C81] font-black text-xs uppercase">
                      {i + 1}. {step.title}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
