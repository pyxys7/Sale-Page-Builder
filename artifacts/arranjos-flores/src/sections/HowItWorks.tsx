import { ShoppingCart, Mail, FolderOpen, Download, Lightbulb, TrendingUp } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: ShoppingCart,
      title: "COMPROU",
      desc: "ESCOLHA O PLANO E FINALIZE O PAGAMENTO PELO CHECKOUT SEGURO."
    },
    {
      icon: Mail,
      title: "RECEBEU O ACESSO",
      desc: "APÓS A CONFIRMAÇÃO DO PAGAMENTO, VOCÊ RECEBE UM E-MAIL COM O LINK."
    },
    {
      icon: FolderOpen,
      title: "ABRIU O DRIVE",
      desc: "ACESSE A PASTA ORGANIZADA NO GOOGLE DRIVE COM OS MATERIAIS DO PLANO."
    },
    {
      icon: Download,
      title: "BAIXOU OS MATERIAIS",
      desc: "BAIXE OS ARQUIVOS OU CONSULTE DIRETAMENTE PELO CELULAR, TABLET OU COMPUTADOR."
    },
    {
      icon: Lightbulb,
      title: "APLICOU O CONTEÚDO",
      desc: "ESCOLHA MODELOS, CALCULE PREÇOS E PREPARE SUAS OFERTAS."
    },
    {
      icon: TrendingUp,
      title: "MONTOU E VENDEU",
      desc: "COLOQUE O CONHECIMENTO EM PRÁTICA E COMECE A BUSCAR NOVOS PEDIDOS."
    }
  ];

  return (
    <section className="py-20 bg-brand-creme">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl text-brand-verde-escuro uppercase tracking-tight mb-6">
            COMO VOCÊ RECEBE E COMEÇA A UTILIZAR
          </h2>
          <p className="font-bold text-brand-terracota text-lg uppercase">
            O PROCESSO É SIMPLES, RÁPIDO E TOTALMENTE DIGITAL.
          </p>
        </div>

        {/* Desktop Grid (2x3) */}
        <div className="hidden md:grid grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-[#EAF8F0] relative z-10 hover:-translate-y-1 transition-transform group">
                <div className="absolute -top-6 -left-4 text-9xl font-black text-gray-50 opacity-50 select-none z-0">
                  {index + 1}
                </div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-brand-verde-claro rounded-xl flex items-center justify-center mb-6 text-brand-verde-principal group-hover:bg-brand-verde-principal group-hover:text-white transition-colors">
                    <Icon size={28} strokeWidth={2.5} />
                  </div>
                  <h3 className="font-black text-xl text-brand-verde-escuro uppercase mb-3">
                    {step.title}
                  </h3>
                  <p className="font-semibold text-gray-600 uppercase text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-brand-verde-principal/30 before:to-transparent">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-brand-creme bg-brand-verde-principal text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="font-bold text-sm">{index + 1}</span>
                </div>
                
                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] bg-white p-5 rounded-xl shadow-sm border border-gray-100 ml-4 md:ml-0">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon size={20} className="text-brand-verde-principal" />
                    <h3 className="font-black text-lg text-brand-verde-escuro uppercase">
                      {step.title}
                    </h3>
                  </div>
                  <p className="font-semibold text-gray-600 uppercase text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
