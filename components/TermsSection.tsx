import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { applicationHref, installationResponsibility } from '@/lib/offering';

export default function TermsSection() {
  return <div className="bg-white">
    <section className="pt-32 sm:pt-40 pb-16 bg-slate-900 text-white"><div className="container mx-auto max-w-5xl px-4 sm:px-6"><Breadcrumbs items={[{ name: 'Villkor', href: '/villkor' }]} variant="dark" /><h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">Köp, leverans och ansvar</h1><p className="text-lg text-slate-300 max-w-2xl leading-relaxed">Information för organisationskunder. Specifika priser och avtalsvillkor bekräftas i offert och avtal för er beställning.</p></div></section>
    <section className="py-16 sm:py-24"><div className="container mx-auto max-w-4xl px-4 sm:px-6 space-y-10">
      {[
        ['Kundansökan och godkännande', 'Försäljningen riktar sig till företag, BRF:er, samfälligheter och fastighetsbolag. Kundansökan granskas manuellt av Clean Charge. Ett skickat formulär innebär inte att konto eller fakturakredit har godkänts.'],
        ['Offert och betalningsvillkor', 'Produktpriser visas inte offentligt. Vi hanterar förfrågningar och offerter personligen. Fakturakredit prövas separat från kundgodkännandet. Betalningsvillkor och vad som ingår framgår av den bekräftade offerten och avtalet.'],
        ['Direktleverans', 'Utrustningen levereras direkt från leverantör utan eget lager hos Clean Charge. Modell, tillgänglighet, leveransadress och leveranstid bekräftas inför beställning. Webbplatsen visar inga verifierade lagersaldon.'],
        ['Installation', installationResponsibility],
        ['Betalhantering och bidragshjälp', 'Monta är vår plattform för betalhantering av laddningen idag. Funktioner, kompatibilitet och tjänstens omfattning avtalas för er anläggning. Bidragshjälp omfattar bedömning, underlag, ansökan och uppföljning enligt överenskommelse. Myndigheten beslutar om stöd. Kontrollera ansökningsordningen före bindande köp när reglerna kräver det.'],
        ['Reklamation, retur och garanti', 'Kontakta oss med orderunderlag och produktens modell och serienummer. Vi hjälper er vidare enligt tillämpligt avtal och produktens bekräftade villkor. Garanti, returvillkor och ansvar för installationsarbete ska framgå av respektive avtal. Har du ett tidigare privatkundsköp, kontakta oss med ditt underlag så hanteras det enligt villkoren för det köpet.'],
      ].map(([title, text]) => <article key={title} className="border-b border-slate-200 pb-8"><h2 className="text-2xl font-bold mb-4">{title}</h2><p className="text-slate-600 leading-relaxed">{text}</p></article>)}
      <div className="flex flex-wrap gap-6"><Link href={applicationHref} className="inline-flex min-h-11 items-center font-bold text-brand-green-interactive underline">Ansök om kundkonto</Link><Link href="/kontakt" className="inline-flex min-h-11 items-center font-bold text-brand-green-interactive underline">Kontakta oss om villkor</Link></div>
    </div></section>
  </div>;
}
