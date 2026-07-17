import { FileDigit, HardDrive, ShieldCheck, Smartphone } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';
import { siteConfig } from '../config/site';

export function FinalCta() {
  const badges = [
    { icon: FileDigit, text: "PRODUTO 100% DIGITAL" },
    { icon: HardDrive, text: "ACESSO PELO GOOGLE DRIVE" },
    { icon: ShieldCheck, text: "GARANTIA DE 7 DIAS" },
    { icon: Smartphone, text: "ACESSO PELO CELULAR, TABLET OU COMPUTADOR" }
  ];

  return (
    <section className="py-24 bg-brand-verde-escuro relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <h2 className="font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight mb-8 leading-[1.1]">
          PARE DE PERDER TEMPO PROCURANDO IDEIAS SOLTAS E TENHA UM PACOTE COMPLETO EM SUAS MÃOS
        </h2>
        
        <p className="font-bold text-brand-verde-claro/80 text-lg md:text-xl uppercase leading-relaxed max-w-3xl mx-auto mb-12">
          ACESSE OS MODELOS, ORGANIZE SEUS CUSTOS, MELHORE SEU ATENDIMENTO E PREPARE OFERTAS MAIS PROFISSIONAIS PARA SEUS CLIENTES.
        </p>

        <div className="flex flex-col items-center gap-6 mb-16">
          <CheckoutButton 
            plan="premium" 
            label={`QUERO O PACOTE PREMIUM POR R$ ${siteConfig.prices.premium.toFixed(2).replace('.', ',')}`}
            className="w-full sm:w-[450px] py-5 bg-brand-verde-principal text-brand-texto rounded-xl text-lg shadow-[0_5px_20px_rgba(25,200,117,0.4)] hover:bg-[#15a862] hover:scale-[1.02] border-2 border-[#15a862]"
          />
          
          <div className="w-full max-w-[450px]">
            <CheckoutButton 
              plan="basic" 
              label={`PREFIRO COMEÇAR COM O PLANO BÁSICO POR R$ ${siteConfig.prices.basic.toFixed(2).replace('.', ',')}`}
              className="w-full text-white/60 hover:text-white text-xs font-bold underline decoration-dashed transition-colors"
            />
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-10 border-t border-white/10">
          {badges.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <div key={i} className="flex flex-col items-center justify-center text-center gap-3 opacity-70 hover:opacity-100 transition-opacity">
                <Icon size={24} className="text-brand-verde-principal" />
                <span className="font-bold text-[10px] text-white uppercase tracking-widest max-w-[120px]">
                  {badge.text}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
