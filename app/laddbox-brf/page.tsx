import type { Metadata } from 'next';
import ClientLayout from '@/app/ClientLayout';
import Link from 'next/link';
import {
  CheckCircle2,
  Phone,
  ArrowRight,
  Gauge,
  Wallet,
  ClipboardList,
  Users,
  MapPin,
} from 'lucide-react';
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/jsonld';
import { openGraphBase, openGraphImages } from '@/lib/seo';
import RelatedSolutions from '@/components/RelatedSolutions';
import FaqSection from '@/components/FaqSection';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleMeta from '@/components/ArticleMeta';
import EditorialSources from '@/components/EditorialSources';
import { ProjectChecklist } from '@/components/AudiencePage';
import MontaPrice from '@/components/MontaPrice';

const PUBLISHED_DATE = '2026-08-17';
const MODIFIED_DATE = '2026-12-07';

export const metadata: Metadata = {
  title: 'Laddbox för BRF – el, debitering och bidrag',
  description:
    'Laddbox för BRF: underlag för styrelsen, lastbalansering i garaget, individuell debitering via Monta och Ladda bilen-bidraget. Från beslut till drift.',
  keywords: [
    'laddbox brf',
    'laddbox bostadsrättsförening',
    'lastbalansering laddbox',
    'individuell debitering elbil',
    'laddstolpe brf',
    'laddbox föreningsgarage',
    'zaptec pro brf',
  ],
  openGraph: {
    ...openGraphBase,
    title: 'Laddbox till BRF – lastbalansering, debitering och bidrag',
    description:
      'Så tar styrelsen beslut, lastbalanserar garaget och debiterar varje medlem för sin egen laddning.',
    url: 'https://www.cleancharge.se/laddbox-brf',
    images: openGraphImages(
      'Laddbox till BRF — lastbalansering, debitering och bidrag',
      '/laddbox-brf/opengraph-image',
    ),
    type: 'article',
    publishedTime: PUBLISHED_DATE,
    modifiedTime: MODIFIED_DATE,
    authors: ['Clean Charge AB'],
  },
  alternates: { canonical: 'https://www.cleancharge.se/laddbox-brf' },
};

const breadcrumb = breadcrumbJsonLd([
  { name: 'Kunskapsbank', path: '/kunskap' },
  { name: 'Laddbox till BRF', path: '/laddbox-brf' },
]);

const article = articleJsonLd({
  headline: 'Laddbox till BRF – lastbalansering, debitering och bidrag',
  path: '/laddbox-brf',
  description:
    'Guide till laddbox i bostadsrättsförening: lastbalansering i garaget, individuell debitering via Monta och Ladda bilen-bidraget.',
  datePublished: PUBLISHED_DATE,
  dateModified: MODIFIED_DATE,
});

const faqEntries = [
  {
    question: 'Behöver föreningen bygga ut elen för att sätta laddboxar i garaget?',
    answer:
      'Oftast inte från start. Lastbalansering fördelar den effekt som redan finns i fastigheten mellan laddarna och övrig förbrukning, så att säkringen inte löser ut. En elbesiktning visar om ni kan börja med befintlig anslutning och när en utbyggnad faktiskt lönar sig.',
  },
  {
    question: 'Hur betalar medlemmarna för sin egen laddning?',
    answer:
      'Vi går igenom identifiering, tariffer och individuell debitering via Monta. Tillgängliga funktioner, mätning och villkor beror på exakt modell, version och avtal. Föreningen beslutar om kostnadsfördelningen.',
  },
  {
    question: 'Kan vi börja med några platser och bygga ut senare?',
    answer:
      'Planera möjliga framtida etapper med installatören från början. Vad som kan återanvändas beror på dimensionering, valda produkter och framtida behov. En utbyggnad är inte garanterat möjlig utan ytterligare elarbete.',
  },
  {
    question: 'Vilken laddbox passar BRF bäst?',
    answer:
      'Utgå från antal platser, elförutsättningar och önskad betalhantering. Katalogen innehåller bland annat paketet Zaptec Pro MID med bakplatta och Easee Charge Pro. Vi hjälper er att kontrollera exakt version och Monta-stöd innan produktvalet bekräftas.',
  },
  {
    question: 'Kan BRF:en få Ladda bilen-bidrag?',
    answer:
      'Villkoren beror på organisation och vilka som ska ladda. Vi hjälper med bidragsbedömning, underlag, ansökan och uppföljning; Naturvårdsverket beslutar. Stäm av reglerna innan bindande köp, särskilt vid ekonomisk verksamhet.',
  },
  {
    question: 'Vad behöver styrelsen för att fatta beslut?',
    answer:
      'Ett underlag med antal platser, elcentralens utrymme, föreslagen etappindelning, hur debiteringen sköts och en offert. Vi tar fram det underlaget efter en kostnadsfri genomgång av garaget – sedan kan styrelsen ta frågan till stämman.',
  },
];

