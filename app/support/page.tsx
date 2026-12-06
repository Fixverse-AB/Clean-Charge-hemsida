import type { Metadata } from 'next';
import ClientLayout from '@/app/ClientLayout';
import SupportSection from '@/components/SupportSection';
import FaqSection from '@/components/FaqSection';
import RelatedSolutions from '@/components/RelatedSolutions';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/jsonld';
import { openGraphBase, openGraphImages } from '@/lib/seo';
import { manufacturerWarrantyFaq } from '@/lib/offering';

export const metadata: Metadata = {
  title: 'Support & Hjälp med din Laddbox',
  description:
    'Behöver du hjälp med din laddbox? Clean Charge AB hjälper dig vidare med utrustning och betalhantering vardagar 09–17. Ring 019-760 42 90 eller mejla info@cleancharge.se.',
  alternates: { canonical: 'https://www.cleancharge.se/support' },
  openGraph: {
    ...openGraphBase,
    title: 'Support – Hjälp med din laddbox | Clean Charge AB',
    description:
      'Support vardagar 09:00–17:00. Ring 019-760 42 90 eller mejla info@cleancharge.se så hjälper vi dig.',
    url: 'https://www.cleancharge.se/support',
    images: openGraphImages('Support för laddbox — felsökning, garanti och hjälp med Monta'),
  },
};

const breadcrumb = breadcrumbJsonLd([{ name: 'Support', path: '/support' }]);

const faqEntries = [
  manufacturerWarrantyFaq,
  { question: 'Vad gör jag om laddboxen inte fungerar?', answer: 'Använd tillverkarens användarinstruktioner och kontakta oss med modell, serienummer och felbeskrivning. Gör inga egna elarbeten. Kontakta installatören vid installationsfel eller misstänkt elsäkerhetsproblem.' },
  { question: 'När kan jag nå er support?', answer: 'Vardagar 09:00–17:00 via 019-760 42 90 eller info@cleancharge.se. Omfattningen av avtalade supporttjänster framgår av ert avtal.' },
  { question: 'Var hittar jag rätt manual?', answer: 'Kontakta oss med fabrikat, modell och version så hjälper vi er hitta tillverkarens aktuella dokumentation.' },
  { question: 'Vem ansvarar för elarbete och utbyggnad?', answer: 'Ni avtalar installation och elarbete direkt med egen eller förmedlad installatör. Clean Charge hjälper med utrustning och betalhantering enligt överenskommelse.' },
];

const faq = faqJsonLd(faqEntries);

export default function SupportPage() {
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
      <SupportSection />
      <FaqSection entries={faqEntries} />
      <RelatedSolutions />
    </ClientLayout>
  );
}
