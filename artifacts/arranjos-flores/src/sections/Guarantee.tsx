import { ShieldCheck } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';

export function Guarantee() {
  return (
    <section id="garantia" className="py-12 bg-[#F8FAFC]">
      <div className="max-w-2xl mx-auto px-5">

        <div className="bg-white rounded-[18px] border border-gray-100 shadow-sm p-5">
          <div className="flex flex-col sm:flex-row items-center gap-5">

            {/* Badge */}
            <div className="flex-shrink-0">
              <div className="w-28 h-28 rounded-full bg-[#16A34A] flex flex-col items-center justify-center text-white shadow-md">
                <ShieldCheck size={36} className="mb-1" />
                <span className="font-montserrat font-black text-xl leading-none">7 DIAS</span>
                <span className="font-bold text-[9px] uppercase tracking-wide mt-0.5">DE GARANTIA</span>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-montserrat font-black text-xl sm:text-2xl text-[#1F2937] uppercase leading-tight mb-2.5">
                VOCÊ TEM 7 DIAS PARA CONHECER O MATERIAL SEM RISCO
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                Se você acessar o pacote e achar que ele não vai ajudar o seu negócio,
                basta enviar um e-mail e devolvemos 100% do seu dinheiro, sem burocracia.
              </p>

              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { title: "7 DIAS PARA ANALISAR", desc: "Acesse e conheça com calma." },
                  { title: "SOLICITAÇÃO SIMPLES", desc: "Pelo canal no e-mail." },
                  { title: "100% DO VALOR", desc: "Dentro das condições." },
                ].map((item, i) => (
                  <div key={i} className="bg-[#F8FAFC] rounded-[12px] p-3 border border-gray-100 text-center">
                    <div className="font-black text-[#1F2937] text-[10px] uppercase leading-tight mb-1">{item.title}</div>
                    <div className="text-gray-500 text-[10px] uppercase">{item.desc}</div>
                  </div>
                ))}
              </div>

              <CheckoutButton
                plan="premium"
                label="QUERO ACESSAR COM GARANTIA"
                className="w-full h-14 bg-[#16A34A] text-white rounded-[14px] font-black text-sm hover:bg-[#15803d] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-sm"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
