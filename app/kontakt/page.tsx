import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ClientLayout from '@/app/ClientLayout';
import ContactSection from '@/components/ContactSection';
import { LOCAL_BUSINESS_ID, ORGANIZATION_ID, SITE_URL, breadcrumbJsonLd } from '@/lib/jsonld';
import { openGraphBase, openGraphImages } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Kontakt, kundansökan och offert',
  description:
    'Ansök om att bli organisationskund eller fråga om laddutrustning, betalhantering och bidragshjälp. Manuell granskning; fakturakredit prövas separat.',
  alternates: { canonical: 'https://www.cleancharge.se/kontakt' },
  openGraph: {
    ...openGraphBase,
    title: 'Kontakt, kundansökan och offert | Clean Charge AB',
    description:
      'Kundansökan, offert på laddutrustning och frågor om Monta och bidragshjälp.',
    url: 'https://www.cleancharge.se/kontakt',
    images: openGraphImages('Kontakta Clean Charge AB — kostnadsfri rådgivning och offert'),
  },
};

const breadcrumb = breadcrumbJsonLd([{ name: 'Kontakt', path: '/kontakt' }]);

const contactPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${SITE_URL}/kontakt#contactpage`,
  url: `${SITE_URL}/kontakt`,
  name: 'Kontakta Clean Charge AB',
  description:
    'Kontakt och manuell kundansökan för organisationer som behöver laddutrustning, betalhantering eller bidragshjälp.',
  inLanguage: 'sv-SE',
  mainEntity: { '@id': ORGANIZATION_ID },
  about: { '@id': LOCAL_BUSINESS_ID },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+46197604290',
    email: 'info@cleancharge.se',
    contactType: 'sales and customer service',
    areaServed: 'SE',
    availableLanguage: ['Swedish'],
  },
};

export default function KontaktPage() {
  return (
    <ClientLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="pt-32 sm:pt-36 lg:pt-40 pb-10 sm:pb-14 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[{ name: 'Kontakt', href: '/kontakt' }]} />
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-7 lg:gap-16 items-end">
            <div><h1 className="text-[2.5rem] sm:text-5xl lg:text-6xl font-[800] tracking-tighter leading-[1.05] mb-5">Kontakt för<br />er laddning.</h1><p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">Fråga om utrustning, betalhantering via Monta eller bidragshjälp. Vi hjälper företag, BRF:er, samfälligheter och fastighetsbolag i hela Sverige.</p></div>
            <div><p className="text-sm font-semibold text-slate-600 mb-2">Prata med oss</p><a href="tel:0197604290" className="inline-flex min-h-11 items-center text-2xl font-bold tracking-tight hover:text-brand-green-interactive">019-760 42 90</a><p className="text-sm text-slate-500 mt-1">Vardagar 09:00–17:00</p><div className="flex flex-wrap gap-x-6 gap-y-1 mt-3"><Link href="/kontakt?arende=kundansokan#kontaktformular" className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline underline-offset-4">Ansök om kundkonto</Link><Link href="/kontakt?arende=support#kontaktformular" className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline underline-offset-4">Supportärende</Link></div></div>
          </div>
        </div>
      </section>

      <div id="kontaktformular" className="scroll-mt-28">
      <Suspense fallback={<div className="min-h-96 bg-slate-50 py-16 px-4 text-center text-slate-600" role="status">Laddar formulär…</div>}>
        <ContactSection />
      </Suspense>
      </div>
    </ClientLayout>
  );
}
