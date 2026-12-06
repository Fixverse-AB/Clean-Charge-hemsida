import { ChevronDown } from 'lucide-react';
import type { FaqEntry } from '@/lib/jsonld';

export default function FaqSection({
  entries,
  title = 'Vanliga frågor',
}: {
  entries: FaqEntry[];
  title?: string;
}) {
  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-6 lg:gap-12">
        <h2 className="font-black text-slate-900">
          {title}
        </h2>
        <div className="divide-y divide-slate-100 lg:-mt-6">
          {entries.map((entry) => (
            <details key={entry.question} className="group py-6">
              <summary className="flex min-h-11 items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-bold text-slate-900">{entry.question}</h3>
                <ChevronDown aria-hidden="true" className="w-5 h-5 text-brand-green-interactive shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="text-slate-600 leading-relaxed mt-4 max-w-[65ch]">{entry.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
