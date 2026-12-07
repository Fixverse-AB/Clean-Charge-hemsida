import type { Metadata } from 'next';
import GuidePage from '@/components/GuidePage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "Ladda bilen-bidraget 2026 – företag, BRF och ansökan",
  "description": "Vem kan söka, när ska ansökan lämnas och vilka underlag behövs? Guide för företag, BRF:er, samfälligheter och fastighetsbolag. Naturvårdsverket beslutar om stöd.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/ladda-bilen-bidrag"
  },
  openGraph: { ...openGraphBase, type: 'article', title: "Ladda bilen-bidraget 2026 – företag, BRF och ansökan", description: "Vem kan söka, när ska ansökan lämnas och vilka underlag behövs? Guide för företag, BRF:er, samfälligheter och fastighetsbolag. Naturvårdsverket beslutar om stöd.", url: "https://www.cleancharge.se/ladda-bilen-bidrag", images: openGraphImages(undefined, "/ladda-bilen-bidrag/opengraph-image"), publishedTime: '2026-07-03', modifiedTime: '2026-12-07', authors: ['Clean Charge AB'] },
};

export default function Page() {
  return <GuidePage {...{
  "title": "Ladda bilen-bidraget 2026 – företag, BRF och ansökan",
  "intro": "Vem kan söka, när ska ansökan lämnas och vilka underlag behövs? Guide för företag, BRF:er, samfälligheter och fastighetsbolag. Naturvårdsverket beslutar om stöd.",
  "sections": [
  {
    "title": "Kan vårt företag få bidrag för laddboxar?",
    "paragraphs": [
      "Ja. Företag som installerar nya laddpunkter kan söka Ladda bilen-bidraget, till exempel för laddning på personalparkeringen. Vilka villkor som gäller beror bland annat på vem som ska ladda. I checklistan längre ner ser ni vilka uppgifter och handlingar ni behöver för ansökan.",
      "Aktiebolag, handelsbolag, kommanditbolag, enskilda firmor, stora fastighetsbolag och ekonomiska föreningar med affärsverksamhet kan söka. Företagets eller koncernens storlek kan påverka villkoren.",
      "Laddning för anställda, verksamhets- och tjänstebilar, hyresgäster samt gäster eller besökare kan omfattas. Beskriv användarna och skilj icke-publik laddning från publik laddning; samma regler gäller inte för alla upplägg.",
      "Ladda bilen gäller nya laddpunkter för personbilar och lätta lastbilar, inte utbyte av befintliga laddpunkter. Stödet är öppet året runt."
    ]
  },
  {
    "title": "Hur mycket bidrag kan ni få?",
    "paragraphs": [
      "Taket är 15 000 kronor per ny laddpunkt. Hur stor andel av de stödberättigande kostnaderna som täcks beror på vem som ska ladda och, för företag, på företagets eller koncernens storlek.",
      "Laddning för anställda, tjänstebilar och hyresgäster: små företag kan få 50 procent, medelstora 40 procent och stora 20 procent, högst 15 000 kronor per laddpunkt. Storleken räknas på hela koncernen, inklusive partner- och anknutna företag.",
      "Gästparkering, till exempel för kunder eller hotellgäster: 50 procent av kostnaderna, högst 15 000 kronor per laddpunkt. Stödet räknas som stöd av mindre betydelse. Söker företaget samtidigt stöd för laddning åt anställda, tjänstebilar eller hyresgäster beror andelen för gästparkeringen i stället på företagets storlek.",
      "Boende och medlemmar i BRF eller samfällighet: 50 procent av kostnaderna, högst 15 000 kronor per laddpunkt.",
      "Exempel: en förening med 20 nya laddpunkter och 400 000 kronor i stödberättigande kostnader kan som mest få 200 000 kronor (50 procent). Kostar samma projekt 800 000 kronor blir taket avgörande: 20 × 15 000 = 300 000 kronor. Siffrorna följer Naturvårdsverkets vägledning i december 2026, och myndigheten beslutar i varje enskilt fall."
    ]
  },
  {
    "title": "När ska företaget ansöka?",
    "paragraphs": [
      "Huvudregeln för ekonomisk verksamhet är att ansökan ska vara inskickad före materialbeställning, bindande leverantörsavtal eller fysisk installation. Offerter får tas in före ansökan och är inte automatiskt obligatoriska bilagor.",
      "Beslut behöver inte inväntas innan projektet startar, men en inskickad ansökan garanterar inte stöd. Naturvårdsverket prövar ansökan.",
      "För laddpunkter på gästparkering finns ett särskilt undantag: ansökan kan även lämnas efter start, senast sex månader efter slutförd installation. Utgå inte från att undantaget gäller all besöksladdning eller blandade projekt; kontrollera användningskategorierna med myndigheten."
    ]
  },
  {
    "title": "Checklista för företagets ansökan",
    "paragraphs": [
      "Projektinfo att ha redo: plats, antal nya laddpunkter, vilka som ska ladda och företagets eller koncernens storlek. Dela kostnadsuppskattningen i laddboxar respektive övrigt material, markarbete och installation. Kontrollera att elinstallationsföretaget är registrerat hos Elsäkerhetsverket.",
      "Handlingar till myndigheten: ordna digital fullmakt via Mina Ombud, även för firmatecknare. Om organisationen inte kan använda den digitala lösningen behövs fullmaktsblankett och underlag för firmateckningsreglerna.",
      "Förbered senaste årsredovisningen samt balans- och resultaträkning som är högst tre månader gamla. Tillhör ni en koncern behövs koncernredovisning eller SME-blankett. Enskilda firmor och andra som saknar årsredovisning bör följa myndighetens vägledning eller fråga hur ekonomiskt underlag ska lämnas.",
      "Bifoga fastighetsägarens godkännande som intyg om ni inte äger fastigheten. För gästparkering behövs uppgifter om tidigare stöd av mindre betydelse. Kontrollera vid behov momsunderlag och om Boverkets krav på obligatoriska laddpunkter påverkar vilka kostnader som kan omfattas.",
      "Handlingarna lämnas i Naturvårdsverkets e-tjänst. Skicka inte ekonomiska rapporter eller fullmakter via Clean Charges kontaktformulär."
    ]
  },
  {
    "title": "BRF och samfälligheter – välj rätt vägledning",
    "paragraphs": [
      "För boende och medlemmar i BRF eller samfällighet finns särskild vägledning. Organisationens form och laddningens användare behöver bedömas tillsammans; företagets ansökningsordning ska inte användas som en generell regel för alla föreningar.",
      "Om laddningen också ska användas av externa parter behöver villkoren kontrolleras för respektive del. Beskriv upplägget innan ni beställer."
    ]
  },
  {
    "title": "Så hjälper Clean Charge till",
    "paragraphs": [
      "Vi går igenom projektets förutsättningar och hjälper med produkt- och kostnadsunderlag, ansökan, kompletteringar och uppföljning enligt överenskommelse. Naturvårdsverket beslutar och stöd kan inte garanteras.",
      "Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar. Spara beslut, fakturor och projektdokumentation och följ villkoren i beslutet när ni begär utbetalning."
    ]
  }
],
  "faq": [
    {
      "question": "Hur mycket bidrag kan man få per laddbox?",
      "answer": "Högst 15 000 kronor per ny laddpunkt. För BRF- och samfällighetsmedlemmar och för gästparkering täcks upp till 50 procent av kostnaderna. För laddning åt anställda, tjänstebilar och hyresgäster beror andelen på företagets storlek: 50, 40 eller 20 procent. Det gäller även gästparkeringen om den söks samtidigt med sådan laddning."
    },
    {
      "question": "Garanterar ni att vi får bidrag?",
      "answer": "Nej. Clean Charge hjälper med bedömning, underlag, ansökan och uppföljning. Naturvårdsverket prövar ansökan och beslutar om stöd."
    },
    {
      "question": "Kan vi beställa laddarna före ansökan?",
      "answer": "För ekonomisk verksamhet ska ansökan som huvudregel lämnas före materialbeställning, bindande leverantörsavtal eller installation. Offert får tas in först. För gästparkering finns ett särskilt undantag med ansökan senast sex månader efter slutförd installation; kontrollera ert upplägg mot myndighetens vägledning."
    }
  ],
  "sources": [
    { "label": "Naturvårdsverket – villkor för föreningar och boendeorganisationer", "href": "https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/ladda-bilen-for-foreningar-och-boendeorganisationer/" },
    { "label": "Naturvårdsverket – villkor för företag och fastighetsbolag", "href": "https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/ladda-bilen-for-fastighetsbolag-och-foretag/" },
    { "label": "Naturvårdsverket – förbered ansökan och bilagorna", "href": "https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/ladda-bilen-for-fastighetsbolag-och-foretag/forbered-och-skicka-in-ansokan-for-fastighetsbolag-och-foretag/" },
    {
      "label": "Naturvårdsverket – Ladda bilen",
      "href": "https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/"
    },
    {
      "label": "Naturvårdsverket – frågor och svar om ansökningsordning",
      "href": "https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/fragor-och-svar-om-ladda-bilen/"
    }
  ],
  "links": [
    { "label": "Laddlösning för er BRF", "href": "/brf" },
    {
      "label": "BRF och fastighetsbolag",
      "href": "/fastighetsbolag"
    },
    {
      "label": "Samfälligheter",
      "href": "/samfallighet"
    },
    {
      "label": "Laddning för företag och arbetsplatser",
      "href": "/foretag"
    }
  ],
  "datePublished": "2026-07-03",
  "dateModified": "2026-12-07",
  "path": "/ladda-bilen-bidrag"
}} />;
}
