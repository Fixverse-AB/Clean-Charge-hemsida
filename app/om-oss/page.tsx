import type { Metadata } from 'next';
import Link from 'next/link';
import ClientLayout from '@/app/ClientLayout';
import AboutSection from '@/components/AboutSection';
import { MapPin, Calendar, CreditCard, Zap, Phone, Mail, ArrowRight } from 'lucide-react';
import { LOCAL_BUSINESS_ID, ORGANIZATION_ID, SITE_URL, breadcrumbJsonLd } from '@/lib/jsonld';
import { openGraphBase, openGraphImages } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';

const breadcrumb = breadcrumbJsonLd([{ name: 'Om Oss', path: '/om-oss' }]);

const aboutPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${SITE_URL}/om-oss#aboutpage`,
  url: `${SITE_URL}/om-oss`,
  name: 'Om Clean Charge AB',
  description:
    'Clean Charge AB grundades 2021 i Örebro och arbetar med laddinfrastruktur för företag och fastighetsbolag med utrustning från flera fabrikat och betalhantering via Monta.',
  inLanguage: 'sv-SE',
  mainEntity: { '@id': ORGANIZATION_ID },
  about: { '@id': LOCAL_BUSINESS_ID },
};

export const metadata: Metadata = {
  title: 'Om oss – laddexperter i Örebro',
  description:
    'Clean Charge AB grundades 2021 i Örebro. Vi hjälper företag, BRF:er, samfälligheter och fastighetsbolag med laddutrustning, betalhantering och bidragshjälp.',
  alternates: { canonical: 'https://www.cleancharge.se/om-oss' },
  openGraph: {
    ...openGraphBase,
    title: 'Om Clean Charge AB – Laddexperter sedan 2021',
    description:
      'Laddutrustning från flera fabrikat, betalhantering via Monta och bidragshjälp för organisationer i hela Sverige.',
    url: 'https://www.cleancharge.se/om-oss',
    images: openGraphImages('Om Clean Charge AB — laddexperter från Örebro sedan 2021'),
  },
};

const VALUES = [
  {
    title: 'Oberoende experter',
    body: 'Vi binder oss inte vid ett enda fabrikat. Vi rekommenderar den hårdvara som passar er bäst – från Zaptec och Easee till Autel och Monta.',
  },
  {
    title: 'Tydligt ansvar',
    body: 'Clean Charge är er kontakt för utrustning, betalhantering och bidragshjälp. Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar.',
  },
  {
    title: 'Långsiktiga relationer',
    body: 'Vi hjälper er att välja utrustning efter dagens behov och planerad utbyggnad. Leveransvillkor, kompatibilitet och tjänster bekräftas i dialog.',
  },
];

const FACTS = [
  { icon: Calendar, label: 'Grundat', value: '2021' },
  { icon: MapPin, label: 'Huvudkontor', value: 'Örebro' },
  { icon: CreditCard, label: 'Operatör', value: 'Monta' },
  { icon: Zap, label: 'Utrustning', value: 'Flera fabrikat' },
];

