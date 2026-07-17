import { useState } from 'react';
import { siteConfig } from '../config/site';

interface CheckoutButtonProps {
  plan: 'basic' | 'premium';
  label: string;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
}

export function CheckoutButton({ plan, label, className = '' }: CheckoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isLoading) return;
    setIsLoading(true);

    // Fire Meta Pixel InitiateCheckout
    if (typeof window !== 'undefined' && window.fbq) {
      if (plan === 'premium') {
        window.fbq('track', 'InitiateCheckout', {
          content_name: "80 Arranjos de Flores Premium",
          content_category: "Produto Digital",
          value: 29.90,
          currency: "BRL"
        });
      } else {
        window.fbq('track', 'InitiateCheckout', {
          content_name: "40 Arranjos de Flores Básico",
          content_category: "Produto Digital",
          value: 10.90,
          currency: "BRL"
        });
      }
    }

    // Build URL with tracking parameters
    const baseUrl = siteConfig.checkoutUrls[plan];
    const url = new URL(baseUrl);
    
    if (typeof window !== 'undefined') {
      const currentParams = new URLSearchParams(window.location.search);
      siteConfig.trackingParameters.forEach(param => {
        if (currentParams.has(param)) {
          url.searchParams.set(param, currentParams.get(param)!);
        }
      });
    }

    // Navigate to checkout
    window.location.href = url.toString();
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`font-black uppercase transition-transform active:scale-95 disabled:opacity-75 disabled:pointer-events-none flex items-center justify-center ${className}`}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : null}
      {isLoading ? 'CARREGANDO...' : label}
    </button>
  );
}
