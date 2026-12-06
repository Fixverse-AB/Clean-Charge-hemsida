import type { Metadata } from 'next';
import Link from 'next/link';
import GuidePage from '@/components/GuidePage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

const models = [
  {
    name: 'Zaptec Go (original)',
    href: '/produkter/zaptec-go',
    included: 'Laddbox i färgen Asphalt Black med Typ 2-uttag. Montage och tillbehör specificeras separat.',
    meter: 'Inbyggd energimätare.',
    payment: 'Om ni kräver MID-mätning, ange det i offertförfrågan och bekräfta mätlösningen.',
  },
  {
    name: 'Zaptec Pro MID',
    href: '/produkter/zaptec-pro-mid',
    included: 'Paket med laddare och Pro-bakplatta.',
    meter: 'MID-mätare i klass B och display som visar total energi i kWh.',
    payment: 'Kontrollera hur varje laddning kopplas till rätt användare på delad parkering.',
  },
  {
    name: 'Easee Charge Pro',
    href: '/produkter/easee-charge-pro',
    included: 'Svart laddare. Tillbehör och leveransomfattning bekräftas i offerten.',
    meter: 'Inbyggd MID-mätare i klass B. Laddaren har även RFID/NFC-läsare för identifiering.',
    payment: 'Kontrollera att brickorna och betalplattformen kan koppla varje laddning till rätt konto.',
  },
];

export const metadata: Metadata = {
  "title": "Bästa laddboxen 2026 – välj efter anläggningens behov",
  "description": "Den bästa laddboxen beror på fordon, antal användare, elförutsättningar och betalhantering. Jämför funktioner som faktiskt behövs i er organisation före ett produktval.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/basta-laddboxen"
  },
  openGraph: { ...openGraphBase, type: 'article', title: "Bästa laddboxen 2026 – välj efter anläggningens behov", description: "Den bästa laddboxen beror på fordon, antal användare, elförutsättningar och betalhantering. Jämför funktioner som faktiskt behövs i er organisation före ett produktval.", url: "https://www.cleancharge.se/basta-laddboxen", images: openGraphImages(undefined, "/basta-laddboxen/opengraph-image"), publishedTime: '2026-07-03', modifiedTime: '2026-11-23', authors: ['Clean Charge AB'] },
};

