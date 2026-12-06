import type { Metadata } from 'next';
import Link from 'next/link';
import ClientLayout from '@/app/ClientLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedSolutions from '@/components/RelatedSolutions';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { openGraphBase, openGraphImages } from '@/lib/seo';

const description = 'Information om laddbox hemma. Clean Charges försäljning riktar sig till organisationer; befintliga privatkunder kan kontakta oss för support.';
export const metadata: Metadata = {
  title: 'Laddbox hemma – information för privatpersoner', description,
  alternates: { canonical: 'https://www.cleancharge.se/privat' },
  openGraph: { ...openGraphBase, title: 'Laddbox hemma – information och support', description, url: 'https://www.cleancharge.se/privat', images: openGraphImages() },
};

export default function PrivatPage() {
  return <ClientLayout>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Ladda hemma', path: '/privat' }])) }} />
    <section className="pt-32 sm:pt-40 pb-20 bg-white">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs items={[{ name: 'Ladda hemma', href: '/privat' }]} variant="light" />
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">Laddbox hemma – för dig som privatperson</h1>
        <p className="text-lg text-slate-600 leading-relaxed mb-6">Clean Charges försäljning av laddutrustning riktar sig nu till företag, BRF:er, samfälligheter och fastighetsbolag. Är du befintlig privatkund hjälper vi dig vidare med frågor om din utrustning.</p>
        <Link href="/support" className="inline-flex rounded-full bg-brand-green-interactive text-white px-7 py-4 font-bold hover:bg-brand-green-interactive/90">Kontakta support</Link>
        <div className="border-t border-slate-200 mt-12 pt-10 space-y-5 text-slate-600 leading-relaxed">
          <h2 className="text-2xl font-bold text-slate-900">Produktköp och installation har olika villkor</h2>
          <p>Installation av en laddpunkt behöver bedömas och utföras av ett registrerat elinstallationsföretag. I vårt organisationsupplägg avtalas installationen direkt med installatören.</p>
          <p>Grön teknik för privatpersoner är ett annat stöd än Ladda bilen för organisationer. Enligt Skatteverket ger material som köps från ett annat företag än installatören inte skattereduktion för materialet; endast installationsarbetet kan då ligga till grund. Vi erbjuder inget paket med skatteavdrag på enbart utrustning.</p>
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/godkandaarbetengronteknik.html" className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline">Läs Skatteverkets villkor för grön teknik</a>
          <h2 className="text-2xl font-bold text-slate-900 pt-5">Laddning i förening eller på arbetsplats</h2>
          <p>Be styrelsen, förvaltaren eller arbetsgivaren att kontakta oss. Organisationen kan ansöka om kundkonto och få hjälp med utrustning, betalhantering och bidragsunderlag.</p>
          <Link href="/kontakt" className="inline-flex min-h-11 items-center font-bold text-brand-green-interactive underline">Kontakta Clean Charge</Link>
        </div>
      </div>
    </section>
    <RelatedSolutions current="privat" />
  </ClientLayout>;
}
