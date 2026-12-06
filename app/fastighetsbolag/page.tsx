import type { Metadata } from 'next';
import Link from 'next/link';
import AudiencePage, { DecisionTable, ProjectChecklist } from '@/components/AudiencePage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "Laddbox för fastighetsbolag och BRF",
  "description": "Samla inköp av laddutrustning och betalhantering för en fastighet eller ett helt bestånd.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/fastighetsbolag"
  },
  openGraph: { ...openGraphBase, title: "Laddbox för fastighetsbolag och BRF", description: "Samla inköp av laddutrustning och betalhantering för en fastighet eller ett helt bestånd.", url: "https://www.cleancharge.se/fastighetsbolag", images: openGraphImages() },
};

export default function Page() {
  return <AudiencePage path="/fastighetsbolag" title="Laddbox för fastighetsbolag och BRF" heading="Laddbox för fastighetsbolag och BRF." intro="Från en adress till ett helt bestånd. Samordna utrustning och betalhantering över era fastigheter. Vi hjälper er att formulera gemensamma krav och bekräfta förutsättningarna per anläggning." image="/images/solutions/brf.png" faq={[
    { question: 'Kan vi välja samma lösning för alla fastigheter?', answer: 'Gemensamma krav kan förenkla inköp och förvaltning. Elförutsättningar, användare och befintlig utrustning måste ändå kontrolleras per adress innan produktval och betalupplägg bekräftas.' },
    { question: 'Kan vi använda befintliga laddare?', answer: 'Skicka modell, version och befintligt plattformsupplägg. Vi undersöker förutsättningarna. Vi garanterar inte att alla modeller kan anslutas eller att ett plattformsbyte går att genomföra.' },
    { question: 'Hur hanterar ni leveranser till flera adresser?', answer: 'Vi stämmer av omfattning, mottagare och leveransvillkor för varje förfrågan. Utrustningen direktlevereras från leverantör; lagersaldo och leveranstid garanteras inte i katalogen.' },
  ]}>
    <section className="py-14 sm:py-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-16"><div><h2 className="text-3xl sm:text-4xl font-bold mb-5">Inventera per fastighet. Besluta gemensamt.</h2><p className="text-slate-600 leading-relaxed">Börja med en enkel förteckning över adresserna. Den gör det lättare att skilja gemensamma inköpskrav från lokala installationsförutsättningar.</p></div><dl>{[
      ['Användning', 'Boende, hyresgäster, personal och besökare – vem laddar var?'],
      ['Tekniskt nuläge', 'Befintliga modeller, elunderlag, kommunikation och installatörens bedömning.'],
      ['Utbyggnad', 'Antal platser i första etappen och behov vid kommande etapper.'],
      ['Förvaltning', 'Vem ansvarar för användare, betalupplägg och kontakt vid frågor?'],
    ].map(([term, text]) => <div key={term} className="grid sm:grid-cols-[9rem_1fr] gap-2 sm:gap-5 py-5 border-t border-slate-200"><dt className="font-bold">{term}</dt><dd className="text-slate-600 leading-relaxed">{text}</dd></div>)}</dl></div></section>
    <ProjectChecklist title="Ett underlag för inköp och bidragsbedömning" intro="Vilka som använder laddningen påverkar upplägget och kan påverka bidragsbedömningen. Kontrollera reglerna innan bindande köp. Myndigheten beslutar om stöd." items={['En fastighetslista med lokala kontaktpersoner och leveransadresser.', 'Krav på modeller, dokumentation och önskad betalhantering.', 'En ansvarig beställare och tydlig avgränsning mot respektive installatör.', 'Underlag om användargrupper och verksamheten inför bidragsbedömningen.']} source={{ label: 'Naturvårdsverket – fastighetsbolag och företag', url: 'https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/ladda-bilen-for-fastighetsbolag-och-foretag/' }} />
    <section className="py-12 sm:py-16"><div className="container mx-auto max-w-7xl px-4 sm:px-6 flex flex-wrap gap-x-8 gap-y-2">{[['Planering för BRF','/brf'],['Stockholm','/fastighetsbolag/stockholm'],['Göteborg','/fastighetsbolag/goteborg'],['Malmö','/fastighetsbolag/malmo']].map(([label, href]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline">{label}</Link>)}</div></section>
  </AudiencePage>;
}
