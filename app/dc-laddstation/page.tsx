import type { Metadata } from 'next';
import Image from 'next/image';
import OfferingPage from '@/components/OfferingPage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "DC-laddstation för företag",
  "description": "DC-snabbladdning kräver att effektbehov, nätanslutning, plats och betalhantering bedöms tillsammans.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/dc-laddstation"
  },
  openGraph: { ...openGraphBase, title: "DC-laddstation för företag", description: "DC-snabbladdning kräver att effektbehov, nätanslutning, plats och betalhantering bedöms tillsammans.", url: "https://www.cleancharge.se/dc-laddstation", images: openGraphImages() },
};

export default function Page() {
  return <OfferingPage {...{
  "path": "/dc-laddstation",
  "title": "DC-laddstation för företag",
  "heading": "DC-laddstation för publika och kommersiella anläggningar",
  "intro": "DC-snabbladdning kräver att effektbehov, nätanslutning, plats och betalhantering bedöms tillsammans. Clean Charge hjälper er med val av utrustning och offert; installationen avtalas separat med installatören.",
  "cards": [
    {
      "title": "Behov före modell",
      "text": "Beskriv fordon, trafikmönster, önskad effekt och tillgänglig nätkapacitet. Er installatör och nätägare behöver bekräfta anläggningens förutsättningar."
    },
    {
      "title": "Utrustning och leverans",
      "text": "Beskriv ert effektbehov och önskade utförande. Vi undersöker lämplig DC-utrustning och återkommer med produktunderlag. Modell, tillbehör och leveransvillkor bekräftas i offert.",
      "href": "/kontakt?product=DC-snabbladdning#kontaktformular"
    },
    {
      "title": "Betalning för laddning",
      "text": "Monta är vår plattform idag. Vi verifierar den exakta modellen och önskade betalningsfunktioner innan ett upplägg bekräftas.",
      "href": "/monta"
    }
  ],
  "links": [
    {
      "label": "Publik laddning",
      "href": "/publik"
    },
    {
      "label": "Företag",
      "href": "/foretag"
    }
  ]
}}>
    <section className="py-14 sm:py-20 bg-slate-50" aria-labelledby="ac-eller-dc">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="ac-eller-dc" className="scroll-mt-32 text-3xl sm:text-4xl font-bold tracking-tight mb-5">
          När räcker AC och när behövs DC-snabbladdning?
        </h2>
        <p className="max-w-3xl text-slate-600 leading-relaxed">
          Börja med hur många kilowattimmar varje fordon behöver fylla på till nästa körning och hur
          länge det står parkerat. Dela energibehovet i kWh med laddtiden i timmar för att uppskatta
          vilken genomsnittlig effekt i kW fordonet behöver, före laddförluster.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold mb-3">Servicebilar som står över natten</h3>
            <p className="text-slate-600 leading-relaxed">
              Om en servicebil behöver fylla på 24 kWh på åtta timmar motsvarar det i snitt 3 kW
              före laddförluster. Med den parkeringstiden kan AC räcka om fordonen och anläggningen
              klarar att leverera energin innan bilarna ska ut igen.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold mb-3">Korta stopp mellan arbetspass</h3>
            <p className="text-slate-600 leading-relaxed">
              Behöver samma bil fylla på 24 kWh på en halvtimme krävs i snitt 48 kW före
              laddförluster. Då kan DC vara relevant. Kontrollera vilken effekt bilen kan ta emot
              under stoppet och hur effekten fördelas om flera fordon laddar samtidigt.
            </p>
          </article>
        </div>
        <p className="mt-6 max-w-3xl text-slate-600 leading-relaxed">
          Räkna på hur många fordon som behöver ladda samtidigt och vilken effekt som finns kvar
          när övrig verksamhet använder el. Er installatör verifierar elanslutning, tillgänglig
          kapacitet och dimensionering, vid behov tillsammans med nätägaren.
        </p>
      </div>
    </section>
    <section className="py-14 sm:py-20" aria-labelledby="evlink-pro-dc-heading">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 gap-8 md:gap-14 items-start">
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-cc-green mb-3">DC-laddning · offertprodukt</p>
        <h2 id="evlink-pro-dc-heading" className="text-3xl sm:text-4xl font-bold tracking-tight mb-5">Schneider Electric EVlink Pro DC 60 kW</h2>
        <p className="text-slate-600 leading-relaxed mb-5">DC-laddstation med två CCS2-anslutningar och 5 m långa kablar. Enhetens maximala totaleffekt är 60 kW. Effektfördelningen mellan anslutningarna och faktisk laddeffekt stäms av utifrån nätkapacitet och fordon.</p>
        <a href={`/kontakt?product=${encodeURIComponent('Schneider Electric EVlink Pro DC 60 kW')}#kontaktformular`} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-cc-green px-6 py-3 font-bold text-slate-950 hover:bg-cc-green/90 transition-colors">Begär offert på EVlink Pro DC 60 kW</a>
        <a href="https://www.se.com/se/sv/product-range/103807887-evlink-pro-dc-60/" className="mt-3 flex min-h-11 items-center text-sm font-semibold text-slate-700 underline underline-offset-4 hover:text-slate-950">Modellinformation hos Schneider Electric</a>
      </div>
      <div className="space-y-6">
        <figure>
          <Image src="/images/products/schneider-evlink-pro-dc-60-kw.webp" alt="Schneider Electric EVlink Pro DC 60 kW med laddkablar och kabelhantering." width={1080} height={1080} sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 767px) 420px, (max-width: 1023px) 45vw, 420px" className="mx-auto h-auto w-full max-w-[420px] object-contain" />
          <figcaption className="mt-3 text-sm text-slate-600 leading-relaxed">Bilden visar kabelhantering som tillval.</figcaption>
        </figure>
      <div className="rounded-3xl bg-slate-50 p-6 sm:p-8">
        <h3 className="text-xl font-bold tracking-tight mb-5">Utförande och förutsättningar</h3>
        <dl className="space-y-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2 border-b border-slate-200 pb-4"><dt className="text-slate-600">Anslutningar</dt><dd className="font-semibold text-slate-900">Två CCS2</dd></div>
          <div className="flex flex-wrap justify-between gap-2 border-b border-slate-200 pb-4"><dt className="text-slate-600">Maximal totaleffekt</dt><dd className="font-semibold text-slate-900">60 kW för enheten</dd></div>
          <div className="flex flex-wrap justify-between gap-2"><dt className="text-slate-600">Kabellängd</dt><dd className="font-semibold text-slate-900">5 m</dd></div>
        </dl>
        <p className="mt-6 text-slate-600 leading-relaxed">Nätkapacitet, effektfördelning, montage, betalflöde, eventuell kortterminal och leveranstid stäms av i offert. Modellen listas av Monta; stödet för valt betalflöde och eventuell kortterminal behöver bekräftas för exakt utförande.</p>
      </div>
      </div>
    </div>
  </section></OfferingPage>;
}
