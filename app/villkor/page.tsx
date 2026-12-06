import type { Metadata } from 'next';
import ClientLayout from '@/app/ClientLayout';
import TermsSection from '@/components/TermsSection';
import RelatedSolutions from '@/components/RelatedSolutions';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Allmänna Villkor',
  description:
    'Information om kundansökan, offert, direktleverans och ansvar för organisationskunder. Installation avtalas separat med installatören.',
  alternates: { canonical: 'https://www.cleancharge.se/villkor' },
  openGraph: {
    ...openGraphBase,
    title: 'Allmänna Villkor | Clean Charge AB',
    description: 'Köp- och leveransvillkor för Clean Charge AB:s tjänster och produkter.',
    url: 'https://www.cleancharge.se/villkor',
    images: openGraphImages('Allmänna villkor — Clean Charge AB'),
  },
};

const breadcrumb = breadcrumbJsonLd([
  { name: 'Allmänna Villkor', path: '/villkor' },
]);

export default function VillkorPage() {
  return (
    <ClientLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div>
        <TermsSection />
      </div>
      <RelatedSolutions />
    </ClientLayout>
  );
}