const faq = faqJsonLd(faqEntries);

const steps = [
  {
    title: 'El och behov',
    desc: 'Hur många platser, vilken säkring, och hur garaget faktiskt används. Utan det blir både offert och styrelsebeslut gissningar.',
  },
  {
    title: 'Underlag till styrelsen',
    desc: 'Etappplan, lastbalansering, debiteringsmodell och pris. Något ni kan ta till stämman utan att översätta elektrikerjargong.',
  },
  {
    title: 'Bidrag och installation',
    desc: 'Kontrollera ansökningsordningen före bindande köp. Installationen görs av en behörig elektriker, föreningens egen eller en som vi förmedlar.',
  },
  {
    title: 'Debitering och drift',
    desc: 'Vi kontrollerar Monta-stöd för vald utrustning och stämmer av debitering och support enligt överenskommelse. Installatören ansvarar för elarbetet.',
  },
];

const pillars = [
  {
    icon: Gauge,
    title: 'Lastbalansering',
    desc: 'Garagets el räcker sällan till 11 kW per plats. Systemet delar ut effekten som finns, natt mot dag, så att huset och bilarna samsas.',
  },
  {
    icon: Wallet,
    title: 'Individuell debitering',
    desc: 'Varje medlem betalar sin kWh. Föreningen tar inte elkostnaden på gemensamheten, och ni slipper excel-listor i källaren.',
  },
  {
    icon: ClipboardList,
    title: 'Styrelseunderlag',
    desc: 'Besiktning, etappplan och offert som går att besluta om. Inte en säljpresentation som saknar säkringstabell.',
  },
  {
    icon: Users,
    title: 'Skalbar utbyggnad',
    desc: 'Första etappen täcker de som kör elbil i dag. Nästa etapp hänger på samma stam när kön växer.',
  },
];

const cities = [
  {
    name: 'Stockholm',
    href: '/fastighetsbolag/stockholm',
    desc: 'Innerstadsgarage där elen redan är trång och lastbalansering är A och O.',
  },
  {
    name: 'Göteborg',
    href: '/fastighetsbolag/goteborg',
    desc: 'BRF och hyresfastighet från hamnen ut mot kranskommunerna.',
  },
  {
    name: 'Malmö',
    href: '/fastighetsbolag/malmo',
    desc: 'Nyare föreningsgarage i Malmö, Lund och Öresund.',
  },
];

