import Link from 'next/link';
import { applicationHref } from '@/lib/offering';

export default function PreFooterCTA() {
  return <section className="mx-3 sm:mx-6 lg:mx-10 mb-12 rounded-[28px] bg-[#1d1d1f] text-white py-12 sm:py-20">
    <div className="container mx-auto max-w-7xl px-5 sm:px-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
      <div>
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-5">Rätt laddutrustning börjar med era behov.</h2>
        <p className="text-slate-300 leading-relaxed max-w-xl mb-8">Beskriv organisationen och anläggningen. Vi hjälper er med utrustning, betalhantering via Monta och bidragsunderlag för hela Sverige.</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href={applicationHref} className="inline-flex justify-center bg-brand-green-interactive rounded-full px-6 py-4 font-semibold hover:bg-brand-green-interactive/90">Ansök om kundkonto</Link>
          <Link href="/kontakt" className="inline-flex justify-center border border-slate-600 rounded-full px-6 py-4 font-semibold hover:bg-slate-800">Begär offert</Link>
        </div>
      </div>
      <div className="border-t border-slate-700 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 space-y-5 text-slate-300">
        <p>Direktleverans från leverantör. Modell, tillgänglighet och leveranstid bekräftas i dialog.</p>
        <p>Installation avtalas direkt med er egen eller förmedlad installatör.</p>
        <p className="text-sm text-slate-400">Vi granskar er kundansökan manuellt och återkommer personligen. Fakturakredit är ett separat beslut.</p>
      </div>
    </div>
  </section>;
}
