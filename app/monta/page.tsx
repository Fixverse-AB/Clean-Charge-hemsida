import type { Metadata } from 'next';
import ClientLayout from '@/app/ClientLayout';
import MontaHubSection from '@/components/MontaHubSection';
import { MONTA_PRICE } from '@/components/MontaPrice';
import FaqSection from '@/components/FaqSection';
import RelatedSolutions from '@/components/RelatedSolutions';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/lib/jsonld';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Monta betallösning för BRF och företag',
  description:
    'Clean Charge hjälper företag, BRF och fastighetsbolag med betalhantering av laddningen via Monta. Funktioner och kompatibilitet stäms av för er anläggning.',
  keywords: [
    'Monta operatör',
    'Monta laddbox',
    'betallösning laddbox',
    'debitering laddbox',
    'betalning laddstation',
    'laddbox BRF debitering',
    'laddbox företag betalning',
  ],
  alternates: { canonical: 'https://www.cleancharge.se/monta' },
  openGraph: {
    ...openGraphBase,
    title: 'Monta betallösning för BRF och företag | Clean Charge',
    description:
      'Betalhantering via Monta för boende, personal och besökare. Omfattning och kompatibilitet bekräftas för er anläggning.',
    url: 'https://www.cleancharge.se/monta',
    images: openGraphImages('Monta för laddning — betalhantering genom Clean Charge'),
  },
};

const breadcrumb = breadcrumbJsonLd([
  { name: 'Betallösning med Monta', path: '/monta' },
]);

const jsonLd = {
  ...serviceJsonLd({
  name: 'Betalhantering via Monta',
  path: '/monta',
  description:
    'Betalhantering via Monta för organisationskunders laddutrustning. Kompatibilitet, funktioner och tjänstens omfattning bekräftas i dialog.',
  serviceType: 'Betalhantering för elbilsladdning',
  }),
  offers: {
    '@type': 'Offer',
    url: 'https://www.cleancharge.se/monta#pris-och-betalning',
    priceCurrency: 'SEK',
    price: MONTA_PRICE.perChargePointMonth,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: MONTA_PRICE.perChargePointMonth,
      priceCurrency: 'SEK',
      valueAddedTaxIncluded: false,
      unitText: 'laddpunkt och månad',
    },
    description: `${MONTA_PRICE.perChargePointMonth} kr per laddpunkt och månad plus ${MONTA_PRICE.revenueSharePct} % av laddintäkten exkl. moms (${MONTA_PRICE.revenueSharePctVolume} % från ${MONTA_PRICE.volumeFromChargePoints} laddpunkter). Ingen bindningstid.`,
  },
};

const faqEntries = [
  { question: 'Vem är vår kontakt för betalhanteringen?', answer: 'Clean Charge är er kontakt. Vi använder Monta som plattform för betalhantering av laddningen idag och går igenom ert behov av användarhantering, tariffer och uppföljning.' },
  { question: 'Fungerar alla laddare med Monta?', answer: 'Kompatibilitet behöver verifieras för exakt laddarmodell, version och önskade funktioner. Vi lovar inte generellt stöd för alla laddare eller ett fritt byte mellan plattformar.' },
  { question: 'Fungerar Zaptec med Monta?', answer: 'Zaptec Go och Zaptec Pro finns på Montas lista över laddare som stöds. I vårt sortiment finns Zaptec Go och paketet Zaptec Pro MID med bakplatta. Vilka funktioner som fungerar beror på version och upplägg, så vi kontrollerar det för er anläggning innan offerten.' },
  { question: 'Vad kostar betalhanteringen?', answer: '69 kr per laddpunkt och månad, allt inkluderat, plus 8 procent av laddintäkten exkl. moms. Från 50 laddpunkter är andelen 5 procent. Ingen bindningstid och en månads uppsägning. Alla priser är exkl. moms. Laddutrustningen offereras separat.' },
  { question: 'Utför Clean Charge installationen?', answer: 'Installationen görs av en behörig elektriker, antingen er egen eller en som vi förmedlar kontakt med. Elektrikern lämnar egen offert på elarbetet och ansvarar för det. Clean Charge levererar laddutrustningen och sätter upp betalhanteringen via Monta.' },
];

const faq = faqJsonLd(faqEntries);

export default function MontaPage() {
  return (
    <ClientLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <MontaHubSection />
      <FaqSection entries={faqEntries} />
      <RelatedSolutions current="monta" />
    </ClientLayout>
  );
}
