import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ClientLayout from '@/app/ClientLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import { breadcrumbJsonLd, SITE_URL } from '@/lib/jsonld';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Kunskapsbank – Guider om Laddboxar',
  description:
    'Guider och projektexempel från Clean Charge: priser, bidrag, lastbalansering, individuell debitering och planering av laddbox för villa, BRF, samfällighet och företag.',
  alternates: { canonical: 'https://www.cleancharge.se/kunskap' },
  openGraph: {
    ...openGraphBase,
    title: 'Kunskapsbank – Guider om laddboxar | Clean Charge AB',
    description:
      'Praktiska guider och projektexempel om kostnader, bidrag, lastbalansering, debitering och val av laddbox.',
    url: 'https://www.cleancharge.se/kunskap',
    images: openGraphImages(
      'Clean Charges kunskapsbank — guider om laddboxar, priser och bidrag',
      '/kunskap/opengraph-image',
    ),
  },
};

const guides = [
  {
    href: '/ratt-till-laddpunkt-brf',
    title: 'Rätt till laddpunkt i BRF – checklista för styrelsen',
    description: 'Ta emot en boendes begäran: avtal, tekniskt underlag, kostnadsansvar och beslut.',
    label: 'Styrelseguide',
  },
  {
    href: '/laddbox-brf',
    title: 'Laddbox till BRF',
    description: 'Lastbalansering, individuell debitering och underlag till styrelsen.',
    label: 'BRF-guide',
  },
  {
    href: '/projektexempel-brf-laddning',
    title: 'Projektexempel: BRF med 20 platser',
    description: 'Så kan effekt, stegvis utbyggnad, lastbalansering och debitering planeras tillsammans.',
    label: 'Projektexempel',
  },
  {
    href: '/lastbalansering-laddbox',
    title: 'Lastbalansering för laddbox',
    description: 'Så används fastighetens tillgängliga effekt smartare mellan en eller flera laddpunkter.',
    label: 'Teknikguide',
  },
  {
    href: '/individuell-debitering-laddbox',
    title: 'Individuell debitering av laddbox',
    description: 'Användare, mätning och betalhantering via Monta.',
    label: 'Driftguide',
  },
  {
    href: '/vad-kostar-laddbox',
    title: 'Vad kostar en laddbox 2026?',
    description: 'Kostnadsposter och offertunderlag för utrustning, installation och betalhantering.',
    label: 'Prisguide',
  },
  {
    href: '/ladda-bilen-bidrag',
    title: 'Ladda bilen-bidraget 2026',
    description: 'Bidragsbedömning, rätt ansökningsordning och hjälp med underlag.',
    label: 'Bidragsguide',
  },
  {
    href: '/basta-laddboxen',
    title: 'Bästa laddboxen för ditt behov',
    description: 'Jämför behov, laddeffekt, montering och önskat betalupplägg.',
    label: 'Jämförelse',
  },
];

const audiences = [
  { href: '/privat', title: 'Villa & radhus', description: 'Information och support för befintliga privatkunder.' },
  { href: '/fastighetsbolag', title: 'BRF & fastighet', description: 'Skalbar laddning och individuell debitering.' },
  { href: '/foretag', title: 'Företag', description: 'Laddning för anställda, besökare och fordonsflottor.' },
];

const breadcrumb = breadcrumbJsonLd([{ name: 'Kunskapsbank', path: '/kunskap' }]);
const collection = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}/kunskap#collection`,
  name: 'Clean Charges kunskapsbank om laddboxar',
  url: `${SITE_URL}/kunskap`,
  inLanguage: 'sv-SE',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: guides.map((guide, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: guide.title,
      url: `${SITE_URL}${guide.href}`,
    })),
  },
};

export default function KnowledgePage() {
  return (
    <ClientLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />

      <section className="pt-32 sm:pt-36 lg:pt-40 pb-12 sm:pb-20 bg-white"><div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumbs items={[{ name: 'Kunskapsbank', href: '/kunskap' }]} />
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-14 items-center"><div><h1 className="text-[2.5rem] sm:text-5xl lg:text-6xl font-[800] tracking-tighter leading-[1.05] mb-6">Guider som gör valet av laddbox enklare.</h1><p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">Börja med frågan ni behöver lösa. Här finns underlag för produktval, laddprojekt, betalhantering och bidragsbedömning.</p></div><figure><div className="relative aspect-[16/10] lg:aspect-[6/5] overflow-hidden rounded-[1.5rem] sm:rounded-[2.5rem]"><Image src="/images/hero/juice-YX-BmnafcJE-unsplash.jpg" alt="Miljöbild med elbil, kabel och laddstolpe vid en byggnad" fill priority sizes="(max-width: 1023px) 95vw, 43vw" className="object-cover object-[45%_50%]" /></div></figure></div>
      </div></section>
      <section className="pb-14 sm:pb-20" aria-labelledby="guides-heading"><div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="guides-heading" className="text-3xl sm:text-4xl font-bold tracking-tight mb-8 sm:mb-11">Våra guider och projektexempel</h2>
        <div className="grid md:grid-cols-2 gap-x-10 lg:gap-x-20">{guides.map(({href,title,description,label}) => <article key={href} className="border-t border-slate-200 py-6 sm:py-7"><p className="text-sm font-semibold text-brand-green-interactive mb-3">{label}</p><h3 className="text-2xl font-bold tracking-tight mb-3"><Link href={href} className="hover:text-brand-green-interactive">{title}</Link></h3><p className="text-slate-600 leading-relaxed max-w-lg">{description}</p><Link href={href} className="inline-flex min-h-11 items-center mt-2 font-semibold text-brand-green-interactive underline underline-offset-4" aria-label={`Läs ${title}`}>Läs guiden</Link></article>)}</div>
      </div></section>
      <section className="bg-[#003dff] text-white py-12 sm:py-16"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-[1.2fr_1fr] gap-7 lg:gap-16 items-center"><div><h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08] mb-5">Betalningen är en del av laddlösningen.</h2><p className="text-blue-50 leading-relaxed max-w-xl">Vilka ska ladda och vem ska betala? Clean Charge hjälper er med betalhantering via Monta. Vi stämmer av modell, funktioner och avtal för er anläggning.</p></div><div className="md:justify-self-end"><Link href="/monta" className="focus-on-dark inline-flex min-h-[52px] items-center rounded-full bg-white text-[#003dff] px-6 py-3 font-bold hover:bg-blue-50">Betallösning med Monta</Link></div></div></section>
      <section className="py-14 sm:py-20" aria-labelledby="audiences-heading"><div className="container mx-auto max-w-7xl px-4 sm:px-6"><h2 id="audiences-heading" className="text-3xl sm:text-4xl font-bold tracking-tight mb-8">Utgå från er situation.</h2><div className="grid md:grid-cols-3 gap-8 lg:gap-12">{audiences.map(({href,title,description}) => <div key={href} className="border-t border-slate-200 pt-5"><h3 className="text-xl font-bold mb-3">{title}</h3><p className="text-slate-600 leading-relaxed mb-3">{description}</p><Link href={href} className="inline-flex min-h-11 items-center text-brand-green-interactive font-semibold underline underline-offset-4">Läs mer för er</Link></div>)}</div></div></section>
    </ClientLayout>
  );
}
