import type { Metadata } from 'next';
import Link from 'next/link';
import GuidePage from '@/components/GuidePage';
import { formatSek, productPrice } from '@/lib/prices';

const p = (id: string) => formatSek(productPrice(id) ?? 0);
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "Vad kostar en laddbox? Kalkylunderlag 2026",
  "description": "Kostnaden för laddning består av utrustning, installation och löpande tjänster. Här beskriver vi vad organisationen behöver ta med i kalkylen och hur ni får ett relevant offertunderlag.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/vad-kostar-laddbox"
  },
  openGraph: { ...openGraphBase, type: 'article', title: "Vad kostar en laddbox? Underlag för er kalkyl 2026", description: "Kostnaden för laddning består av utrustning, installation och löpande tjänster. Här beskriver vi vad organisationen behöver ta med i kalkylen och hur ni får ett relevant offertunderlag.", url: "https://www.cleancharge.se/vad-kostar-laddbox", images: openGraphImages(undefined, "/vad-kostar-laddbox/opengraph-image"), publishedTime: '2026-07-03', modifiedTime: '2026-11-04', authors: ['Clean Charge AB'] },
};

export default function Page() {
  return <GuidePage {...{
  "title": "Vad kostar en laddbox? Underlag för er kalkyl 2026",
  "intro": "Kostnaden för laddning består av utrustning, installation och löpande tjänster. Här beskriver vi vad organisationen behöver ta med i kalkylen och hur ni får ett relevant offertunderlag.",
  "sections": [
    {
      "title": "Håll isär utrustning och installation",
      "paragraphs": [
        `Antal laddpunkter, laddarmodell och tillbehör påverkar utrustningskostnaden. Laddboxarna i sortimentet har pris per styck exkl. moms på produktsidan: Zaptec Go ${p('zaptec-go')}, Easee Charge Core ${p('easee-charge-core')}, Zaptec Pro MID med bakplatta ${p('zaptec-pro-mid')}, Easee Charge Pro ${p('easee-charge-pro')} och Charge Amps Aura RCD ${p('charge-amps-aura-rcd')}. Frakt tillkommer. Stolpar, fundament, kablar och övriga tillbehör prissätts i offert.`,
        "Installation ingår inte i ett allmänt produktpris. Ni använder egen installatör eller ber oss förmedla en kontakt och tecknar installationsavtalet direkt med dem."
      ]
    },
    {
      "title": "Platsen påverkar installationskostnaden",
      "paragraphs": [
        "Be installatören bedöma elcentral, tillgänglig effekt, kabelvägar, avstånd, markarbete och eventuella nätåtgärder. Dessa förutsättningar kan skilja sig mellan två fastigheter med samma antal platser.",
        "För DC-laddning behöver bland annat effektbehov och nätanslutning utredas. Inhämta ett separat underlag för installationen innan ni jämför totalkostnader."
      ]
    },
    {
      "title": "Räkna med betalhantering och förvaltning",
      "paragraphs": [
        "Betalhantering via Monta är skild från inköpet av utrustning. Den kostar 69 kr per laddpunkt och månad, allt inkluderat, plus 8 procent av laddintäkten exkl. moms (5 procent från 50 laddpunkter), utan bindningstid. Funktionerna behöver stämmas av för exakt laddarmodell.",
        "Räkna även på anläggningens elförbrukning och era egna kostnader för drift och förvaltning. Vi lovar ingen viss besparing eller intäkt."
      ]
    },
    {
      "title": "Bedöm bidrag innan bindande köp",
      "paragraphs": [
        "För företag och föreningar kan Ladda bilen vara aktuellt. Rätt villkor beror på organisation och användning. Vi hjälper med bedömning, underlag, ansökan och uppföljning; myndigheten beslutar.",
        "Privatpersoners grön teknik är ett annat stöd. Enligt Skatteverket ger material köpt från ett annat företag än installatören inte skattereduktion för materialet; endast installationsarbetet kan då ligga till grund. Clean Charge marknadsför inget avdrag på ren materialförsäljning."
      ]
    },
    {
      "title": "Skicka ett tydligt behovsunderlag",
      "paragraphs": [
        "Ange organisation, ort, antal platser, vilka som ska ladda, parkeringstid och planerad utbyggnad. Bifoga inte känsliga personuppgifter i formuläret.",
        "Vi bekräftar aktuellt sortiment, tillgänglighet och leveranstid i dialog. Utrustningen levereras direkt från leverantören utan eget lager hos Clean Charge."
      ]
    }
  ],
  "faq": [
    {
      "question": "Visar ni priser på laddboxarna?",
      "answer": `Ja. Laddboxarna har pris per styck exkl. moms på respektive produktsida, från ${p('zaptec-go')} för Zaptec Go. Frakt och installation tillkommer. Stolpar, fundament, kablar och tillbehör prissätts i offert.`
    },
    {
      "question": "Ingår installation i utrustningen?",
      "answer": "Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar. Elektrikern lämnar en egen offert på installationen."
    }
  ],
  "sources": [
    {
      "label": "Naturvårdsverket – ansökningsordning för Ladda bilen",
      "href": "https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/fragor-och-svar-om-ladda-bilen/"
    },
    {
      "label": "Skatteverket – godkända arbeten, grön teknik",
      "href": "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/godkandaarbetengronteknik.html"
    }
  ],
  "links": [
    {
      "label": "Bidragshjälp",
      "href": "/ladda-bilen-bidrag"
    },
    {
      "label": "Privatpersoner",
      "href": "/privat"
    },
    {
      "label": "Få offert på laddning till arbetsplatsen",
      "href": "/foretag"
    },
    {
      "label": "Produktsortiment",
      "href": "/produkter"
    }
  ],
  "path": "/vad-kostar-laddbox"
}}>
    <section className="pb-14 sm:pb-20 bg-white" aria-labelledby="brf-kalkyl-heading">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="brf-kalkyl-heading" className="font-bold mb-5">Styrelsens kalkylchecklista</h2>
        <p className="text-slate-600 leading-relaxed mb-5">Utgå från behovsunderlaget ovan när styrelsen jämför offerter.</p>
        <ul className="list-disc pl-5 space-y-3 text-slate-600 leading-relaxed max-w-3xl">
          <li><strong className="font-semibold text-slate-900">Utrustning:</strong> laddboxar och tillbehör för den omfattning ni planerar.</li>
          <li><strong className="font-semibold text-slate-900">Separat installation:</strong> be er installatör om ett underlag för elarbete och anpassningar.</li>
          <li><strong className="font-semibold text-slate-900">Löpande kostnader:</strong> el, betalhantering, drift och administration.</li>
          <li><strong className="font-semibold text-slate-900">Eventuellt bidrag:</strong> be om en bedömning för föreningens upplägg. Myndigheten beslutar.</li>
        </ul>
        <Link href="/laddbox-brf" className="btn btn-primary mt-6">Få offertunderlag för er BRF</Link>
      </div>
    </section>
  </GuidePage>;
}
