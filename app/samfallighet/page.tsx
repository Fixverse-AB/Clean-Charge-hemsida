import type { Metadata } from 'next';
import Link from 'next/link';
import AudiencePage, { DecisionTable, ProjectChecklist } from '@/components/AudiencePage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "Laddstolpar i samfällighet – beslut och bidrag",
  "description": "Laddstolpar för samfällighet: vad som behöver beslutas, laddutrustning för gemensam parkering, debitering via Monta och Ladda bilen-bidraget för medlemmar.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/samfallighet"
  },
  openGraph: { ...openGraphBase, title: "Laddstolpar för samfällighet", description: "Laddutrustning för gemensamma parkeringar, med stöd i produktval, bidragsfrågor och betalhantering via Monta.", url: "https://www.cleancharge.se/samfallighet", images: openGraphImages() },
};

export default function Page() {
  return <AudiencePage path="/samfallighet" title="Laddstolpar för samfällighet" heading="Laddning på gemensam mark börjar med rätt förutsättningar." intro="Vi hjälper samfälligheter med laddutrustning, betalhantering via Monta och bidragsunderlag. Börja med att klargöra mandat, anläggningsbeslut och vilka ytor föreningen ansvarar för." image="/images/hero/juice-YX-BmnafcJE-unsplash.jpg" faq={[
    { question: 'Kan föreningen beställa laddutrustning direkt?', answer: 'Föreningen behöver först klarlägga mandat, anläggningsbeslut och beslutsordning. Vid osäkerhet bör ni ta hjälp av förvaltare, juridisk rådgivare eller relevant myndighet. Vi ersätter inte den prövningen.' },
    { question: 'Hur kan medlemmarnas laddning skiljas åt?', answer: 'Med lämplig utrustning och ett verifierat Monta-upplägg kan användare och debitering hanteras individuellt. Vi går igenom den önskade fördelningen och kontrollerar funktioner och avtalsvillkor.' },
    { question: 'Kan vi bygga ut i flera etapper?', answer: 'Beskriv föreningens möjliga framtida behov redan i planeringen. Installatören bedömer infrastrukturen; vi hjälper att kontrollera produktval och tillbehör. Framtida modellutbud eller kompatibilitet garanteras inte.' },
  ]}>
    <ProjectChecklist title="Klargör detta innan produktvalet" intro="Styrelsen behöver ett tydligt beslutsunderlag innan föreningen binder sig. Bidrag har en separat prövning och ersätter inte föreningens beslut eller tillstånd." items={['Vad omfattar anläggningsbeslutet och vem får fatta beslut om åtgärden?', 'Vilka parkeringsytor, elanslutningar och ledningar disponerar föreningen?', 'Vilka medlemmar ska kunna ladda och hur ska kostnader fördelas?', 'Vilka elunderlag och bedömningar behövs från installatören?']} source={{ label: 'Naturvårdsverket – föreningar och boendeorganisationer', url: 'https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/ladda-bilen-for-foreningar-och-boendeorganisationer/' }} />
    <DecisionTable title="Skilj på tre gemensamma frågor" rows={[
      ['Anläggningen', 'Mark, kabelvägar och tillgänglig effekt behöver bedömas tillsammans.', 'Installatören ansvarar för sin tekniska bedömning och avtalar arbetet direkt med er.'],
      ['Utrustningen', 'Stolpe, fundament, laddare och eventuell mätning ska fungera som en kombination.', 'Vi bekräftar exakt variant och tillbehör i offert, utan generella passformslöften.'],
      ['Användningen', 'Föreningen behöver bestämma åtkomst och principer för betalning.', 'Vi hjälper med Monta-upplägget och verifierar stöd för önskade funktioner.'],
    ]} />
    <section className="py-12 sm:py-16 border-t border-slate-200"><div className="container mx-auto max-w-7xl px-4 sm:px-6"><h2 className="text-2xl font-bold mb-4">Från förankrat beslut till tydlig förfrågan</h2><p className="text-slate-600 leading-relaxed max-w-3xl">När mandat och förutsättningar är utredda kan vi ta fram produktunderlag och offert. Om bidrag är aktuellt stämmer vi av ansökningsordningen innan bindande köp. Leveranstid och omfattning bekräftas i dialog.</p><Link href="/individuell-debitering-laddbox" className="inline-flex min-h-11 items-center mt-4 font-semibold text-brand-green-interactive underline">Fördjupa er i individuell debitering</Link></div></section>
    <section className="py-12 sm:py-16 border-t border-slate-200"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 gap-8"><div><h2 className="font-bold mb-4">Läs vidare inför stämman</h2><p className="text-slate-600 leading-relaxed">Underlag om bidrag, kostnader och debitering som styrelsen kan ta med till föreningens beslut.</p></div><ul className="flex flex-col items-start">{[['Ladda bilen-bidraget för samfälligheter','/ladda-bilen-bidrag'],['Vad kostar en laddbox? Kalkylunderlag','/vad-kostar-laddbox'],['Individuell debitering av laddbox','/individuell-debitering-laddbox'],['Lastbalansering för laddbox','/lastbalansering-laddbox'],['Projektexempel: 20 laddplatser i en förening','/projektexempel-brf-laddning']].map(([label, href]) => <li key={href}><Link href={href} className="inline-flex items-center min-h-11 font-semibold text-brand-green-interactive underline">{label}</Link></li>)}</ul></div></section>
  </AudiencePage>;
}