export default function LaddboxBrfPage() {
  return (
    <ClientLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />

      <section className="hero">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="hero-split"><div>
            <Breadcrumbs
              items={[
                { name: 'Kunskapsbank', href: '/kunskap' },
                { name: 'Laddbox till BRF', href: '/laddbox-brf' },
              ]}
              variant="light"
            />
            <p className="eyebrow mb-4">Guide för styrelser och fastighetsägare</p>
            <h1 className="font-black text-slate-900 mb-8">
              Laddbox till{' '}
              <span className="text-brand-green-interactive">BRF</span>
              {' '}– lastbalansering, debitering och bidrag.
            </h1>
            <p className="hero-lead">
              En villa-laddbox i ett föreningsgarage blir snabbt orättvis och dyr. Här är hur ni tar beslut, delar effekten och ser till att varje medlem betalar sin egen laddning.
            </p>
            <ArticleMeta published={PUBLISHED_DATE} modified={MODIFIED_DATE} />
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/fastighetsbolag"
                className="btn btn-primary"
              >
                Lösning för BRF & fastighet
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:0197604290"
                className="btn btn-secondary"
              >
                <Phone className="w-5 h-5" />
                019-760 42 90
              </a>
            </div>
          </div></div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-black text-slate-900 mb-4">
            Fyra saker som skiljer BRF från villa
          </h2>
          <p className="text-slate-500 text-lg mb-16 max-w-xl">
            Samma Zaptec-laddare, helt annan kalkyl. Det är därför styrelsen behöver ett annat underlag än villaägaren.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-slate-50 border border-slate-100 rounded-3xl p-8 hover:border-[#00b182]/30 hover:bg-emerald-50/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-brand-green-interactive mb-6 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-black text-white mb-6">
            Lastbalansering är{' '}
            <span className="text-brand-green-interactive">inte en extragrej.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-6 max-w-3xl">
            Laddarna delar elkapacitet med fastighetens övriga förbrukning. Installatören behöver bedöma hur mycket effekt som finns tillgänglig och hur laddningen ska dimensioneras. Lastbalansering kan vara en del av lösningen.
          </p>
          <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-3xl">
            Dynamisk lastbalansering använder mätning för att anpassa laddningen till tillgänglig effekt. Exakt laddare, mätutrustning och integration måste kontrolleras tillsammans; stödet kan skilja mellan modeller och versioner.
          </p>
          <Link
            href="/basta-laddboxen"
            className="inline-flex items-center gap-3 text-brand-green font-black text-sm uppercase tracking-wider hover:gap-4 transition-all min-h-11"
          >
            Så jämför ni laddare för anläggningen
            <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="mt-5 flex flex-wrap gap-6">
            <Link href="/produkter/zaptec-pro-mid" className="focus-on-dark inline-flex min-h-11 items-center text-white font-semibold underline">Zaptec Pro MID med bakplatta</Link>
            <Link href="/produkter/easee-charge-pro" className="focus-on-dark inline-flex min-h-11 items-center text-white font-semibold underline">Easee Charge Pro</Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-black text-slate-900 mb-6">
                Individuell debitering, inte schablon
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Om elen till garaget går på föreningens abonnemang utan mätning per användare betalar den utan elbil för grannens pendling. Det är det vanligaste skälet till att stämmor säger nej.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Med rätt utrustning och konfiguration kan Monta hantera användare och individuell debitering. Funktioner och eventuella framtida ändringar behöver kontrolleras för den valda modellen.
              </p>
              <Link
                href="/monta"
                className="inline-flex items-center gap-3 text-brand-green-interactive font-black text-sm uppercase tracking-wider hover:gap-4 transition-all min-h-11"
              >
                Så fungerar Monta
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div>
              <h2 className="font-black text-slate-900 mb-6">
                Bidraget är inte samma som för villa
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Ladda bilen för organisationer är skilt från privatpersoners grön teknik. Villkoren beror på organisationen och vilka som ska använda laddarna. Vid ekonomisk verksamhet ska ansökan komma in före påbörjad åtgärd; bindande avtal får inte tecknas före ansökan enligt Naturvårdsverkets FAQ.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Vi tar fram kalkylen ni skickar in. Siffrorna och villkoren ligger i bidragsguiden, inte här – de ändras, och ni ska inte fatta beslut på en föråldrad procentsats i en annan artikel.
              </p>
              <Link
                href="/ladda-bilen-bidrag"
                className="inline-flex items-center gap-3 text-brand-green-interactive font-black text-sm uppercase tracking-wider hover:gap-4 transition-all min-h-11"
              >
                Ladda bilen-bidraget 2026
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-black text-slate-900 mb-4">
            Från garagebesök till drift
          </h2>
          <p className="text-slate-500 text-lg mb-16 max-w-xl">
            Fyra steg. Inget av dem kräver att styrelsen blir elektriker.
          </p>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="bg-white border border-slate-100 rounded-3xl p-8"
              >
                <p className="text-[13px] font-black uppercase tracking-widest text-emerald-700 mb-4">
                  Steg {index + 1}
                </p>
                <h3 className="text-xl font-black text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-black text-slate-900 mb-4">
            Samma modell i tre storstäder
          </h2>
          <p className="text-slate-500 text-lg mb-16 max-w-xl">
            Vi har vårt huvudkontor i Örebro och säljer utrustning rikstäckande. Föreningen avtalar installationen direkt med egen eller förmedlad installatör.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {cities.map((city) => (
              <Link
                key={city.href}
                href={city.href}
                className="block bg-slate-50 border border-slate-100 rounded-3xl p-8 hover:border-[#00b182]/30 hover:bg-emerald-50/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-brand-green-interactive mb-6 shadow-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900 mb-3">{city.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{city.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <EditorialSources
            sources={[
              {
                label: 'Elsäkerhetsverket – installera laddningspunkt',
                href: 'https://www.elsakerhetsverket.se/privatpersoner/din-elanlaggning/bygga-och-renovera/installation-av-elbilsladdare/installera-din-laddningspunkt/',
              },
              {
                label: 'Naturvårdsverket – Ladda bilen för föreningar',
                href: 'https://www.naturvardsverket.se/bidrag/ladda-bilen/forandringar-i-ladda-bilen-bidraget/',
              },
              {
                label: 'Zaptec – dynamisk lastbalansering',
                href: 'https://help.zaptec.com/using-products/what-is-dynamic-phase-and-load-balancing-with-zaptec-pro?lang=en-GB',
              },
            ]}
          />
        </div>
      </section>

      <MontaPrice />

      <ProjectChecklist
        title="Underlag inför föreningens nästa möte"
        intro="Vi hjälper er att samla produktinformation och bidragsunderlag. Föreningen fattar sina beslut och myndigheten prövar stödansökan. Stäm av ansökningsordningen innan bindande köp."
        items={[
          'Antal befintliga och planerade laddplatser samt vilka som ska använda dem.',
          'Uppgifter om garage, mark, elanslutning och befintlig laddutrustning.',
          'Önskad modell för betalning, åtkomst och löpande kontakt.',
          'Installatörens tekniska bedömning och tydligt avgränsade offerter.',
        ]}
        source={{ label: 'Naturvårdsverket – föreningar och boendeorganisationer', url: 'https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/ladda-bilen-for-foreningar-och-boendeorganisationer/' }}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="font-black text-slate-900 mb-4">Fördjupning för styrelsen</h2>
            <p className="text-slate-600 leading-relaxed">
              Guider om de frågor som brukar avgöra beslutet: medlemmars rätt till laddpunkt, elkapacitet, debitering och hur ett färdigt projekt kan se ut.
            </p>
          </div>
          <ul className="flex flex-col items-start">
            {[
              ['Rätt till laddpunkt i BRF – checklista för styrelsen', '/ratt-till-laddpunkt-brf'],
              ['Projektexempel: laddbox för BRF med 20 platser', '/projektexempel-brf-laddning'],
              ['Lastbalansering för laddbox – så fungerar det', '/lastbalansering-laddbox'],
              ['Individuell debitering av laddbox', '/individuell-debitering-laddbox'],
              ['Ladda bilen-bidraget för BRF och samfällighet', '/ladda-bilen-bidrag'],
              ['Vad kostar en laddbox?', '/vad-kostar-laddbox'],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="inline-flex items-center min-h-11 font-semibold text-brand-green-interactive underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection entries={faqEntries} />

      <RelatedSolutions current="fastighetsbolag" />

      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-black text-slate-900 mb-6">
            Behöver styrelsen ett underlag?
          </h2>
          <p className="text-slate-500 text-lg mb-10">
            Skicka adress och ungefärligt antal platser. Vi återkommer om produktval och betalhantering. Installatören bedömer elförutsättningarna.{' '}
            <Link href="/ratt-till-laddpunkt-brf" className="inline-flex items-center min-h-11 text-brand-green-interactive font-semibold underline">
              Checklista: rätt till laddpunkt i BRF
            </Link>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="btn btn-primary"
            >
              Skicka offertförfrågan
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:0197604290"
              className="btn btn-secondary"
            >
              <Phone className="w-5 h-5" />
              Ring direkt
            </a>
          </div>
        </div>
      </section>
    </ClientLayout>
  );
}
