import type { Metadata } from 'next';
import OfferingPage from '@/components/OfferingPage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "Laddbox i Örebro – utrustning för organisationer",
  "description": "Clean Charge har sitt huvudkontor på Mogatan 11A, 702 13 Örebro och hjälper organisationer med laddutrustning i hela Sverige. För företag och föreningar i Örebro gäller samma modell: utrustning och betalhantering från oss, separat avtal med installatören.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/laddbox-orebro"
  },
  openGraph: { ...openGraphBase, title: "Laddbox i Örebro – utrustning för organisationer", description: "Clean Charge har sitt huvudkontor på Mogatan 11A, 702 13 Örebro och hjälper organisationer med laddutrustning i hela Sverige. För företag och föreningar i Örebro gäller samma modell: utrustning och betalhantering från oss, separat avtal med installatören.", url: "https://www.cleancharge.se/laddbox-orebro", images: openGraphImages(undefined, "/laddbox-orebro/opengraph-image") },
};

export default function Page() {
  return <OfferingPage {...{
  "path": "/laddbox-orebro",
  "title": "Laddbox Örebro",
  "heading": "Laddbox i Örebro – utrustning för organisationer",
  "intro": "Clean Charge har sitt huvudkontor på Mogatan 11A, 702 13 Örebro och hjälper organisationer med laddutrustning i hela Sverige. För företag och föreningar i Örebro gäller samma modell: utrustning och betalhantering från oss, separat avtal med installatören.",
  "cards": [
    {
      "title": "Företag och föreningar i Örebro",
      "text": "Beskriv antal platser, användare och planerad utbyggnad. Vi hjälper till med produktval och bidragsunderlag; er installatör bedömer elkapacitet och installationsbehov."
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
    },
    {
      "label": "Malmö",
      "href": "/fastighetsbolag/malmo"
    }
  ]
}} />;
}
