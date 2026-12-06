import Link from 'next/link';
import { Cable, CreditCard, FileCheck2 } from 'lucide-react';

export default function SupplyOverview() {
  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10">Utrustning, betalhantering och bidragshjälp</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Cable, title: 'Ett sortiment för era behov', text: 'AC- och DC-laddare, laddkablar och tillbehör. Modell, tillgänglighet och leverans från leverantör bekräftas i dialog.', href: '/produkter', label: 'Se sortimentet' },
            { icon: CreditCard, title: 'Ta betalt för laddningen', text: 'Clean Charge är er kontakt. Monta är plattformen vi använder idag; kompatibilitet och funktioner stäms av för er utrustning.', href: '/monta', label: 'Se betallösningar' },
            { icon: FileCheck2, title: 'Stöd från bedömning till uppföljning', text: 'Vi hjälper er med bidragsbedömning, underlag och ansökan. Myndigheten fattar beslut och stöd kan inte garanteras.', href: '/ladda-bilen-bidrag', label: 'Läs om bidragshjälp' },
          ].map(({ icon: Icon, title, text, href, label }) => (
            <article key={href} className="flex flex-col border-t border-slate-300 pt-6">
              <Icon aria-hidden="true" className="w-7 h-7 text-brand-green-interactive mb-5" />
              <h3 className="text-xl font-bold mb-3">{title}</h3>
              <p className="text-slate-600 leading-relaxed mb-5">{text}</p>
              <Link href={href} className="mt-auto inline-flex min-h-11 items-center font-bold text-brand-green-interactive hover:underline">{label}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
