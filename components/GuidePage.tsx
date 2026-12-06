import type { ReactNode } from 'react';
import Link from 'next/link';
import ClientLayout from '@/app/ClientLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleMeta from '@/components/ArticleMeta';
import EditorialSources from '@/components/EditorialSources';
import FaqSection from '@/components/FaqSection';
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, type FaqEntry } from '@/lib/jsonld';

type GuidePageProps = {
  path: string;
  title: string;
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
  sources?: { label: string; href: string }[];
  links: { label: string; href: string }[];
  faq: FaqEntry[];
  datePublished?: string;
  dateModified?: string;
  reviewed?: boolean;
  imagePath?: string;
  afterIntro?: ReactNode;
  children?: ReactNode;
};

export default function GuidePage({ path, title, intro, sections, sources = [], links, faq, datePublished = '2026-07-03', dateModified = '2026-11-04', reviewed = true, imagePath, afterIntro, children }: GuidePageProps) {
  const isGrant = path === '/ladda-bilen-bidrag';
  const contactHref = `/kontakt?arende=${isGrant ? 'bidrag' : 'projekt'}#kontaktformular`;
  const schemas = [
    articleJsonLd({ headline: title, path, description: intro, datePublished, dateModified, imagePath }),
    breadcrumbJsonLd([{ name: title, path }]), faqJsonLd(faq),
  ];
  return <ClientLayout>
    {schemas.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}
    <section className="pt-32 sm:pt-36 lg:pt-40 pb-10 sm:pb-14 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumbs items={[{ name: title, href: path }]} variant="light" />
        <h1 className="text-[2.4rem] sm:text-5xl lg:text-6xl font-[800] tracking-tighter leading-[1.05] mb-6 text-balance max-w-4xl">{title}</h1>
        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mb-6">{intro}</p>
        <ArticleMeta published={datePublished} modified={dateModified} reviewed={reviewed} />
        {isGrant && <Link href={contactHref} className="inline-flex min-h-[52px] items-center rounded-full bg-brand-green-interactive text-white px-6 py-3 font-bold hover:bg-[#00664c]">Få hjälp med bidragsansökan</Link>}
      </div>
    </section>
    {afterIntro && <div className="bg-white pb-10 sm:pb-14"><div className="container mx-auto max-w-7xl px-4 sm:px-6">{afterIntro}</div></div>}
    <section className="pb-14 sm:pb-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[0.65fr_1.35fr] gap-9 lg:gap-20 items-start">
        <nav aria-label="I den här guiden" className="bg-slate-50 rounded-[1.5rem] p-6 sm:p-7 lg:sticky lg:top-32"><h2 className="text-lg font-bold mb-3">I den här guiden</h2><ol>{sections.map((section,index) => <li key={section.title}><a href={`#guide-avsnitt-${index+1}`} className="inline-flex min-h-11 items-center py-2 text-sm font-semibold text-slate-700 hover:text-brand-green-interactive hover:underline underline-offset-4">{section.title}</a></li>)}</ol></nav>
        <div className="space-y-9 sm:space-y-12">{sections.map((section,index) => <article id={`guide-avsnitt-${index+1}`} key={section.title} className="scroll-mt-32 border-t border-slate-200 pt-7 max-w-3xl"><h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-5">{section.title}</h2><div className="space-y-4 text-slate-600 leading-relaxed">{section.paragraphs.map(text => <p key={text}>{text}</p>)}</div></article>)}</div>
      </div>
    </section>
    {children}
    <section className="py-12 sm:py-16 bg-[#f5f5f7]"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-[1.2fr_1fr] gap-7 lg:gap-16 items-center"><div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-5">{isGrant ? 'Ta bidragsfrågan från början.' : 'Nästa steg för er organisation'}</h2>
      <p className="text-slate-600 leading-relaxed max-w-2xl">{isGrant ? 'Vi hjälper er med bedömning, underlag, ansökan och uppföljning. Stäm av reglerna före bindande köp. Myndigheten beslutar om stöd.' : 'Beskriv behov och förutsättningar så hjälper vi er vidare. Kundansökan granskas manuellt. Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar.'}</p>
      <div className="flex flex-wrap gap-x-7 gap-y-1 mt-4">{links.map(link => <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center font-semibold text-brand-green-interactive hover:underline underline-offset-4">{link.label}</Link>)}</div>
      </div><div className="md:justify-self-end"><Link href={contactHref} className="inline-flex min-h-[52px] items-center rounded-full bg-brand-green-interactive text-white px-6 py-3 font-bold hover:bg-[#00664c]">{isGrant ? 'Prata med oss om bidrag' : 'Prata med oss om ert projekt'}</Link></div>
    </div></section>
    {sources.length > 0 && <section className="py-12"><div className="container mx-auto max-w-7xl px-4 sm:px-6"><EditorialSources sources={sources} /></div></section>}
    <FaqSection entries={faq} />
  </ClientLayout>;
}
