import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { CheckoutButton } from '../components/CheckoutButton';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'O QUE VOCÊ RECEBE', id: 'conteudo' },
    { label: 'BÔNUS', id: 'bonus' },
    { label: 'PLANOS', id: 'planos' },
    { label: 'GARANTIA', id: 'garantia' },
    { label: 'DÚVIDAS', id: 'faq' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-white'}`}>
      {/* Announcement bar — hidden on scroll */}
      <div className={`bg-[#FFD700] text-[#0d2b1a] text-center py-1.5 px-4 text-[11px] sm:text-xs font-black uppercase tracking-wide transition-all duration-300 overflow-hidden ${isScrolled ? 'max-h-0 py-0 opacity-0' : 'max-h-10 opacity-100'}`}>
        ⚡ OFERTA ESPECIAL DISPONÍVEL APENAS HOJE — 17/07/2026
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="font-montserrat font-black text-brand-verde-escuro tracking-tight text-xl md:text-2xl uppercase">
              80 Arranjos <span className="text-brand-verde-principal">de Flores</span>
            </span>
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-xs font-bold text-gray-600 hover:text-brand-verde-principal transition-colors uppercase tracking-wider"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex">
            <CheckoutButton 
              plan="premium" 
              label="QUERO ACESSAR" 
              className="bg-brand-verde-principal text-brand-texto px-6 py-2.5 rounded-lg text-sm shadow-md hover:bg-[#15a862] hover:shadow-lg transition-all"
            />
          </div>

          <div className="flex lg:hidden items-center gap-4">
            <CheckoutButton 
              plan="premium" 
              label="ACESSAR" 
              className="bg-brand-verde-principal text-brand-texto px-4 py-2 rounded-lg text-xs shadow-md"
            />
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-verde-escuro p-2"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl py-4 px-4 animate-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-bold text-gray-700 hover:text-brand-verde-principal transition-colors text-left uppercase py-2 border-b border-gray-50"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
