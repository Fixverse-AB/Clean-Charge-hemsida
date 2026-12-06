import type { Metadata } from 'next';
import OfferingPage from '@/components/OfferingPage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "Laddinfrastruktur i hela Sverige",
  "description": "Från Örebro hjälper Clean Charge företag, BRF:er, samfälligheter och fastighetsbolag i hela landet med laddutrustning, betalhantering via Monta och bidragshjälp.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/hela-sverige"
  },
  openGraph: { ...openGraphBase, title: "Laddinfrastruktur i hela Sverige", description: "Från Örebro hjälper Clean Charge företag, BRF:er, samfälligheter och fastighetsbolag i hela landet med laddutrustning, betalhantering via Monta och bidragshjälp.", url: "https://www.cleancharge.se/hela-sverige", images: openGraphImages() },
};

export default function Page() {
  return <OfferingPage {...{
  "path": "/hela-sverige",
  "title": "Laddinfrastruktur i hela Sverige",
  "heading": "Laddinfrastruktur i hela Sverige",
  "intro": "Från Örebro hjälper Clean Charge företag, BRF:er, samfälligheter och fastighetsbolag i hela landet med laddutrustning, betalhantering via Monta och bidragshjälp. Samma ansvarsfördelning gäller på alla orter.",
  "cards": [
    {
      "title": "Direkt från leverantör",
      "text": "Utrustningen direktlevereras från leverantör utan eget lager hos oss. Sortiment, lagerstatus och leveranstid kontrolleras i samband med förfrågan."
    },
    {
      "title": "Er lokala installatör",
      "text": "Använd er egen installatör eller be oss förmedla en kontakt. Ni tecknar installationsavtalet direkt med installatören."
    },
    {
      "title": "En kontakt för betalhantering",
      "text": "Vi går igenom Monta för den valda laddutrustningen. Kompatibilitet, funktioner och villkor kontrolleras för det konkreta upplägget.",
      "href": "/monta"
    }
  ],
  "links": [
    {
      "label": "Företag",
      "href": "/foretag"
    },
    {
      "label": "BRF och fastighetsbolag",
      "href": "/fastighetsbolag"
    }
  ]
}} />;
}
