import type { Metadata } from 'next';
import OfferingPage from '@/components/OfferingPage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

const searchTitle = 'Laddbox och laddlösning för BRF i Göteborg | Clean Charge';
const searchDescription = 'Ska er BRF i Göteborg börja med några laddplatser eller förbereda fler direkt? Jämför alternativen utifrån garaget, elkapaciteten och hur de boende betalar.';

export const metadata: Metadata = {
  title: { absolute: searchTitle },
  description: searchDescription,
  "alternates": {
    "canonical": "https://www.cleancharge.se/fastighetsbolag/goteborg"
  },
  openGraph: { ...openGraphBase, title: searchTitle, description: searchDescription, url: "https://www.cleancharge.se/fastighetsbolag/goteborg", images: openGraphImages(undefined, "/fastighetsbolag/goteborg/opengraph-image") },
};

export default function Page() {
  return <OfferingPage {...{
  "path": "/fastighetsbolag/goteborg",
  "title": "Laddbox Göteborg",
  "heading": "Laddbox för BRF och fastighetsbolag i Göteborg",
  "intro": "Laddutrustning för föreningar och fastighetsbolag i Göteborg med omnejd. Samla era behov per adress och användargrupp så hjälper Clean Charge med produktval, betalhantering via Monta och bidragshjälp.",
  "cards": [
    {
      "title": "Garage och markparkering",
      "text": "Montering, kabeldragning och miljökrav skiljer sig mellan garage och utomhusparkering. Låt installatören bedöma varje plats och ta med behoven i produktförfrågan."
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
      "label": "Malmö",
      "href": "/fastighetsbolag/malmo"
    }
  ]
}}>
    <section aria-labelledby="laddplatser-i-etapper" className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-3xl space-y-4 leading-relaxed text-slate-600">
        <h2 id="laddplatser-i-etapper" className="font-black text-slate-900">
          Ska föreningen börja med några laddplatser eller förbereda fler direkt?
        </h2>
        <p>
          Om ett fåtal boende vill ladda i dag kan ni börja med de platser som behövs först. Be installatören visa vilka kabelvägar som går att återanvända när nästa boende vill ansluta.
        </p>
        <p>
          Har ni redan kö till laddplatserna? Be om två offerter för samma antal laddare i första etappen. Låt den ena även omfatta förberedelser för fler platser. Då ser styrelsen vad förberedelsen kostar i dag och vilket arbete som återstår när ni vill bygga ut.
        </p>
        <p>
          Inför en produktförfrågan till Clean Charge räcker det att börja med tre uppgifter: hur många som vill ladda nu, hur många platser ni vill kunna ansluta senare och vem som ska betala för laddningen. Installatören bedömer elkapacitet och kabelvägar. Vi hjälper er att välja utrustning och kontrollerar stödet för individuell betalning via Monta.
        </p>
      </div>
    </section>
  </OfferingPage>;
}
