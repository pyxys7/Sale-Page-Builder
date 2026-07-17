import { ShieldCheck } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';

export function Guarantee() {
  return (
    <section id="garantia" className="py-20 bg-[#EAF8F0]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-brand-verde-principal/20 relative overflow-hidden">
          
          {/* Decorative shield background */}
          <div className="absolute -right-20 -top-20 text-brand-verde-principal/5 pointer-events-none">
            <ShieldCheck size={400} />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
            
            {/* Left Image / Badge */}
            <div className="shrink-0 flex flex-col items-center justify-center relative">
              <div className="absolute inset-0 bg-brand-verde-principal/20 rounded-full blur-2xl"></div>
              <div className="relative w-48 h-48 bg-gradient-to-br from-brand-verde-principal to-[#128F52] rounded-full flex flex-col items-center justify-center text-white shadow-2xl border-4 border-white">
                <ShieldCheck size={64} className="mb-2" />
                <span className="font-montserrat font-black text-3xl leading-none">7 DIAS</span>
                <span className="font-bold text-xs uppercase tracking-widest mt-1 opacity-90">DE GARANTIA</span>
              </div>
            </div>

            {/* Right Content */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-brand-verde-escuro uppercase tracking-tight mb-4">
                VOCÊ TEM 7 DIAS PARA CONHECER O MATERIAL SEM RISCO
              </h2>
              
              <p className="font-semibold text-gray-600 uppercase text-sm sm:text-base leading-relaxed mb-8">
                ESTAMOS TÃO CONFIANTES NA QUALIDADE DOS MATERIAIS QUE OFERECEMOS UMA GARANTIA INCONDICIONAL DE 7 DIAS. SE VOCÊ ACESSAR O PACOTE E ACHAR QUE ELE NÃO VAI AJUDAR O SEU NEGÓCIO, BASTA ENVIAR UM E-MAIL E DEVOLVEMOS 100% DO SEU DINHEIRO, SEM BUROCRACIA.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-[#EAF8F0]/50 rounded-xl p-4 border border-brand-verde-principal/10">
                  <div className="font-black text-brand-verde-escuro text-sm uppercase mb-1">7 DIAS PARA ANALISAR</div>
                  <div className="font-medium text-gray-500 text-xs uppercase">ACESSE E CONHEÇA COM CALMA.</div>
                </div>
                <div className="bg-[#EAF8F0]/50 rounded-xl p-4 border border-brand-verde-principal/10">
                  <div className="font-black text-brand-verde-escuro text-sm uppercase mb-1">SOLICITAÇÃO SIMPLES</div>
                  <div className="font-medium text-gray-500 text-xs uppercase">PELO CANAL NO E-MAIL.</div>
                </div>
                <div className="bg-[#EAF8F0]/50 rounded-xl p-4 border border-brand-verde-principal/10">
                  <div className="font-black text-brand-verde-escuro text-sm uppercase mb-1">100% DO VALOR</div>
                  <div className="font-medium text-gray-500 text-xs uppercase">DENTRO DAS CONDIÇÕES.</div>
                </div>
              </div>

              <div className="flex justify-center md:justify-start">
                <CheckoutButton 
                  plan="premium" 
                  label="QUERO ACESSAR COM GARANTIA" 
                  className="w-full sm:w-auto px-8 py-4 bg-brand-verde-escuro text-white rounded-xl hover:bg-black text-sm border-2 border-transparent"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
