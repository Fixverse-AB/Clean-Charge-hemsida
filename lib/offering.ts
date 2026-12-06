import type { FaqEntry } from './jsonld';

export const applicationHref = '/kontakt?arende=kundansokan';

export const quoteHref = '/kontakt#kontaktformular';

export const installationShort =
  'Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar. Vi levererar utrustningen och sätter upp betalhanteringen via Monta.';

export const installationResponsibility =
  'Installationen görs av en behörig elektriker, antingen er egen eller en som vi förmedlar kontakt med. Elektrikern lämnar egen offert på elarbetet och ansvarar för det. Clean Charge levererar laddutrustningen och sätter upp betalhanteringen via Monta.';

export const manufacturerWarrantyFaq: FaqEntry = {
  question: 'Vilken garanti gäller för laddarna?',
  answer: 'Zaptec Go, Zaptec Pro MID och Easee Charge Pro har fem års tillverkargaranti på laddaren enligt respektive tillverkares villkor. För Pro MID-paketet bekräftas villkor för bakplatta och andra tillbehör separat. Kontakta Clean Charge med ordernummer, serienummer och felbeskrivning så hjälper vi er vidare.',
};

export const businessFaq: FaqEntry[] = [
  manufacturerWarrantyFaq,
  {
    question: 'Hur ansöker vi om kundkonto?',
    answer: 'Skicka en kundansökan via kontaktformuläret. Clean Charge granskar organisationen manuellt och återkommer. Vi hanterar er kundansökan och offert personligen. Fakturakredit bedöms separat.',
  },
  {
    question: 'Var hittar vi produktpriser och leveranstider?',
    answer: 'Produktpriser lämnas till godkända organisationskunder. Ansök om kundkonto för prisuppgifter och offert. Vi granskar organisationen och återkommer personligen. Sortiment, tillgänglighet och leveranstid bekräftas för varje förfrågan.',
  },
  {
    question: 'Vem ansvarar för installationen?',
    answer: installationResponsibility,
  },
  {
    question: 'Vilken betalplattform använder ni?',
    answer: 'Clean Charge är er kontakt för betalhantering av laddningen. Vi använder Monta idag. Stöd för den exakta laddarmodellen, versionen och önskade funktionerna kontrolleras innan upplägget bekräftas.',
  },
  {
    question: 'Kan ni hjälpa oss med bidrag?',
    answer: 'Vi hjälper till med bidragsbedömning, underlag, ansökan och uppföljning. Naturvårdsverket beslutar om stödet. Kontrollera ansökningsordningen innan bindande köp eller installation där reglerna kräver det; stöd kan aldrig garanteras.',
  },
];
