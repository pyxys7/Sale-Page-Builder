import { ShieldCheck } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';

export function Guarantee() {
  return (
    <section id="garantia" className="py-12 bg-[#F8FAFC]">
      <div className="max-w-2xl mx-auto px-5">

        <div className="bg-white rounded-[18px] border border-gray-100 shadow-sm p-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">

            {/* Badge */}
            <div className="flex-shrink-0">
              <div className="w-28 h-28 rounded-full bg-[#17B957] flex flex-col items-center justify-center text-white shadow-md">
                <ShieldCheck size={34} className="mb-1" />
                <span className="font-montserrat font-black text-xl leading-none">7 DIAS</span>
                <span className="font-bold text-[9px] uppercase tracking-wide mt-0.5">DE GARANTIA</span>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-montserrat font-black text-xl sm:text-2xl text-[#132238] uppercase leading-tight mb-3">
                CONHEÇA OS MATERIAIS COM 7 DIAS DE GARANTIA
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">
                Após a compra, você terá 7 dias corridos para acessar e analisar os materiais.
                Caso entenda que o produto não corresponde ao que foi apresentado, solicite o
                cancelamento dentro desse período pelo canal informado no e-mail da compra.
              </p>

              <CheckoutButton
                plan="premium"
                label="QUERO ACESSAR COM GARANTIA"
                className="w-full sm:w-auto sm:min-w-[260px] h-14 bg-[#17B957] text-white rounded-[14px] font-black text-sm hover:bg-[#13a04c] hover:-translate-y-0.5 transition-all uppercase tracking-wide shadow-sm"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
