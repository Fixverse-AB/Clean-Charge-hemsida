import type { Metadata } from 'next';
import Link from 'next/link';
import AudiencePage, { DecisionTable, ProjectChecklist } from '@/components/AudiencePage';
import { openGraphBase, openGraphImages } from '@/lib/seo';
import MontaPrice from '@/components/MontaPrice';
import { formatSek, productPrice } from '@/lib/prices';

const CHARGERS: { id: string; name: string; fit: string }[] = [
  { id: 'zaptec-pro-mid', name: 'Zaptec Pro MID + bakplatta', fit: 'För större personal- och kundparkeringar där många laddare delar på samma elanslutning. MID-mätaren ger underlag för debitering per användare.' },
  { id: 'easee-charge-pro', name: 'Easee Charge Pro', fit: 'AC-laddare upp till 22 kW för arbetsplatser och gemensamma parkeringar, med fem års tillverkargaranti.' },
  { id: 'charge-amps-aura-rcd', name: 'Charge Amps Aura RCD', fit: 'Två Typ 2-uttag i samma enhet. Passar där två bilar ska laddas från en plats, till exempel vid entrén eller på besöksparkeringen.' },
  { id: 'zaptec-go', name: 'Zaptec Go', fit: 'Kompakt laddbox upp till 22 kW för mindre företag med några få laddplatser, till exempel för egna tjänstebilar.' },
];

const CHARGER_PRICES = CHARGERS.map(c => productPrice(c.id)).filter((p): p is number => p !== undefined);
const MIN_PRICE = formatSek(Math.min(...CHARGER_PRICES));
const MAX_PRICE = formatSek(Math.max(...CHARGER_PRICES));

const STEPS: [string, string][] = [
  ['Kartlägg behovet', 'Vilka ska ladda, hur länge står bilarna parkerade och hur många laddplatser behövs nu och om några år?'],
  ['Låt elektrikern bedöma elen', 'En behörig elektriker kontrollerar elanslutning, säkringar och dragningar. Lastbalansering kan ofta göra att fler laddare ryms utan större elarbeten.'],
  ['Sök bidraget före beställning', 'Företag ska som huvudregel skicka in ansökan om Ladda bilen-bidraget innan material beställs eller installationen börjar. Offerter får tas in först.'],
  ['Offert och beställning', 'Ni får vår offert på laddboxar och tillbehör. Elektrikern lämnar en egen offert på installationen.'],
  ['Installation', 'Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar.'],
  ['Betalning och drift via Monta', 'Vi sätter upp laddarna i Monta med priser, åtkomst och debitering för personal, verksamhetsfordon och besökare.'],
];

export const metadata: Metadata = {
  "title": "Laddbox för företag – laddstolpar och bidrag",
  "description": "Laddbox och laddstolpar för företag: utrustning för personal, verksamhetsfordon och besökare, betalning via Monta och hjälp med Ladda bilen-bidraget.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/foretag"
  },
  openGraph: { ...openGraphBase, title: "Laddbox för företag", description: "Laddutrustning för arbetsplatser, verksamhetsfordon och besökare i hela Sverige.", url: "https://www.cleancharge.se/foretag", images: openGraphImages() },
};