export default function OmOssPage() {
  return (
    <ClientLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {/* Hero */}
      <section className="hero">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="hero-split">
            <div>
              <Breadcrumbs items={[{ name: 'Om Oss', href: '/om-oss' }]} variant="light" />
              <p className="eyebrow mb-4">Om Clean Charge</p>
              <h1 className="font-black text-slate-900 mb-6 sm:mb-8">
                Vi är specialisterna<br />
                på <span className="text-brand-green-interactive">laddinfrastruktur</span>.
              </h1>
              <p className="hero-lead">
                Clean Charge AB har sin bas i <Link href="/laddbox-orebro" className="text-brand-green-interactive font-semibold underline underline-offset-4">Örebro</Link> och arbetar rikstäckande med B2B-försäljning av laddutrustning. Vi hjälper företag, BRF:er, samfälligheter och fastighetsbolag med produkter, betalhantering via Monta och bidragshjälp.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Clean Charge i korthet">
              {FACTS.map((f) => (
                <div key={f.label} className="flex flex-col min-w-0 rounded-[20px] bg-[#f5f5f7] p-5 sm:p-6 [overflow-wrap:anywhere]">
                  <f.icon className="w-5 h-5 text-brand-green-interactive mb-4" aria-hidden="true" />
                  <dt className="order-last caption font-bold uppercase tracking-widest text-slate-600 mt-1.5">{f.label}</dt>
                  <dd className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-20 items-start">
            <div className="lg:col-span-4">
              <span className="text-brand-green-interactive font-black tracking-[0.3em] uppercase text-xs mb-3 block">Vår historia</span>
              <h2 className="font-black text-slate-900">
                Från Örebro till organisationer i hela Sverige.
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
              <p>
                Vårt erbjudande omfattar laddare från flera fabrikat, laddkablar och relevanta tillbehör. Vi hjälper kunden att formulera behov och välja utrustning utifrån anläggningens förutsättningar.
              </p>
              <p>
                Vi arbetar med direktleverans från leverantör utan eget lager. Modeller, tillgänglighet och leveranstider bekräftas i dialog. Installationen görs av en behörig elektriker, kundens egen eller en som vi förmedlar, och elektrikern lämnar egen offert på elarbetet.
              </p>
              <p>
                Monta är vår plattform för betalhantering idag. Vi hjälper också med bidragsbedömning, underlag, ansökan och uppföljning. Myndigheten beslutar om stödet. Kundansökan granskas manuellt och fakturakredit är ett separat beslut.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 sm:mb-16">
            <span className="text-brand-green-interactive font-black tracking-[0.3em] uppercase text-xs mb-3 block">Det här tror vi på</span>
            <h2 className="font-black text-slate-900">
              Tre principer som styr hur vi jobbar.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5 sm:gap-8">
            {VALUES.map((v, i) => (
              <div key={v.title} className="bg-white p-7 sm:p-10 rounded-3xl border border-slate-100 hover:border-cc-green/30 hover:shadow-xl hover:shadow-cc-green/5 transition-all">
                <p className="text-[13px] font-black uppercase tracking-[0.3em] text-brand-green-interactive mb-5">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-3">{v.title}</h3>
                <p className="text-sm sm:text-base text-slate-500 font-medium leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="min-w-0 lg:col-span-5">
              <span className="text-brand-green-interactive font-black tracking-[0.3em] uppercase text-xs mb-3 block">Möt teamet</span>
              <h2 className="font-black text-slate-900 mb-5">
                Du pratar direkt med beslutsfattaren.
              </h2>
              <p className="text-base sm:text-lg text-slate-500 font-medium leading-relaxed">
                Vi är ett litet team med ett tydligt fokus. Kontakta oss om produktval, betalhantering eller bidragsunderlag. Vi följer upp ärendet personligen under kontorstid.
              </p>
            </div>
            <div className="min-w-0 lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-cc-green/20 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 flex flex-col sm:flex-row items-start gap-6 sm:gap-10">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-cc-green/15 border border-cc-green/30 flex items-center justify-center shrink-0">
                    <span className="text-3xl sm:text-4xl font-black text-brand-green-interactive tracking-tighter">PL</span>
                  </div>
                  <div className="w-full min-w-0 flex-1">
                    <p className="text-[13px] font-black uppercase tracking-[0.3em] text-brand-green mb-2">VD & Ekonomiansvarig</p>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4">Petra Lind</h3>
                    <div className="flex min-w-0 flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-5">
                      <a href="mailto:petra.lind@cleancharge.se" className="inline-flex min-w-0 max-w-full min-h-11 items-center gap-2.5 text-sm font-bold text-slate-300 hover:text-brand-green transition-colors">
                        <Mail className="w-4 h-4 shrink-0" />
                        <span className="min-w-0 [overflow-wrap:anywhere]">petra.lind@cleancharge.se</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-cc-green/20 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 flex flex-col sm:flex-row items-start gap-6 sm:gap-10">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-cc-green/15 border border-cc-green/30 flex items-center justify-center shrink-0">
                    <span className="text-3xl sm:text-4xl font-black text-brand-green-interactive tracking-tighter">RS</span>
                  </div>
                  <div className="w-full min-w-0 flex-1">
                    <p className="text-[13px] font-black uppercase tracking-[0.3em] text-brand-green mb-2">Teknik & Drift</p>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4">Rávon Eric Albin Strawder</h3>
                    <div className="flex min-w-0 flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-5">
                      <a href="tel:0722110026" className="inline-flex items-center min-h-11 gap-2.5 text-sm font-bold text-slate-300 hover:text-brand-green transition-colors">
                        <Phone className="w-4 h-4" />
                        072-211 00 26
                      </a>
                      <a href="mailto:ravon.strawder@cleancharge.se" className="inline-flex min-w-0 max-w-full min-h-11 items-center gap-2.5 text-sm font-bold text-slate-300 hover:text-brand-green transition-colors">
                        <Mail className="w-4 h-4 shrink-0" />
                        <span className="min-w-0 [overflow-wrap:anywhere]">ravon.strawder@cleancharge.se</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-cc-green/20 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 flex flex-col sm:flex-row items-start gap-6 sm:gap-10">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-cc-green/15 border border-cc-green/30 flex items-center justify-center shrink-0">
                    <span className="text-3xl sm:text-4xl font-black text-brand-green-interactive tracking-tighter">EL</span>
                  </div>
                  <div className="w-full min-w-0 flex-1">
                    <p className="text-[13px] font-black uppercase tracking-[0.3em] text-brand-green mb-2">Inköp</p>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4">Elisabeth Lindh</h3>
                    <div className="flex min-w-0 flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-5">
                      <a href="tel:019333099" className="inline-flex items-center min-h-11 gap-2.5 text-sm font-bold text-slate-300 hover:text-brand-green transition-colors">
                        <Phone className="w-4 h-4" />
                        019-33 30 99
                      </a>
                      <a href="mailto:elisabeth.lindh@cleancharge.se" className="inline-flex min-w-0 max-w-full min-h-11 items-center gap-2.5 text-sm font-bold text-slate-300 hover:text-brand-green transition-colors">
                        <Mail className="w-4 h-4 shrink-0" />
                        <span className="min-w-0 [overflow-wrap:anywhere]">elisabeth.lindh@cleancharge.se</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why us – återanvänd befintlig sektion längst ner */}
      <AboutSection />
    </ClientLayout>
  );
}