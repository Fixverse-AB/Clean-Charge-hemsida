import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { installationResponsibility } from '@/lib/offering';

export default function SupportSection() {
  return <div className="bg-white">
    <section className="hero">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumbs items={[{ name: 'Support', href: '/support' }]} />
        <div className="hero-split">
          <div><h1 className="font-[800] mb-6">Support för laddutrustning och betalhantering.</h1><p className="hero-lead">Beskriv vad som händer och vilken utrustning ni har. Vi hjälper er vidare med produkt- och Monta-frågor.</p><Link href="/kontakt?arende=support#kontaktformular" className="btn btn-primary">Skicka supportärende</Link><a href="#garanti" className="inline-flex min-h-11 items-center ml-0 sm:ml-6 mt-3 sm:mt-0 font-semibold text-brand-green-interactive underline underline-offset-4">Garanti på laddaren</a></div>
          <figure className="min-w-0"><div className="relative aspect-[4/3] lg:aspect-[6/5] overflow-hidden rounded-[28px]"><Image src="/images/hero/juice-YX-BmnafcJE-unsplash.jpg" alt="Miljöbild med ansluten elbil, laddkabel och laddstolpe" fill priority sizes="(max-width: 1023px) 95vw, 48vw" className="object-cover object-[45%_50%]" /></div></figure>
        </div>
      </div>
    </section>
    <section className="pb-14 sm:pb-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-20">
      <div id="manuals" className="scroll-mt-32"><h2 className="font-bold mb-6">Rätt uppgifter.<br />Enklare att hjälpa.</h2><p className="text-slate-600 leading-relaxed max-w-lg mb-6">Ta gärna med följande i ert ärende. Ange aldrig lösenord eller betalningsuppgifter i meddelandet.</p><dl>{[
        ['Utrustningen', 'Fabrikat, modell, version och serienummer om det finns tillgängligt.'],
        ['Det som händer', 'Felmeddelande, när problemet började och vilka laddpunkter som berörs.'],
        ['Anläggningen', 'Adress, kontaktperson och om frågan gäller laddaren, appen eller betalningen.'],
      ].map(([term,text]) => <div key={term} className="grid sm:grid-cols-[8rem_1fr] gap-2 sm:gap-5 border-t border-slate-200 py-5"><dt className="font-bold">{term}</dt><dd className="text-slate-600 leading-relaxed">{text}</dd></div>)}</dl><h3 className="text-xl font-bold mt-6 mb-3">Manualer och produktunderlag</h3><p className="text-slate-600 leading-relaxed">Vi hjälper er hitta tillverkarens dokumentation för rätt modell och version. Utför inga egna elarbeten.</p><Link href="/kontakt?arende=support#kontaktformular" className="inline-flex min-h-11 items-center mt-3 font-semibold text-brand-green-interactive underline underline-offset-4">Be om rätt dokumentation</Link></div>
      <aside id="error" className="scroll-mt-32 bg-slate-950 text-white rounded-[28px] p-6 sm:p-9 self-start"><h2 className="font-bold mb-5">Prata med oss.</h2><p className="text-slate-300 mb-4">Vardagar 09:00–17:00</p><a href="tel:0197604290" className="focus-on-dark block min-h-11 py-2 text-xl font-bold hover:underline">019-760 42 90</a><a href="mailto:info@cleancharge.se" className="focus-on-dark block min-h-11 py-2 font-semibold break-all hover:underline">info@cleancharge.se</a><p className="text-sm text-slate-300 leading-relaxed border-t border-white/20 pt-5 mt-5">Omfattningen av avtalade supporttjänster framgår av ert avtal. Vid akut fara: avbryt användningen och kontakta relevant jour eller räddningstjänst.</p></aside>
    </div></section>
    <section id="garanti" aria-labelledby="support-garanti" className="scroll-mt-32 pb-14 sm:pb-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-20">
      <div><h2 id="support-garanti" className="font-bold mb-5">Hjälp med tillverkargarantin</h2><p className="text-slate-600 leading-relaxed">Zaptec Go, Zaptec Pro MID och Easee Charge Pro har fem års tillverkargaranti på laddaren enligt respektive tillverkares villkor. För Pro MID-paketets bakplatta och övriga tillbehör bekräftas villkoren separat.</p><div className="flex flex-wrap gap-x-6 gap-y-1 mt-3"><a href="https://www.zaptec.com/guarantee" className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline underline-offset-4">Zaptecs garantivillkor</a><a href="https://easee.com/sv/produkter/elbilsladdare/charge-pro/" className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline underline-offset-4">Easees information om Charge Pro</a></div></div>
      <div className="border-t border-slate-200 pt-6"><h3 className="text-xl font-bold mb-4">Börja med att kontakta oss</h3><p className="text-slate-600 leading-relaxed">Ange ordernummer, serienummer och felbeskrivning. Ha även originalkvitto eller faktura till hands. Vi hjälper er vidare med tillverkaren eller leverantören. Retur behöver godkännas i förväg; eventuellt arbete och frakt bedöms enligt garantivillkoren.</p><Link href="/kontakt?arende=support#kontaktformular" className="inline-flex min-h-11 items-center mt-3 font-semibold text-brand-green-interactive underline underline-offset-4">Skicka garantiärende</Link></div>
    </div></section>
    <section id="installation" className="scroll-mt-32 bg-[#f5f5f7] py-12 sm:py-16"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 gap-8 lg:gap-16"><div><h2 className="font-bold mb-5">Installation och ansvar</h2><p className="text-slate-600 leading-relaxed">{installationResponsibility} Kontakta installatören om elarbete, elsäkerhet eller fel i installationen.</p></div><div><h2 className="font-bold mb-5">Frågor om Monta?</h2><p className="text-slate-600 leading-relaxed">Vi går igenom er utrustning och ert betalupplägg. Funktioner och supportens omfattning behöver stämmas av mot ert avtal.</p><Link href="/monta" className="inline-flex min-h-11 items-center mt-3 font-semibold text-brand-green-interactive underline underline-offset-4">Betallösning med Monta</Link></div></div></section>
  </div>;
}