export default function Page() {
  return <GuidePage {...{
  "title": "Bästa laddboxen 2026 – välj efter anläggningens behov",
  "intro": "Den bästa laddboxen beror på fordon, antal användare, elförutsättningar och betalhantering. Jämför funktioner som faktiskt behövs i er organisation före ett produktval.",
  "sections": [
    {
      "title": "AC eller DC utifrån parkeringstid",
      "paragraphs": [
        "AC-laddning kan passa fordon som står parkerade längre tid, till exempel på arbetsplats eller i ett föreningsgarage. DC-laddning kan vara relevant när kortare laddstopp kräver högre effekt.",
        "Den angivna maxeffekten är inte en garanti för faktisk laddning. Fordonet, elanslutningen och konfigurationen begränsar vad anläggningen kan leverera."
      ]
    },
    {
      "title": "Jämför laddare med samma kravbild",
      "paragraphs": [
        "Katalogen beskriver Zaptec Go, paketet Zaptec Pro MID med bakplatta och Easee Charge Pro. Där finns separata produktsidor, specifikationer och länkar till produktunderlag. Modeller och paket ska jämföras utifrån samma kravbild.",
        "Jämför bland annat laddtyp, önskat användningsområde, mätning och betalhantering. För paket behöver även innehåll och separata tillbehör stämmas av. Ett modellnamn är inte ett generellt kompatibilitetslöfte."
      ]
    },
    {
      "title": "Kontrollera hela betalflödet",
      "paragraphs": [
        "Krav på identifiering, individuell debitering och administration bör finnas med från början. Clean Charge använder Monta som betalplattform idag.",
        "Att ett fabrikat är känt innebär inte att varje modell eller funktion stöds. Vi kontrollerar kompatibilitet och version för ert behov innan ett upplägg bekräftas."
      ]
    },
    {
      "title": "Installatören bedömer anläggningen",
      "paragraphs": [
        "Låt installatören bedöma elkapacitet, kabelvägar, lastbalansering och elsäkerhet. Ni avtalar installationen direkt med egen eller förmedlad installatör.",
        "Clean Charge hjälper till med produktval, direktleverans från leverantör, betalhantering och bidragshjälp. Tillgänglighet och leveranstid bekräftas i dialog."
      ]
    }
  ],
  "faq": [
    {
      "question": "Vilken laddbox är bäst för vår BRF eller vårt företag?",
      "answer": "Det avgörs av elförutsättningar, antal användare, parkeringstid och kraven på debitering. Vi hjälper med produktval och verifiering av funktioner tillsammans med era förutsättningar."
    },
    {
      "question": "Är Easee Charge Lite en 22 kW-laddare?",
      "answer": "Nej. Tillverkarens produktblad anger upp till 11 kW vid trefas TN och 7,4 kW vid enfas. Jämför alltid exakt modell och version."
    }
  ],
  "sources": [
    { "label": "Zaptec – produktblad för Zaptec Go (original)", "href": "https://help.zaptec.com/objects/sa-migration-assets/aaffa4be-5f88-4e9a-9a9e-c16298de05c7/6ca5df38770187c2cf11854d4a8e9b9fcf17e0ede3959d14592db330005d02cd.pdf" },
    { "label": "Zaptec – produktblad för Zaptec Pro MID", "href": "https://help.zaptec.com/objects/sa-migration-assets/aaffa4be-5f88-4e9a-9a9e-c16298de05c7/8a4a72ced8e73071ff49c4ef2db962225b1c5d68dfca7266ce39afe98c95c726.pdf" },
    { "label": "Easee – Charge Pro", "href": "https://easee.com/sv/produkter/elbilsladdare/charge-pro/" },
    {
      "label": "Monta – Zaptec Go",
      "href": "https://monta.com/en/supported-charging-stations/zaptec-go/"
    },
    {
      "label": "Monta – Zaptec Pro",
      "href": "https://monta.com/en/supported-charging-stations/zaptec-pro/"
    },
    {
      "label": "Easee – Charge Lite produktblad",
      "href": "https://download.easee.com/m/edc82efb940da79/original/EN_Charge_Lite_Productsheet.pdf"
    },
    {
      "label": "Autel – DH-serien",
      "href": "https://autelenergy.com/eu/product/dh-series"
    }
  ],
  "links": [
    {
      "label": "Modellöversikt",
      "href": "/produkter"
    },
    {
      "label": "Information för privatpersoner",
      "href": "/privat"
    },
    {
      "label": "Företag",
      "href": "/foretag"
    },
    {
      "label": "Kostnadsguide",
      "href": "/vad-kostar-laddbox"
    }
  ],
  "path": "/basta-laddboxen",
  "dateModified": "2026-11-23"
}} afterIntro={(
    <section aria-labelledby="modelljamforelse" className="mt-10">
      <h2 id="modelljamforelse" className="scroll-mt-32 text-2xl sm:text-3xl font-bold tracking-tight mb-4">
        Jämför tre laddboxar
      </h2>
      <p className="max-w-3xl text-slate-600 leading-relaxed mb-5">
        Kilowattimmar (kWh) anger hur mycket energi som har levererats. EU:s mätinstrumentdirektiv
        (MID) ställer krav på själva mätaren. För individuell betalning behöver ni också identifiera vem som laddar och koppla
        laddningen till rätt konto. Inför offert bekräftar vi exakt stöd för identifiering och
        individuell betalning i Monta.
      </p>
      <p className="mb-2 text-sm text-slate-600 lg:hidden">
        På smala skärmar kan ni rulla tabellen i sidled för att läsa alla kolumner.
      </p>
      <div role="region" aria-labelledby="modelljamforelse" tabIndex={0}
        className="overflow-x-auto rounded-2xl border border-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
        <table className="w-full min-w-[42rem] border-collapse text-left text-sm leading-relaxed">
          <caption className="px-4 py-3 text-left font-semibold text-slate-800">
            Vad som ingår, hur elen mäts och vad ni behöver stämma av
          </caption>
          <thead className="bg-slate-50 text-slate-900">
            <tr>
              <th scope="col" className="px-4 py-3">Modell</th>
              <th scope="col" className="px-4 py-3">Det här ingår</th>
              <th scope="col" className="px-4 py-3">Energimätning och identifiering</th>
              <th scope="col" className="px-4 py-3">Stäm av inför individuell betalning</th>
            </tr>
          </thead>
          <tbody className="text-slate-600">
            {models.map(({ name, href, included, meter, payment }) => (
              <tr key={href} className="border-t border-slate-200 align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  <Link href={href} className="inline-flex min-h-11 items-center text-brand-green-interactive underline underline-offset-4">
                    {name}
                  </Link>
                </th>
                <td className="px-4 py-4">{included}</td>
                <td className="px-4 py-4">{meter}</td>
                <td className="px-4 py-4">{payment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )} />;
}
