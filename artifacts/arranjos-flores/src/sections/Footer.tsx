import { siteConfig } from '../config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();
  // Brief specifies "© 2026", but using currentYear or hardcoding based on brief:
  const yearToUse = 2026; 

  const links = [
    { label: "TERMOS DE USO", href: "#" },
    { label: "POLÍTICA DE PRIVACIDADE", href: "#" },
    { label: "CONTATO", href: "#" },
    { label: "PRODUTO DIGITAL", href: "#" },
    { label: "DIREITOS AUTORAIS", href: "#" }
  ];

  return (
    <footer className="bg-[#0F2219] pt-16 pb-8 border-t border-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="mb-8">
          <span className="font-montserrat font-black text-white/90 tracking-tight text-2xl uppercase">
            80 ARRANJOS <span className="text-brand-verde-principal">DE FLORES</span>
          </span>
          <div className="text-brand-dourado font-bold text-xs uppercase tracking-widest mt-1">
            EDIÇÃO PREMIUM
          </div>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12 max-w-2xl mx-auto">
          {links.map((link, i) => (
            <a 
              key={i} 
              href={link.href}
              className="text-white/50 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
              onClick={(e) => e.preventDefault()} // Prevent nav since it's a static single page mock
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="border-t border-white/5 pt-8 max-w-4xl mx-auto">
          <p className="text-white/40 text-[10px] font-bold uppercase tracking-wider leading-relaxed mb-6">
            ESTE PRODUTO NÃO GARANTE RESULTADOS FINANCEIROS. OS RESULTADOS DEPENDEM DA APLICAÇÃO, EXPERIÊNCIA, MERCADO, CUSTOS E DEDICAÇÃO INDIVIDUAL. TODAS AS ESTRATÉGIAS E INVESTIMENTOS ENVOLVEM RISCO DE PERDA. NENHUMA INFORMAÇÃO CONTIDA NESTE PRODUTO DEVE SER INTERPRETADA COMO UMA GARANTIA DE RESULTADOS.
          </p>
          <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest">
            © {yearToUse} {siteConfig.productName.toUpperCase()}. TODOS OS DIREITOS RESERVADOS.
          </p>
        </div>

      </div>
    </footer>
  );
}
