import Link from 'next/link';
import { PRODUCTS } from '@/lib/catalog';
import ProjectPaths from '@/components/ProjectPaths';
import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import ProductVisual from '@/components/ProductVisual';

import { businessFaq } from '@/lib/offering';
import MontaSection from '@/components/MontaSection';

import FaqSection from '@/components/FaqSection';
import ClientLayout from '@/app/ClientLayout';
import { faqJsonLd } from '@/lib/jsonld';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Clean Charge AB | Laddutrustning och betalhantering i Sverige' },
  description:
    'Laddutrustning för företag, BRF:er, samfälligheter och fastighetsbolag i hela Sverige. Betalhantering via Monta, bidragshjälp och manuell kundansökan.',
  alternates: { canonical: 'https://www.cleancharge.se' },
  openGraph: {
    ...openGraphBase,
    title: 'Clean Charge AB | Laddutrustning och betalhantering i Sverige',
    description:
      'Laddare från flera fabrikat, laddkablar och tillbehör. Clean Charge hjälper er med betalhantering via Monta och bidragsansökan.',
    url: 'https://www.cleancharge.se',
    images: openGraphImages(),
  },
};

const faqEntries = businessFaq;

const faq = faqJsonLd(faqEntries);

export default function HomePage() {
  return (
    <ClientLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <div className="min-h-screen flex flex-col bg-white">
        <Hero />
        <section className="py-16 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-wrap justify-between items-center gap-3 mb-5 sm:mb-7">
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Laddare och paket</h2>
              <Link href="/produkter" className="inline-flex items-center min-h-11 font-semibold text-brand-green-interactive underline underline-offset-4">Utforska hela sortimentet</Link>
            </div>
            <div className="grid md:grid-cols-3 md:gap-8">
              {PRODUCTS.slice(0, 3).map(product => <Link href={`/produkter/${product.id}`} key={product.id} className="group py-5 sm:py-6 min-w-0">
                <ProductVisual product={product} compact />
                <p className="text-sm text-slate-500 mt-4 mb-2">{product.kind === 'paket' ? 'Laddarpaket' : product.variant}</p>
                <h3 className="text-xl font-bold tracking-tight group-hover:text-brand-green-interactive mb-3">{product.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{product.features.join(' · ')}</p>
                <span className="inline-flex items-center min-h-11 mt-2 text-sm font-semibold text-brand-green-interactive group-hover:underline">Se produktunderlag</span>
              </Link>)}
            </div>
          </div>
        </section>
        <MontaSection />
        <ProjectPaths />
      </div>
      <FaqSection entries={faqEntries} />
    </ClientLayout>
  );
}
