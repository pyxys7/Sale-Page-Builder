import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  value: string;
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="w-full space-y-3">
      {items.map((item) => {
        const isOpen = open === item.value;
        return (
          <div key={item.value} className="bg-white border border-gray-100 rounded-[14px] overflow-hidden shadow-sm">
            <button
              onClick={() => setOpen(isOpen ? null : item.value)}
              className="w-full flex items-center justify-between py-4 px-5 font-bold text-left text-[#132238] text-sm hover:bg-gray-50 transition-colors"
              aria-expanded={isOpen}
            >
              <span className="pr-4">{item.question}</span>
              <ChevronDown
                size={20}
                className={`flex-shrink-0 text-[#17B957] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-gray-500 text-sm leading-relaxed border-t border-gray-50">
                <div className="pt-3">{item.answer}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
