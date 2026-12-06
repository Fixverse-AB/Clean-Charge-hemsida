import type { ReactNode } from 'react';
import Link from 'next/link';
import ClientLayout from '@/app/ClientLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import BusinessProcess from '@/components/BusinessProcess';
import FaqSection from '@/components/FaqSection';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, type FaqEntry } from '@/lib/jsonld';
import { businessFaq, applicationHref } from '@/lib/offering';

type OfferingPageProps = {
  path: string;
  title: string;
  heading: string;
  intro: string;
  cards: { title: string; text: string; href?: string }[];
  links?: { label: string; href: string }[];
  faq?: FaqEntry[];
  primaryLink?: { label: string; href: string };
  children?: ReactNode;
};

export default function OfferingPage({ path, title, heading, intro, cards, links = [], faq = businessFaq, primaryLink = { label: 'Se sortimentet', href: '/produkter' }, children }: OfferingPageProps) {
  const schemas = [
    breadcrumbJsonLd([{ name: title, path }]),
    serviceJsonLd({ name: title, path, description: intro, serviceType: 'Laddutrustning och betalhantering' }),
    faqJsonLd(faq),
  ];
  return (
    <ClientLayout>
      {schemas.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}
      <section className="bg-white pt-32 sm:pt-40 pb-16 sm:pb-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[{ name: title, href: path }]} variant="light" />
          <p className="text-brand-green-interactive font-semibold mb-5">Laddutrustning för organisationer i hela Sverige</p>
          <h1 className="text-4xl max-[359px]:text-[2rem] sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] max-w-4xl text-balance mb-6">{heading}</h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mb-8">{intro}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href={primaryLink.href} className="inline-flex items-center justify-center rounded-full bg-brand-green-interactive text-white px-7 py-4 font-bold hover:bg-brand-green-interactive/90">{primaryLink.label}</Link>
            <Link href={applicationHref} className="inline-flex items-center justify-center rounded-full border border-slate-300 px-7 py-4 font-bold hover:bg-slate-50">Ansök om kundkonto</Link>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 border-y border-slate-100 py-16 sm:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-10">Utgå från era förutsättningar</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {cards.map((card) => <article key={card.title} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200">
              <h3 className="text-xl font-bold mb-4">{card.title}</h3>
              <p className="text-slate-600 leading-relaxed">{card.text}</p>
              {card.href && <Link href={card.href} className="inline-flex items-center min-h-11 text-brand-green-interactive font-bold mt-4">Läs mer om {card.title.toLocaleLowerCase('sv-SE')}</Link>}
            </article>)}
          </div>
        </div>
      </section>
      {children}
      <BusinessProcess />
      <FaqSection entries={faq} />
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold mb-6">Fördjupa er och ta nästa steg</h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {[{ label: 'Kontakt och offert', href: '/kontakt' }, { label: 'Hela Sverige', href: '/hela-sverige' }, { label: 'Betallösningar via Monta', href: '/monta' }, ...links].map((link) => <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive hover:underline">{link.label}</Link>)}
          </div>
        </div>
      </section>
    </ClientLayout>
  );
}
