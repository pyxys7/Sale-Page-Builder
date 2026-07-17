import { ShieldCheck, Smartphone, HardDrive, FileDigit } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';
import { siteConfig } from '../config/site';

export function FinalCta() {
  const badges = [
    { icon: FileDigit, text: "PRODUTO 100% DIGITAL" },
    { icon: HardDrive, text: "ACESSO PELO GOOGLE DRIVE" },
    { icon: ShieldCheck, text: "GARANTIA DE 7 DIAS" },
    { icon: Smartphone, text: "CELULAR, TABLET OU PC" },
  ];

  return (
    <section className="py-12 bg-[#0F4C81]">
      <div className="max-w-lg mx-auto px-5 text-center">

        <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-white uppercase leading-tight mb-2.5">
          PARE DE PERDER TEMPO PROCURANDO IDEIAS SOLTAS E TENHA UM PACOTE COMPLETO EM SUAS MÃOS
        </h2>

        <p className="text-blue-200 text-sm leading-relaxed mb-6">
          Acesse os modelos, organize seus custos, melhore seu atendimento e prepare
          ofertas mais profissionais para seus clientes.
        </p>

        <CheckoutButton
          plan="premium"
          label={`QUERO O PACOTE PREMIUM — R$ ${siteConfig.prices.premium.toFixed(2).replace('.', ',')}`}
          className="w-full h-14 bg-[#16A34A] text-white rounded-[14px] font-black text-sm hover:bg-[#15803d] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-md mb-3"
        />

        <CheckoutButton
          plan="basic"
          label={`Prefiro o Plano Básico por R$ ${siteConfig.prices.basic.toFixed(2).replace('.', ',')}`}
          className="w-full text-blue-300 hover:text-white text-xs font-semibold underline decoration-dashed transition-colors mb-8"
        />

        <div className="grid grid-cols-4 gap-3 pt-6 border-t border-white/10">
          {badges.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <div key={i} className="flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
                <Icon size={20} className="text-blue-300" />
                <span className="text-[9px] text-white uppercase font-bold text-center leading-tight">{badge.text}</span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
