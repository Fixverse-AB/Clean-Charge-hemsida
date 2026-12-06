import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ClientLayout from '@/app/ClientLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqSection from '@/components/FaqSection';
import MontaSection from '@/components/MontaSection';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, type FaqEntry } from '@/lib/jsonld';

export default function AudiencePage({ path, title, heading, intro, image, imageAlt = 'Laddning vid fastighet, miljöbild', imageCaption, imagePositionClassName = 'object-[45%_50%]', children, faq }: { path: string; title: string; heading: string; intro: string; image: string; imageAlt?: string; imageCaption?: string; imagePositionClassName?: string; children: ReactNode; faq: FaqEntry[] }) {
  const schemas = [breadcrumbJsonLd([{ name: title, path }]), serviceJsonLd({ name: title, path, description: intro, serviceType: 'Laddutrustning och betalhantering' }), faqJsonLd(faq)];
  return <ClientLayout>
    {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
    <section className="pt-32 sm:pt-36 lg:pt-40 pb-12 sm:pb-20 bg-white"><div className="container mx-auto max-w-7xl px-4 sm:px-6">
      <Breadcrumbs items={[{ name: title, href: path }]} />
      <div className="grid items-center gap-9 sm:gap-12">
        <div className="max-w-4xl mx-auto text-center"><h1 className="text-[2.4rem] sm:text-5xl lg:text-7xl font-[800] tracking-tighter leading-[1.05] mb-6">{heading}</h1><p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6 max-w-2xl mx-auto">{intro}</p><div className="flex flex-wrap justify-center gap-x-6 gap-y-2"><Link href="/kontakt?arende=projekt#kontaktformular" className="inline-flex items-center min-h-[52px] bg-brand-green-interactive text-white px-6 py-3 rounded-full text-sm sm:text-base font-bold hover:bg-[#00664c]">Planera laddprojektet med oss</Link><a href="#planera" className="inline-flex items-center min-h-12 text-brand-green-interactive font-semibold underline underline-offset-4">Se beslutsunderlaget</a></div></div>
        <figure className="min-w-0"><div className="relative aspect-[4/3] lg:aspect-[2.2/1] overflow-hidden rounded-[28px]"><Image src={image} alt={imageAlt} fill sizes="(max-width: 1023px) 95vw, 1232px" priority className={`object-cover ${imagePositionClassName}`} /></div>{imageCaption && <figcaption className="text-xs text-slate-500 mt-2">{imageCaption}</figcaption>}</figure>
      </div>
    </div></section>
    <div id="planera" className="scroll-mt-28">{children}</div>
    <MontaSection />
    <section className="bg-slate-950 text-white py-14 sm:py-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-20"><div><h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-5">Tydliga roller.<br />Hela vägen.</h2><Link href="/produkter" className="focus-on-dark inline-flex min-h-11 items-center text-white font-semibold underline underline-offset-4">Se sortimentet</Link></div><div><p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-5">Clean Charge säljer utrustningen och hjälper med produktval, betalhantering och bidragsunderlag. Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar.</p><p className="text-slate-300 leading-relaxed mb-5">Elektrikern lämnar egen offert på elarbetet. Produktval och leveransvillkor bekräftas i offert.</p><Link href="/kontakt?arende=kundansokan" className="focus-on-dark inline-flex min-h-12 items-center bg-white text-slate-950 px-6 py-3 rounded-full font-bold hover:bg-slate-100">Ansök om kundkonto</Link></div></div></section>
    <FaqSection entries={faq} />
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 pb-10 flex flex-wrap gap-x-7 gap-y-2 text-sm font-semibold text-brand-green-interactive">{[['Företag','/foretag'],['BRF','/brf'],['Fastighetsbolag','/fastighetsbolag'],['Samfällighet','/samfallighet'],['Hela Sverige','/hela-sverige'],['Guider','/kunskap']].filter(([, href]) => href !== path).map(([label, href]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center hover:underline">{label}</Link>)}</div>
  </ClientLayout>;
}

export function DecisionTable({ title, intro, rows }: { title: string; intro?: string; rows: [string, string, string][] }) {
  return <section className="py-14 sm:py-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6"><h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-5">{title}</h2>{intro && <p className="text-slate-600 leading-relaxed max-w-2xl mb-8">{intro}</p>}<div className="grid md:grid-cols-3 gap-x-10">{rows.map(([heading, need, decision]) => <article key={heading} className="border-t border-slate-300 py-6"><h3 className="text-xl font-bold mb-4">{heading}</h3><p className="text-slate-600 leading-relaxed mb-4">{need}</p><p className="text-sm text-slate-700 leading-relaxed font-medium">{decision}</p></article>)}</div></div></section>;
}
export function ProjectChecklist({ title, intro, items, source }: { title: string; intro: string; items: string[]; source: { label: string; url: string } }) {
  return <section className="py-14 sm:py-20 bg-[#f5f5f7]"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-20"><div><h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-5">{title}</h2><p className="text-slate-600 leading-relaxed max-w-lg">{intro}</p><Link href="/ladda-bilen-bidrag" className="inline-flex min-h-11 items-center mt-4 font-bold text-brand-green-interactive underline">Så hjälper vi er med bidrag</Link><a href={source.url} className="block py-3 text-sm font-semibold text-brand-green-interactive underline underline-offset-4">{source.label}</a></div><ul className="space-y-0">{items.map(item => <li key={item} className="flex gap-4 border-t border-slate-200 py-4 leading-relaxed text-slate-700"><span aria-hidden="true" className="w-4 h-4 mt-1.5 shrink-0 rounded-sm border border-brand-green-interactive" />{item}</li>)}</ul></div></section>;
}
