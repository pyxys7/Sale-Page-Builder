import { useEffect, useState } from 'react';
import { CheckoutButton } from './CheckoutButton';

export function FloatingCta() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show only on mobile/tablet (below 768px)
    const checkMobile = () => window.innerWidth < 768;
    
    if (!checkMobile()) return;

    let timeout: NodeJS.Timeout;
    
    // Initial delay so it doesn't pop up immediately on load
    timeout = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        // If plans section is in view, hide the floating CTA
        if (entry.isIntersecting) {
          setIsVisible(false);
        } else {
          // If we scrolled past hero, show it again
          if (window.scrollY > 300) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, { threshold: 0 });
    const target = document.getElementById('planos');
    
    if (target) {
      observer.observe(target);
    }

    const handleScroll = () => {
      if (checkMobile()) {
        if (!target) {
          setIsVisible(window.scrollY > 300);
        }
      } else {
        setIsVisible(false);
      }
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
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] bg-white/80 backdrop-blur-md border-t border-gray-200 shadow-[0_-10px_20px_rgba(0,0,0,0.1)] md:hidden animate-in slide-in-from-bottom-full duration-300">
      <CheckoutButton 
        plan="premium" 
        label="QUERO O PACOTE PREMIUM — R$ 29,90" 
        className="w-full bg-[#16A34A] text-white h-14 rounded-[14px] font-black text-sm tracking-wide shadow-md hover:bg-[#15803d] transition-all"
      />
    </div>
  );
}
