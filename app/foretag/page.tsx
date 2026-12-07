import type { Metadata } from 'next';
import Link from 'next/link';
import AudiencePage, { DecisionTable, ProjectChecklist } from '@/components/AudiencePage';
import { openGraphBase, openGraphImages } from '@/lib/seo';
import MontaPrice from '@/components/MontaPrice';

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
    { question: 'När ska vi ta upp bidragsfrågan?', answer: 'Före bindande köp och projektstart behöver ansökningsordningen kontrolleras. Regler och bedömning beror på verksamheten och vilka som ska ladda. Naturvårdsverket beslutar.' },
  ]}>
    <DecisionTable title="Tre behov som behöver olika beslut" rows={[
      ['Verksamhetsfordon', 'Utgå från körsträcka, parkeringstid och när fordonen måste vara redo.', 'Ta med antal fordon idag och planerad förändring i förfrågan.'],
      ['Personal', 'Klargör åtkomst, betalningsansvar och användning utanför arbetstid.', 'Beskriv er laddpolicy så går vi igenom betalhantering via Monta.'],
      ['Besökare', 'Avgör om laddningen ska vara tillgänglig för gäster eller en bredare publik.', 'Betalsätt, åtkomst och villkor stäms av för den aktuella anläggningen.'],
    ]} />
    <ProjectChecklist title="Samla ett användbart projektunderlag" intro="Ett gemensamt underlag förenklar dialogen med oss och er installatör. Bidragsfrågan behöver bedömas för just er verksamhet innan ni binder er till ett köp." items={['Adresser, antal parkeringsplatser och vilka användargrupper som ska ladda.', 'Fordonens parkeringstid, laddbehov och planerad utbyggnad.', 'Tillgängliga elunderlag och kontaktperson hos er installatör.', 'Önskat betalningsansvar, uppföljning och beslutsansvar inom företaget.']} source={{ label: 'Naturvårdsverket – fastighetsbolag och företag', url: 'https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/ladda-bilen-for-fastighetsbolag-och-foretag/' }} />
    <section className="py-12 sm:py-16"><div className="container mx-auto max-w-7xl px-4 sm:px-6"><h2 className="text-2xl font-bold mb-4">Planera effekt och utbyggnad tillsammans.</h2><p className="text-slate-600 leading-relaxed max-w-3xl">Lastbalansering kan fördela tillgänglig effekt men ersätter inte en bedömning av elanslutningen. Er installatör utreder kapacitet och dimensionering. Vi stämmer av laddare, mätning och tillbehör mot underlaget.</p><Link href="/lastbalansering-laddbox" className="inline-flex min-h-11 items-center mt-4 font-semibold text-brand-green-interactive underline">Läs om lastbalansering</Link><Link href="/dc-laddstation#ac-eller-dc" className="flex w-fit min-h-11 items-center font-semibold text-brand-green-interactive underline">Jämför AC och DC för företagets fordon</Link></div></section>
    <MontaPrice />
    <section className="py-12 sm:py-16 border-t border-slate-200"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 gap-8"><div><h2 className="font-bold mb-4">Läs vidare inför beslutet</h2><p className="text-slate-600 leading-relaxed">Kostnad, bidrag och laddtyp hänger ihop. Här finns underlagen som brukar behövas innan företaget begär offert.</p></div><ul className="flex flex-col items-start">{[['Vad kostar en laddbox? Kalkylunderlag','/vad-kostar-laddbox'],['Ladda bilen-bidraget för företag','/ladda-bilen-bidrag'],['DC-laddstation för företag','/dc-laddstation'],['Publik laddning för besökare och gäster','/publik']].map(([label, href]) => <li key={href}><Link href={href} className="inline-flex items-center min-h-11 font-semibold text-brand-green-interactive underline">{label}</Link></li>)}</ul></div></section>
  </AudiencePage>;
}
