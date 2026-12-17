import type { Metadata } from 'next';
import GuidePage from '@/components/GuidePage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

export const metadata: Metadata = {
  "title": "Ladda bilen-bidrag 2026 – bidrag för laddbox",
  "description": "Bidrag för laddbox och laddstolpar 2026: upp till 15 000 kr per laddpunkt. Så mycket kan företag, BRF och samfälligheter få, och när ansökan ska in.",
  "alternates": {
    "canonical": "https://www.cleancharge.se/ladda-bilen-bidrag"
  },
  openGraph: { ...openGraphBase, type: 'article', title: "Ladda bilen-bidraget 2026 – företag, BRF och ansökan", description: "Vem kan söka, när ska ansökan lämnas och vilka underlag behövs? Guide för företag, BRF:er, samfälligheter och fastighetsbolag. Naturvårdsverket beslutar om stöd.", url: "https://www.cleancharge.se/ladda-bilen-bidrag", images: openGraphImages(undefined, "/ladda-bilen-bidrag/opengraph-image"), publishedTime: '2026-07-03', modifiedTime: '2026-12-17', authors: ['Clean Charge AB'] },
};

export default function Page() {
  return <GuidePage {...{
  "title": "Ladda bilen-bidraget 2026 – bidrag för laddbox och laddstolpar",
  "intro": "Företag, BRF:er, samfälligheter och fastighetsbolag kan få upp till 15 000 kronor per ny laddpunkt. Här ser ni vem som kan söka, hur mycket bidrag det blir för laddbox och laddstolpar, när ansökan ska lämnas och vilka underlag som behövs. Naturvårdsverket beslutar om stöd.",
  "sections": [
  {
    "title": "Kan vårt företag få bidrag för laddbox och laddstolpar?",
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
    "title": "Räkneexempel: bidrag för laddstolpar till företag",
    "paragraphs": [
      "Ett företag installerar 10 nya laddpunkter på personalparkeringen. Laddboxar, stolpar, material och installation kostar tillsammans 250 000 kronor. Taket blir 10 × 15 000 = 150 000 kronor, så andelen avgör beloppet.",
      "Är företaget litet täcker bidraget 50 procent, alltså 125 000 kronor. Ett medelstort företag får 40 procent, 100 000 kronor, och ett stort företag 20 procent, 50 000 kronor. Storleken räknas på hela koncernen.",
      "Gäller samma 10 laddpunkter en gästparkering för kunder täcks 50 procent oavsett storlek, så länge företaget inte samtidigt söker för anställda eller tjänstebilar. Exemplet är förenklat och Naturvårdsverket beslutar i varje enskilt fall."
    ]
  },
  {
    "title": "Vad ändrades 1 februari 2026?",
    "paragraphs": [
      "En ny förordning gäller för ansökningar som kommer in från 1 februari 2026. Ansökningar som kom in tidigare prövas enligt de gamla reglerna. Söker ni på uppgifter om bidraget från 2020 eller 2023 kan villkoren alltså ha ändrats.",
      "Taket på 300 000 euro per koncern under en treårsperiod har tagits bort. Det gör att större fastighetsbolag och företag kan söka stöd för fler laddpunkter och högre belopp än tidigare. Andelen som täcks beror i stället på företagets eller koncernens storlek.",
      "Två nya användningar kan få stöd: laddpunkter på gästparkeringar, till exempel för besökare på handelsplatser eller hotell, och laddning av verksamhetsfordon på företagets egen mark, till exempel för budfirmor, omsorgsföretag och taxi.",
      "För BRF och samfälligheter gäller samma regler och ansökningsprocess som tidigare när laddpunkterna är till för boende och medlemmar. Installerar föreningen laddpunkter åt kommersiella hyresgäster räknas den i den delen som ett företag och omfattas av de nya reglerna."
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
      "question": "Gäller reglerna från 2023 fortfarande?",
      "answer": "Nej, inte för nya ansökningar. Ansökningar som kommer in från 1 februari 2026 prövas enligt den nya förordningen. Den tar bort det tidigare taket per koncern, ger stöd efter företagets storlek och öppnar för gästparkering och verksamhetsfordon. För boende och medlemmar i BRF och samfälligheter gäller samma regler som tidigare."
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
    { "label": "Naturvårdsverket – förändringar i Ladda bilen-bidraget", "href": "https://naturvardsverket.se/bidrag/ladda-bilen/forandringar-i-ladda-bilen-bidraget/" },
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
    { "label": "Laddlösning för er BRF", "href": "/laddbox-brf" },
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
  "dateModified": "2026-12-17",
  "path": "/ladda-bilen-bidrag"
}} />;
}
