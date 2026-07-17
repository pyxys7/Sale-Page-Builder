import { CheckoutButton } from '../components/CheckoutButton';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <span className="font-montserrat font-black text-[#125386] text-base sm:text-lg uppercase tracking-tight">
          80 ARRANJOS DE FLORES
        </span>
        <CheckoutButton
          plan="premium"
          label="ACESSAR"
          className="bg-[#17B957] text-white px-5 py-2 rounded-[10px] text-sm font-black shadow-sm hover:bg-[#13a04c] transition-all uppercase tracking-wide"
        />
      </div>
    </header>
  );
}
