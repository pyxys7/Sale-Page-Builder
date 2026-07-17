import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import React from 'react';

interface FaqItemProps {
  question: string;
  answer: string;
  value: string;
}

export function FaqAccordion({ items }: { items: FaqItemProps[] }) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className="w-full max-w-3xl mx-auto space-y-4"
    >
      {items.map((item) => (
        <Accordion.Item
          key={item.value}
          value={item.value}
          className="bg-white border border-[#EAF8F0] rounded-xl overflow-hidden shadow-sm transition-all focus-within:ring-2 focus-within:ring-brand-verde-principal"
        >
          <Accordion.Header className="flex">
            <Accordion.Trigger className="flex flex-1 items-center justify-between py-5 px-6 font-bold text-left text-brand-verde-escuro hover:bg-[#EAF8F0]/30 transition-colors group">
              {item.question}
              <ChevronDown
                className="text-brand-verde-principal transition-transform duration-300 ease-[cubic-bezier(0.87,_0,_0.13,_1)] group-data-[state=open]:rotate-180"
                size={24}
                aria-hidden
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden text-brand-texto bg-[#FFF8EF]/30 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 duration-200">
            <div className="py-4 px-6 font-medium">
              {item.answer}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
