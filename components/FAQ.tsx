import { ChevronDown } from 'lucide-react';
import { faqs, type FaqItem } from '../data/faq';

interface FAQProps {
  /** Defaults to the shared FAQ list. Pass a subset to customise per page. */
  items?: FaqItem[];
}

/**
 * Accessible FAQ accordion built on native <details>/<summary> — no JavaScript
 * required, works without hydration. Reusable across About and Contact.
 */
export function FAQ({ items = faqs }: FAQProps) {
  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
      {items.map((item, index) => (
        <details key={index} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-slate-900 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-600 [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown className="h-5 w-5 flex-none text-brand-600 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="px-5 pb-5 leading-7 text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
