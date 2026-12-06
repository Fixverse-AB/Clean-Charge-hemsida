import Link from 'next/link';
import { applicationHref, installationResponsibility } from '@/lib/offering';

export default function BusinessProcess() {
  return (
    <section className="bg-slate-950 py-16 sm:py-24 text-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-5">Från behov till rätt utrustning</h2>
        <p className="max-w-2xl text-slate-300 leading-relaxed mb-10">
          En tydlig förfrågan ger rätt underlag för produktval, betalhantering och leverans.
          Behöver ni bidragshjälp börjar vi med att kontrollera ansökningsordningen före bindande köp.
        </p>
        <ol className="grid md:grid-cols-3 gap-8">
          {[
            ['Kundansökan och offert', 'Beskriv organisationen, antal laddpunkter och vilka som ska ladda. Vi granskar kundansökan manuellt. Fakturakredit är ett separat beslut.'],
            ['Bekräftad direktleverans', 'Vi bekräftar modell, tillbehör, villkor och leveranstid i dialog. Utrustningen skickas direkt från leverantör utan eget lager hos Clean Charge.'],
            ['Installation och betalhantering', `${installationResponsibility} Vi stämmer av betalhantering via Monta för kompatibel utrustning enligt överenskommelse.`],
          ].map(([title, text], index) => (
            <li key={title} className="border-t border-slate-700 pt-6">
              <span aria-hidden="true" className="text-cc-green font-bold">0{index + 1}</span>
              <h3 className="text-xl font-bold mt-3 mb-3">{title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <Link href={applicationHref} className="inline-flex justify-center rounded-full bg-brand-green-interactive px-6 py-4 font-bold hover:bg-brand-green-interactive/90">Ansök om kundkonto</Link>
          <Link href="/ladda-bilen-bidrag" className="inline-flex justify-center rounded-full border border-slate-600 px-6 py-4 font-bold hover:bg-slate-800">Läs om bidragshjälp</Link>
        </div>
        <p className="text-sm text-slate-400 mt-5 max-w-2xl">Vi hanterar er ansökan och offert personligen. Ett skickat formulär innebär inte att ett kundkonto har godkänts.</p>
      </div>
    </section>
  );
}
