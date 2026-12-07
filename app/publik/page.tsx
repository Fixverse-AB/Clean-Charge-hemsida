import type { Metadata } from 'next';
import OfferingPage from '@/components/OfferingPage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "Publik laddstation för företag och parkering",
  "description": "Publik laddning för parkeringar, handelsplatser, hotell och besöksmål: laddutrustning, betalning via Monta och stöd för laddpunkter på gästparkering.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/publik"
  },
  openGraph: { ...openGraphBase, title: "Publik laddstation för företag och parkeringar", description: "Laddutrustning och betalhantering för parkeringar, handelsplatser och besöksmål.", url: "https://www.cleancharge.se/publik", images: openGraphImages() },
};

export default function Page() {
  return <OfferingPage {...{
  "path": "/publik",
  "title": "Publik laddstation för företag och parkeringar",
  "heading": "Publik laddning för företag och parkeringar",
  "intro": "Laddutrustning och betalhantering för parkeringar, handelsplatser och besöksmål. Vi utgår från användning, platsens förutsättningar och den valda laddarens verifierade funktioner.",
  "cards": [
    {
      "title": "AC eller DC",
      "text": "Parkeringstid och fordonens laddförmåga styr valet. Se vår modellöversikt och beskriv anläggningen i en offertförfrågan.",
      "href": "/produkter"
    },
    {
      "title": "Betalhantering via Monta",
      "text": "Vi går igenom åtkomst, tariffer och betalningsalternativ. Tillgängliga funktioner och eventuella terminaler behöver bekräftas för vald modell.",
      "href": "/monta"
    },
    {
      "title": "Installation och regler",
      "text": "Installatören ansvarar för elarbetet enligt ert separata avtal. Krav på publik laddning och eventuella stöd behöver bedömas för platsen."
    }
  ],
  "links": [
    {
      "label": "DC-laddstation",
      "href": "/dc-laddstation"
    },
    {
      "label": "Företag",
      "href": "/foretag"
    }
  ]
}} />;
}
