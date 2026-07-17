import { useEffect, useState } from 'react';
import { CheckoutButton } from './CheckoutButton';

export function FloatingCta() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const checkMobile = () => window.innerWidth < 768;
    if (!checkMobile()) return;

    const timeout = setTimeout(() => setIsVisible(true), 1000);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(false);
        } else if (window.scrollY > 300) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      });
    }, { threshold: 0 });

    const target = document.getElementById('planos');
    if (target) observer.observe(target);

    const handleScroll = () => {
      if (!checkMobile()) { setIsVisible(false); return; }
      if (!target) setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      clearTimeout(timeout);
      if (target) observer.unobserve(target);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] bg-white/90 backdrop-blur-md border-t border-gray-200 shadow-[0_-8px_20px_rgba(0,0,0,0.08)] md:hidden animate-in slide-in-from-bottom-full duration-300">
      <CheckoutButton
        plan="premium"
        label="QUERO MONTAR MEU CATÁLOGO — R$ 29,90"
        className="w-full bg-[#17B957] text-white h-14 rounded-[14px] font-black text-sm tracking-wide shadow-md hover:bg-[#13a04c] transition-all"
      />
    </div>
  );
}
