import type { Metadata } from 'next';
import GuidePage from '@/components/GuidePage';
import { openGraphBase, openGraphImages } from '@/lib/seo';

const path = '/ratt-till-laddpunkt-brf';
const title = 'Rätt till laddpunkt i BRF – checklista för styrelsen';
const description = 'Har en boende begärt en laddpunkt? Checklista för BRF-styrelsen om avtal, tekniskt underlag, kostnadsansvar och beslut enligt reglerna från 29 maj 2026.';
const published = '2026-11-09';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `https://www.cleancharge.se${path}` },
  openGraph: {
    ...openGraphBase,
    type: 'article',
    title,
    description,
    url: `https://www.cleancharge.se${path}`,
    images: openGraphImages(title),
    publishedTime: published,
    modifiedTime: published,
    authors: ['Clean Charge AB'],
  },
};

export default function Page() {
  return <GuidePage
    path={path}
    title={title}
    intro="När en boende begär en laddpunkt behöver styrelsen kontrollera avtalen, ta fram tekniskt underlag och dokumentera sitt beslut. Här är en checklista för den enskilda begäran enligt reglerna som gäller sedan 29 maj 2026."
    datePublished={published}
    dateModified={published}
    reviewed={false}
    imagePath="/opengraph-image"
    sections={[
      {
        title: '1. Kontrollera vem och vilken plats begäran gäller',
        paragraphs: [
          'Be om platsnummer och avtal för bostaden och parkeringen. Den som omfattas av reglerna kan begära att föreningen installerar en laddpunkt till platsen och ska själv stå för kostnaderna som laddpunkten medför.',
          'Kontrollera upplåtelseform, vem som upplåtit bostad och parkering och om platsen ligger i samma hus eller nära bostaden. Platsen behöver inte alltid ingå i bostadsrätten: även separat upplåten parkering kan omfattas. I de separata upplåtelsefallen krävs bland annat att samma upplåtare har upplåtit både bostaden och platsen. Läs bostadsrättslagen och jordabalkens regler om hyra eller arrende utifrån avtalen.',
          'Den som har bostaden eller parkeringsplatsen i andra hand har inte denna rätt att begära installation.',
        ],
      },
      {
        title: '2. Ta in ett tekniskt underlag',
        paragraphs: [
          'Be ett registrerat elinstallationsföretag bedöma kabelväg, tillgänglig effekt och behov av lastbalansering för den aktuella platsen. Samla befintliga elunderlag och beskriv eventuell laddning som redan finns.',
          'Håll den enskilda begäran tydligt avgränsad från en eventuell gemensam utbyggnad. Underlaget behöver visa vilka åtgärder som hör till just laddpunkten.',
        ],
      },
      {
        title: '3. Klargör kostnader och ansvar',
        paragraphs: [
          'Skilj utrustning från installation och löpande kostnader. Dokumentera omfattning, betalningsansvar, elförbrukning, drift och underhåll samt vem som beställer och följer upp arbetet.',
          'Clean Charge kan hjälpa med utrustning och offertunderlag. Installationsavtalet tecknas direkt med egen eller förmedlad installatör. Vi gör ingen juridisk bedömning av den boendes rätt.',
        ],
      },
      {
        title: '4. Fatta beslut och återkoppla',
        paragraphs: [
          'Styrelsen fattar beslut om de enskilda begäranden som omfattas av 7 kap. 9 a § bostadsrättslagen eller de angivna parkeringsfallen i jordabalken, enligt 9 kap. 15 § bostadsrättslagen. Det innebär inte att styrelsen alltid kan besluta om större gemensamma projekt.',
          'Ett nej förutsätter befogad anledning. Bedöm den konkreta situationen och dokumentera skälen; använd inte en generell lista som automatiskt avgör alla ärenden. Vid osäkerhet behöver föreningen ta juridisk hjälp.',
          'Återkoppla beslut och underlag till den boende. Vid avslag kan frågan prövas av hyresnämnden i bostadsrätts- och hyresfallen. För parkering som omfattas av arrendereglerna är det arrendenämnden som prövar frågan.',
        ],
      },
    ]}
    links={[
      { label: 'Få offertunderlag för er BRF', href: '/brf' },
      { label: 'Kalkylchecklista: vad kostar en laddbox?', href: '/vad-kostar-laddbox' },
      { label: 'Laddbox till BRF – teknik och planering', href: '/laddbox-brf' },
    ]}
    sources={[
      { label: 'SFS 2026:477 – lagändring och ikraftträdande 29 maj 2026', href: 'https://svenskforfattningssamling.se/sites/default/files/sfs/2026-05/SFS2026-477.pdf' },
      { label: 'Bostadsrättslagen – 7 kap. 9 a § och 9 kap. 15 §', href: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bostadsrattslag-1991614_sfs-1991-614/' },
      { label: 'Jordabalken – 8 kap. 20 a § och 12 kap. 27 a §', href: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/jordabalk-1970994_sfs-1970-994/' },
    ]}
    faq={[
      { question: 'Måste parkeringsplatsen ingå i bostadsrätten?', answer: 'Nej, även separat upplåten parkering kan omfattas. Kontrollera upplåtelseform, upplåtare och närhet till bostaden mot bostadsrättslagen och jordabalken.' },
      { question: 'Vem betalar för laddpunkten?', answer: 'Den boende som omfattas av reglerna och begär installation ska stå för de kostnader laddpunkten medför. Klargör utrustning, installation och löpande ansvar i underlaget.' },
    ]}
  />;
}
