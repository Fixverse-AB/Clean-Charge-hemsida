import Link from 'next/link';
import Image from 'next/image';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function MontaHubSection() {
  return <div className="bg-white">
    <section className="bg-[#003dff] text-white pt-32 sm:pt-36 lg:pt-40 pb-12 sm:pb-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumbs items={[{ name: 'Betallösning med Monta', href: '/monta' }]} variant="dark" />
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-9 lg:gap-14 items-center">
          <div>
            <Image src="/images/brand/monta-logo.svg" alt="Monta" width={164} height={49} unoptimized className="h-9 sm:h-11 w-auto brightness-0 invert mb-7" />
            <h1 className="text-[2.5rem] sm:text-5xl lg:text-6xl font-[800] tracking-tighter leading-[1.05] mb-6">Betalning för laddning.<br />Med Monta.</h1>
            <p className="text-base sm:text-lg text-white leading-relaxed mb-7 max-w-lg">Clean Charge är er kontakt för betalhanteringen. Monta är plattformen vi använder idag för användare, tariffer och debitering av laddningen. Exempel från Monta Charge. Funktioner och tillgång beror på ert avtal och vald utrustning.</p>
            <Link href="/kontakt?arende=monta#kontaktformular" className="focus-on-dark inline-flex min-h-[52px] items-center rounded-full bg-white text-[#003dff] px-6 sm:px-7 py-3 font-bold text-sm sm:text-base hover:bg-blue-50">Prata med oss om betalhantering</Link>
          </div>
          <figure className="min-w-0">
            <div className="relative aspect-[6/5] lg:aspect-square overflow-hidden rounded-[28px] ">
              <Image src="/images/brand/Charge_2.png" alt="Exempel från Monta Charge-appen med laddning och betalning i mobilen" fill priority sizes="(max-width: 1023px) 190vw, 95vw" className="object-cover object-right origin-right scale-[1.45] lg:scale-[1.2]" />
            </div>
          </figure>
        </div>
      </div>
    </section>
    <section id="pris-och-betalning" aria-labelledby="monta-upplagg" className="scroll-mt-32 bg-white py-14 text-slate-900 sm:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="monta-upplagg" className="max-w-3xl text-2xl font-bold tracking-tight sm:text-3xl">
          Pris och betalning för BRF och arbetsplatser
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          En behörig administratör kan sätta olika laddpriser för medlemmar och andra förare i Monta.
          Laddpunktens åtkomst avgör vilka som kan använda den.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
          <article className="border-t border-slate-300 pt-6">
            <h3 className="text-xl font-bold mb-3">För en BRF</h3>
            <p className="text-slate-600 leading-relaxed">
              Samla de boende som ska ladda i en prisgrupp och ge dem ett fast pris per kWh.
              Om föreningen även erbjuder publik laddning kan förare som inte är medlemmar i
              anläggningens Monta-konto få ett separat publikt pris.
            </p>
          </article>
          <article className="border-t border-slate-300 pt-6">
            <h3 className="text-xl font-bold mb-3">För en arbetsplats</h3>
            <p className="text-slate-600 leading-relaxed">
              Lägg personal som betalar för sin laddning i en egen prisgrupp. Bestäm vilka laddpunkter
              personalen får använda och vem som står för kostnaden när verksamhetens fordon laddas.
            </p>
          </article>
        </div>
        <p className="mt-8 max-w-3xl text-slate-600 leading-relaxed">
          Vi stämmer av åtkomst, identifiering, betalsätt och uppföljning för just er anläggning.
          Modell, version, kommunikation och önskade funktioner kontrolleras innan upplägget bekräftas.
        </p>
        <a href="https://monta.com/help/en_US/monta-hub-charge-points-pricing-access/price-groups-ev-drivers" className="mt-3 inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline underline-offset-4">
          Så fungerar prisgrupper enligt Monta
        </a>
      </div>
    </section>
    <section className="bg-[#f5f5f7] py-14 sm:py-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-9 lg:gap-20">
      <div><h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08] mb-6">Har ni redan laddare?</h2><p className="text-slate-600 leading-relaxed max-w-lg mb-5">Skicka exakt modell, version och ert nuvarande upplägg. Vi undersöker vad som är möjligt innan vi bekräftar kompatibilitet eller ett plattformsbyte.</p><Link href="/kontakt?arende=monta#kontaktformular" className="inline-flex min-h-12 items-center rounded-full bg-brand-green-interactive text-white px-6 py-3 font-bold hover:bg-[#00664c]">Gå igenom er anläggning</Link></div>
      <div className="border-t border-slate-300 pt-6 lg:pt-0 lg:border-t-0"><h3 className="text-xl font-bold mb-4">Ta med till samtalet</h3><ul className="space-y-0">{['Fabrikat, modell, version och antal laddpunkter.', 'Vilka som ska få ladda och önskat betalningsansvar.', 'Befintlig operatör, kommunikation och kontaktperson.'].map(item => <li key={item} className="border-b border-slate-300 py-4 text-slate-700 leading-relaxed">{item}</li>)}</ul></div>
    </div></section>
    <section className="py-12 sm:py-16"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 gap-8 lg:gap-16"><div><h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">Produktval och installation</h2><p className="text-slate-600 leading-relaxed">Vi hjälper er med utrustningen och betalhanteringen. Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar.</p><Link href="/produkter" className="inline-flex min-h-11 items-center mt-3 font-semibold text-brand-green-interactive underline underline-offset-4">Se modellöversikten</Link></div><div><h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">Fördjupa er hos Monta</h2><p className="text-slate-600 leading-relaxed mb-2">Montas plattform omfattar flera produkter och tjänster. Det betyder inte att allt ingår i Clean Charges upplägg.</p><a href="https://monta.com/en/supported-charging-stations/" className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline underline-offset-4">Montas lista över laddare</a><br /><a href="https://monta.com/en/products/hub-charge-point-management-system/" className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline underline-offset-4">Läs om Monta Hub hos Monta</a></div></div></section>
  </div>;
}