export default function Page() {
  return <AudiencePage path="/foretag" title="Laddbox för företag" heading="Laddbox för företag. För hela arbetsdagen." intro="Planera laddning för personal, verksamhetsfordon och besökare. Vi hjälper er med laddutrustning, betalhantering via Monta och underlag för bidragsbedömning." image="/images/solutions/zaptec-pro-garage.webp" imageAlt="Zaptec Pro-laddare och gröna fordon i ett parkeringsgarage" imageCaption="Miljöbild: Zaptec. Foto: Einar Aslaksen Photography." imagePositionClassName="object-[45%_50%] lg:object-[45%_18%]" faq={[
    { question: 'Hur skiljer vi företagets laddning från personalens?', answer: 'Börja med att definiera användargrupper och vem som ska stå för kostnaden. Vi går igenom ett möjligt Monta-upplägg och verifierar vilka funktioner som stöds av vald utrustning och avtal.' },
    { question: 'Behöver vi snabbladdning?', answer: 'Parkeringstid, körmönster och elförutsättningar avgör behovet. Högsta möjliga laddeffekt är inte alltid rätt dimensionering. Installatören bedömer anläggningen; vi hjälper med produktval.' },
    { question: 'Vad kostar en laddbox för företag?', answer: `Laddboxarna vi rekommenderar för företag kostar från ${MIN_PRICE} till ${MAX_PRICE} exklusive moms per styck. Till det kommer installation, som elektrikern offererar, och betalhantering via Monta. Ladda bilen-bidraget kan täcka 20 till 50 procent av kostnaderna, högst 15 000 kronor per ny laddpunkt.` },
    { question: 'Kan företaget ta betalt för laddningen?', answer: 'Ja. Med Monta kan ni sätta pris per kWh och styra vem som får ladda, till exempel gratis för verksamhetsfordon, ett pris för personal och ett annat för besökare. Debiteringen sker automatiskt i appen eller med laddbricka.' },
    { question: 'När ska vi ta upp bidragsfrågan?', answer: 'Före bindande köp och projektstart behöver ansökningsordningen kontrolleras. Regler och bedömning beror på verksamheten och vilka som ska ladda. Naturvårdsverket beslutar.' },
  ]}>
    <DecisionTable title="Tre behov som behöver olika beslut" rows={[
      ['Verksamhetsfordon', 'Utgå från körsträcka, parkeringstid och när fordonen måste vara redo.', 'Ta med antal fordon idag och planerad förändring i förfrågan.'],
      ['Personal', 'Klargör åtkomst, betalningsansvar och användning utanför arbetstid.', 'Beskriv er laddpolicy så går vi igenom betalhantering via Monta.'],
      ['Besökare', 'Avgör om laddningen ska vara tillgänglig för gäster eller en bredare publik.', 'Betalsätt, åtkomst och villkor stäms av för den aktuella anläggningen.'],
    ]} />
    <section className="py-14 sm:py-20 border-t border-slate-200"><div className="container mx-auto max-w-7xl px-4 sm:px-6"><h2 className="font-bold mb-5">Vilken laddbox passar företaget?</h2><p className="text-slate-600 leading-relaxed max-w-3xl mb-8">Rätt laddbox för företag beror på antal laddplatser, elanslutningen och hur laddningen ska debiteras. Alla laddare nedan är AC-laddare med Typ 2 och kan kopplas till Monta. Priserna gäller laddaren exklusive moms, frakt och installation.</p><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8">{CHARGERS.map(({ id, name, fit }) => { const price = productPrice(id); return <article key={id} className="border-t border-slate-300 py-6"><h3 className="text-xl font-bold mb-2"><Link href={`/produkter/${id}`} className="hover:underline">{name}</Link></h3>{price && <p className="text-sm font-semibold text-slate-900 mb-3">{formatSek(price)} exkl. moms</p>}<p className="text-slate-600 leading-relaxed">{fit}</p></article>; })}</div><Link href="/basta-laddboxen" className="inline-flex min-h-11 items-center mt-2 font-semibold text-brand-green-interactive underline">Jämför Zaptec och Easee i guiden Bästa laddboxen</Link></div></section>
    <section className="py-14 sm:py-20 bg-[#f5f5f7]"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-20"><div><h2 className="font-bold mb-5">Vad kostar laddbox för företag?</h2><p className="text-slate-600 leading-relaxed mb-4">Kostnaden består av tre delar: laddboxarna, installationen och betalhanteringen. Laddboxarna ovan kostar från {MIN_PRICE} exkl. moms per styck. Installationen offereras av elektrikern och beror på avstånd, kabeldragning, markarbete och elanslutningens skick.</p><p className="text-slate-600 leading-relaxed mb-4">Ladda bilen-bidraget kan sänka kostnaden. För laddning åt anställda och tjänstebilar täcker det 50 procent för små företag, 40 procent för medelstora och 20 procent för stora, högst 15 000 kronor per ny laddpunkt.</p><Link href="/vad-kostar-laddbox" className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline">Läs hela kalkylunderlaget</Link></div><div><h3 className="text-xl font-bold mb-4">Räkneexempel: 10 nya laddpunkter</h3><p className="text-slate-600 leading-relaxed mb-4">Anta att projektets stödberättigande kostnader blir 250 000 kronor för laddboxar, material och installation. Taket blir då 10 × 15 000 = 150 000 kronor.</p><ul className="space-y-0">{[['Litet företag, 50 procent', '125 000 kr i bidrag'], ['Medelstort företag, 40 procent', '100 000 kr i bidrag'], ['Stort företag, 20 procent', '50 000 kr i bidrag']].map(([label, value]) => <li key={label} className="flex justify-between gap-4 border-t border-slate-200 py-4 text-slate-700"><span>{label}</span><span className="font-semibold text-slate-900 whitespace-nowrap">{value}</span></li>)}</ul><p className="text-sm text-slate-500 mt-3">Exemplet är förenklat. Storleken räknas på hela koncernen och Naturvårdsverket beslutar i varje enskilt fall.</p></div></div></section>
    <section className="py-14 sm:py-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6"><h2 className="font-bold mb-8">Så går laddprojektet till</h2><ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10">{STEPS.map(([heading, text], i) => <li key={heading} className="border-t border-slate-300 py-6"><h3 className="text-xl font-bold mb-3"><span className="text-brand-green-interactive mr-2">{i + 1}.</span>{heading}</h3><p className="text-slate-600 leading-relaxed">{text}</p></li>)}</ol></div></section>
    <ProjectChecklist title="Samla ett användbart projektunderlag" intro="Ett gemensamt underlag förenklar dialogen med oss och er installatör. Bidragsfrågan behöver bedömas för just er verksamhet innan ni binder er till ett köp." items={['Adresser, antal parkeringsplatser och vilka användargrupper som ska ladda.', 'Fordonens parkeringstid, laddbehov och planerad utbyggnad.', 'Tillgängliga elunderlag och kontaktperson hos er installatör.', 'Önskat betalningsansvar, uppföljning och beslutsansvar inom företaget.']} source={{ label: 'Naturvårdsverket – fastighetsbolag och företag', url: 'https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/ladda-bilen-for-fastighetsbolag-och-foretag/' }} />
    <section className="py-12 sm:py-16"><div className="container mx-auto max-w-7xl px-4 sm:px-6"><h2 className="text-2xl font-bold mb-4">Planera effekt och utbyggnad tillsammans.</h2><p className="text-slate-600 leading-relaxed max-w-3xl">Lastbalansering kan fördela tillgänglig effekt men ersätter inte en bedömning av elanslutningen. Er installatör utreder kapacitet och dimensionering. Vi stämmer av laddare, mätning och tillbehör mot underlaget.</p><Link href="/lastbalansering-laddbox" className="inline-flex min-h-11 items-center mt-4 font-semibold text-brand-green-interactive underline">Läs om lastbalansering</Link><Link href="/dc-laddstation#ac-eller-dc" className="flex w-fit min-h-11 items-center font-semibold text-brand-green-interactive underline">Jämför AC och DC för företagets fordon</Link></div></section>
    <MontaPrice />
    <section className="py-12 sm:py-16 border-t border-slate-200"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 gap-8"><div><h2 className="font-bold mb-4">Läs vidare inför beslutet</h2><p className="text-slate-600 leading-relaxed">Kostnad, bidrag och laddtyp hänger ihop. Här finns underlagen som brukar behövas innan företaget begär offert.</p></div><ul className="flex flex-col items-start">{[['Vad kostar en laddbox? Kalkylunderlag','/vad-kostar-laddbox'],['Ladda bilen-bidraget för företag','/ladda-bilen-bidrag'],['DC-laddstation för företag','/dc-laddstation'],['Publik laddning för besökare och gäster','/publik']].map(([label, href]) => <li key={href}><Link href={href} className="inline-flex items-center min-h-11 font-semibold text-brand-green-interactive underline">{label}</Link></li>)}</ul></div></section>
  </AudiencePage>;
}
