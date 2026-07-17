import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    fbq: (...args: unknown[]) => void;
  }
}

export function useMetaPixel() {
  const isPageViewFired = useRef(false);
  const isViewContentFired = useRef(false);

  useEffect(() => {
    if (!isPageViewFired.current && typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'PageView');
      isPageViewFired.current = true;
    }
  }, []);

  useEffect(() => {
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !isViewContentFired.current) {
          if (typeof window !== 'undefined' && window.fbq) {
            window.fbq('track', 'ViewContent', {
              content_name: "80 Arranjos de Flores Premium",
              content_category: "Produto Digital",
              value: 29.90,
              currency: "BRL"
            });
            isViewContentFired.current = true;
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, { threshold: 0.1 });
    const target = document.getElementById('planos');
    if (target) observer.observe(target);

    return () => {
      if (target) observer.unobserve(target);
      observer.disconnect();
    };
  }, []);
}
