import type { Metadata } from 'next';
import OfferingPage from '@/components/OfferingPage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "Laddbox och laddstation för BRF i Stockholm",
  "description": "För föreningsgarage i Stockholm behöver befintlig elkapacitet, kabelvägar och användarhantering bedömas tillsammans. Clean Charge hjälper med utrustning från flera fabrikat, betalhantering via Monta och bidragsunderlag.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/fastighetsbolag/stockholm"
  },
  openGraph: { ...openGraphBase, title: "Laddstation för BRF i Stockholm", description: "För föreningsgarage i Stockholm behöver befintlig elkapacitet, kabelvägar och användarhantering bedömas tillsammans. Clean Charge hjälper med utrustning från flera fabrikat, betalhantering via Monta och bidragsunderlag.", url: "https://www.cleancharge.se/fastighetsbolag/stockholm", images: openGraphImages(undefined, "/fastighetsbolag/stockholm/opengraph-image") },
};

export default function Page() {
  return <OfferingPage {...{
  "path": "/fastighetsbolag/stockholm",
  "title": "Laddbox Stockholm",
  "heading": "Laddbox för BRF i Stockholm – garage och delad kapacitet",
  "intro": "För föreningsgarage i Stockholm behöver befintlig elkapacitet, kabelvägar och användarhantering bedömas tillsammans. Clean Charge hjälper med utrustning från flera fabrikat, betalhantering via Monta och bidragsunderlag.",
  "primaryLink": { "label": "Få offertunderlag för er BRF", "href": "/kontakt?arende=projekt#kontaktformular" },
  "cards": [
    {
      "title": "Källargarage och befintlig el",
      "text": "Be er installatör gå igenom tillgänglig effekt, kabelvägar och förutsättningar för lastbalansering. Planera gärna en första etapp och hur fler platser kan tillkomma."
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
      "label": "Se sortimentet",
      "href": "/produkter"
    },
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
      "label": "Göteborg",
      "href": "/fastighetsbolag/goteborg"
    },
    {
      "label": "Malmö",
      "href": "/fastighetsbolag/malmo"
    }
  ]
}} />;
}
