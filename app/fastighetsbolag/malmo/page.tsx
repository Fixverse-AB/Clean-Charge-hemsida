import type { Metadata } from 'next';
import OfferingPage from '@/components/OfferingPage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "Laddbox för BRF i Malmö, Lund och Skåne",
  "description": "Laddutrustning och betalhantering för BRF:er och fastighetsbolag i Malmö, Lund och Öresundsregionen. Befintlig förberedelse för laddning behöver granskas innan ni väljer utrustning.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/fastighetsbolag/malmo"
  },
  openGraph: { ...openGraphBase, title: "Laddbox för BRF i Malmö och Lund", description: "Laddutrustning och betalhantering för BRF:er och fastighetsbolag i Malmö, Lund och Öresundsregionen. Befintlig förberedelse för laddning behöver granskas innan ni väljer utrustning.", url: "https://www.cleancharge.se/fastighetsbolag/malmo", images: openGraphImages(undefined, "/fastighetsbolag/malmo/opengraph-image") },
};

export default function Page() {
  return <OfferingPage {...{
  "path": "/fastighetsbolag/malmo",
  "title": "Laddbox Malmö",
  "heading": "Laddbox för BRF i Malmö och Lund",
  "intro": "Laddutrustning och betalhantering för BRF:er och fastighetsbolag i Malmö, Lund och Öresundsregionen. Befintlig förberedelse för laddning behöver granskas innan ni väljer utrustning.",
  "cards": [
    {
      "title": "Nyproduktion och eftermontage",
      "text": "Samla bygghandlingar och uppgifter om tomrör och reserverad effekt om de finns. Installatören behöver kontrollera att förberedelsen räcker för den planerade utbyggnaden."
    },
    {
      "title": "Betalhantering via Monta",
      "text": "Planera identifiering, användargrupper och individuell debitering. Modellens version och önskade funktioner kontrolleras innan upplägget bekräftas.",
      "href": "/monta"
    },
    {
      "title": "Installation med eget avtal",
      "text": "Installationen görs av en behörig elektriker, antingen er egen eller en som vi förmedlar kontakt med. Elektrikern lämnar egen offert på elarbetet och ansvarar för det. Clean Charge levererar laddutrustningen och sätter upp betalhanteringen via Monta. Vi har vårt huvudkontor i Örebro."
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
    },
    {
      "label": "Laddbox för BRF",
      "href": "/laddbox-brf"
    },
    {
      "label": "Samfälligheter",
      "href": "/samfallighet"
    },
    {
      "label": "Bidragshjälp",
      "href": "/ladda-bilen-bidrag"
    },
    {
      "label": "Information för privatpersoner",
      "href": "/privat"
    },
    {
      "label": "Stockholm",
      "href": "/fastighetsbolag/stockholm"
    },
    {
      "label": "Göteborg",
      "href": "/fastighetsbolag/goteborg"
    }
  ]
}} />;
}
