import type { Product } from '../types';
import { isProductAvailable } from './catalog-availability';

// Enbart publicerbar produktinformation. Inga leverantörsnummer eller priser.
export const CATEGORIES = [
  { id: 'laddare', name: 'Laddboxar', description: 'AC-laddare och laddarpaket', short: 'Laddare' },
  { id: 'lastbalansering', name: 'Lastbalansering', description: 'Mätning och effektstyrning', short: 'Lastbalansering' },
  { id: 'montage', name: 'Stolpar & fundament', description: 'Montering för anläggningen', short: 'Montage' },
  { id: 'laddkablar', name: 'Laddkablar', description: 'Raka Typ 2-kablar i olika längder', short: 'Laddkablar' },
  { id: 'tillbehor', name: 'Tillbehör', description: 'Tillbehör till laddutrustning', short: 'Tillbehör' },
] as const;
const zaptecWarranty: NonNullable<Product['manufacturerWarranty']> = {
  years: 5,
  summary: '5 års tillverkargaranti på laddaren',
  description: 'Zaptec lämnar fem års garanti mot material- och tillverkningsfel från ursprungligt köp, enligt tillverkarens villkor. Spara originalkvitto eller faktura. Felaktig installation eller användning och normalt slitage är exempel på undantag.',
  termsUrl: 'https://www.zaptec.com/guarantee',
  termsLabel: 'Zaptecs garantivillkor',
};

const goeWarranty: NonNullable<Product['manufacturerWarranty']> = {
  years: 5,
  summary: '5 års tillverkargaranti i Sverige enligt go-e:s garantivillkor',
  description: 'Tillverkarens garantivillkor anger 60 månader i Sverige för Gemini-serien. Garantin för Gemini flex 2.0-laddaren gäller enligt go-e:s villkor.',
  termsUrl: 'https://go-e.com/en/support/warranty',
  termsLabel: 'go-e:s garantivillkor',
};

const sLineCables: Product[] = [
  { amps: 16, kw: 11, lengths: [3, 5, 7, 10] },
  { amps: 32, kw: 22, lengths: [5, 7, 10, 15, 20] },
].flatMap(({ amps, kw, lengths }) => lengths.map((length): Product => ({
  id: `s-line-typ-2-${amps}a-${length}m`, name: `S-Line rak Typ 2-laddkabel ${kw} kW, ${length} m`, brand: 'S-line', model: 'Rak Typ 2-laddkabel', variant: `${amps} A · ${length} m`, kind: 'produkt', category: 'laddkablar',
  description: `Rak Typ 2-laddkabel för ${amps} A och upp till ${kw} kW vid trefas, med ${length} meters längd. Faktisk laddeffekt beror på bilen, laddaren och anslutningen.`,
  features: [`${length} m`, `${amps} A`, `Upp till ${kw} kW`],
  modelImage: { src: '/images/products/s-line-typ-2-laddkabel.jpeg', alt: 'S-Line Typ 2-laddkabel, gemensam produktbild för kabelserien.' },
  imageCredit: 'Skårebo',
  imageNote: 'Gemensam produktbild för kabelserien.',
  specifications: [{ label: 'Anslutning', value: 'Typ 2' }, { label: 'Utförande', value: 'Rak kabel' }, { label: 'Längd', value: `${length} m` }, { label: 'Maximal ström', value: `${amps} A` }, { label: 'Maximal laddeffekt', value: `${kw} kW vid trefas` }],
  includes: [`S-Line rak Typ 2-laddkabel, ${amps} A, ${length} m. Kabelhållare ingår inte.`],
  compatibility: 'Kontrollera Typ 2-anslutning och strömklassning för bilen och laddaren. Kabeln höjer inte bilens eller laddarens maximala effekt. Välj längd utifrån avståndet mellan ladduttag och bil. Kabelhållare är ett separat tillbehör.',
  sources: [{ label: 'Produktunderlag hos Skårebo', url: `https://skarebo.se/laddkablar/s-line-laddkabel-typ2-${amps}a-${kw}kw-${length}m/` }],
  verifiedAt: '2026-11-06',
})));

export const PRODUCTS: Product[] = [
  {
    id: 'zaptec-pro-mid', name: 'Zaptec Pro MID + bakplatta', brand: 'Zaptec', model: 'Pro MID', variant: 'Laddare med Pro-bakplatta', kind: 'paket', category: 'laddare',
    description: 'Ett laddarpaket för gemensamma parkeringar. Zaptec Pro MID och Pro-bakplatta ingår i samma förfrågan.',
    features: ['Laddarpaket', 'Pro-bakplatta ingår'],
    manufacturerWarranty: { ...zaptecWarranty, scopeNote: 'Garantitiden ovan gäller laddaren. Villkor för bakplatta och övriga tillbehör bekräftas separat.' },
    modelImage: { src: '/images/products/zaptec-pro-mid.webp', alt: 'Zaptec Pro MID, produktbild. Bakplattan visas separat längre ner på sidan.' },
    packageImage: { src: '/images/products/zaptec-pro-bakplatta.webp', alt: 'Zaptec Pro-bakplatta, sedd framifrån utan laddare.', caption: 'Pro-bakplattan ingår i paketet', credit: 'Zaptec' },
    imageCredit: 'Zaptec',
    specifications: [{ label: 'Modell', value: 'Zaptec Pro MID' }, { label: 'Utförande', value: 'Paket med Pro-bakplatta' }, { label: 'Laddning', value: 'AC' }],
    includes: ['Zaptec Pro MID', 'Zaptec Pro-bakplatta'],
    compatibility: 'Vi stämmer av exakt version, betalhantering och anläggningens krav före offert. Tillbehör och installation behöver bedömas separat.',
    sources: [{ label: 'Paketinnehåll hos Skårebo', url: 'https://skarebo.se/produktpaket/paket-zaptec-pro-mid-inklusive-bakplatta/' }],
  },
  {
    id: 'easee-charge-pro', name: 'Easee Charge Pro', brand: 'Easee', model: 'Charge Pro', variant: 'Svart', kind: 'produkt', category: 'laddare',
    image: '/images/products/easee-charge-pro-black.webp',
    imageCredit: 'Easee',
    description: 'AC-laddare för laddning vid arbetsplatser och gemensamma parkeringar. Här avses Charge Pro i svart utförande.',
    features: ['Upp till 22 kW', 'Svart'],
    manufacturerWarranty: {
      years: 5,
      summary: '5 års tillverkargaranti på laddaren',
      description: 'Easee Charge Pro har fem års tillverkargaranti enligt Easees garantiprocedur. Garantin gäller enligt tillverkarens villkor för just Charge Pro.',
      termsUrl: 'https://easee.com/sv/produkter/elbilsladdare/charge-pro/',
      termsLabel: 'Easees produkt- och garantiinformation för Charge Pro',
    },
    specifications: [{ label: 'Modell', value: 'Charge Pro' }, { label: 'Färg', value: 'Svart' }, { label: 'Maximal laddeffekt', value: '22 kW AC' }],
    includes: ['Easee Charge Pro, svart. Exakt leveransomfattning bekräftas i offert.'],
    compatibility: 'Charge Pro är en egen modell. Funktioner, mätning, lastbalansering och stöd hos betalplattformen kontrolleras för den aktuella versionen.',
    sources: [{ label: 'Easee – Charge Pro', url: 'https://easee.com/en/products/ev-chargers/charge-pro/' }, { label: 'Produktunderlag hos Skårebo', url: 'https://skarebo.se/laddboxar/easee-charge-pro-22-kw-4g-wifi-svart/' }],
  },
  {
    id: 'zaptec-go', name: 'Zaptec Go', brand: 'Zaptec', model: 'Go', variant: 'Asphalt Black', kind: 'produkt', category: 'laddare',
    description: 'Kompakt AC-laddbox med typ 2-uttag. Förfrågan gäller originalmodellen Zaptec Go i färgen Asphalt Black.',
    features: ['Upp till 22 kW', 'Asphalt Black'],
    manufacturerWarranty: zaptecWarranty,
    image: '/images/products/zaptec-go-asphalt-black.webp',
    imageCredit: 'Zaptec',
    specifications: [{ label: 'Modell', value: 'Zaptec Go' }, { label: 'Färg', value: 'Asphalt Black' }, { label: 'Maximal laddeffekt', value: '22 kW AC' }, { label: 'Anslutning', value: 'Typ 2-uttag' }],
    includes: ['Zaptec Go, Asphalt Black. Montage och övriga tillbehör specificeras i offert.'],
    compatibility: 'Detta är Zaptec Go, inte Go 2. Vi bekräftar lämplighet för er anläggning och önskat betalupplägg före offert.',
    sources: [{ label: 'Produktunderlag hos Skårebo', url: 'https://skarebo.se/laddboxar/zaptec-go/' }, { label: 'Monta – Zaptec Go', url: 'https://monta.com/en/supported-charging-stations/zaptec-go/' }],
  },
  {
    id: 'easee-charge-core', name: 'Easee Charge Core', brand: 'Easee', model: 'Charge Core', variant: 'Svart', kind: 'produkt', category: 'laddare',
    description: 'Svart AC-laddare för BRF och företag med Typ 2-uttag och upp till 22 kW vid trefas TN, beroende på anläggningen och bilen. Erbjuds till och med 31 december 2026.',
    features: ['Upp till 22 kW · trefas TN', 'Typ 2-uttag', 'Wi-Fi och eSIM'],
    modelImage: { src: '/images/products/easee-charge-core-black.webp', alt: 'Easee Charge Core i svart, framifrån.' },
    imageCredit: 'Easee',
    specifications: [{ label: 'Modell', value: 'Easee Charge Core' }, { label: 'Färg', value: 'Svart' }, { label: 'Fordonsanslutning', value: 'Typ 2-uttag' }, { label: 'Maximal laddeffekt', value: 'Upp till 22 kW AC vid trefas TN, beroende på anläggning och bil' }, { label: 'Uppkoppling', value: 'Wi-Fi och eSIM' }, { label: 'Protokoll', value: 'OCPP 1.6J' }, { label: 'Identifiering', value: 'RFID' }],
    includes: ['Easee Charge Core, svart. Exakt leveransomfattning bekräftas i offert.'],
    compatibility: 'Elanslutning, exakt version, lastbalansering och önskat Monta-upplägg kontrolleras inför offert. Stöd för betalflödet behöver bekräftas för den aktuella installationen.',
    sources: [{ label: 'Easee – Charge Core', url: 'https://easee.com/sv/produkter/elbilsladdare/charge-core/' }, { label: 'Easee Charge Core svart – produktunderlag hos Skårebo', url: 'https://skarebo.se/laddboxar/easee-charge-core-22kw-4g-wifi/' }],
    verifiedAt: '2026-11-11',
  },
  {
    id: 'onepole-lite-1500-twin-zaptec-pro', name: 'ONEPOLE Lite 1500 Twin för Zaptec Pro + fundament', brand: 'ONEPOLE', model: 'Lite 1500 Twin', variant: 'För två Zaptec Pro · stålfundament ingår', kind: 'paket', category: 'montage',
    description: 'Montagepaket med en 1,5 m hög ONEPOLE Lite 1500 Twin för två Zaptec Pro och ett ONEPOLE PRO Base Mount stålfundament med c/c 140 mm. Laddare och bakplattor ingår inte.',
    features: ['Twin för två Zaptec Pro', '1,5 m', 'Stålfundament · c/c 140 mm'],
    modelImage: { src: '/images/products/onepole-lite-1500-twin-daisy.webp', alt: 'Svart ONEPOLE Lite 1500 Twin-stolpe utan laddare, med lösa kåpor vid sidorna.' },
    imageCredit: 'ONEPOLE via EFUEL',
    packageImage: { src: '/images/products/onepole-pro-base-mount.webp', alt: 'ONEPOLE PRO Base Mount stålfundament', caption: 'Stålfundamentet ingår i paketet', credit: 'ONEPOLE via EFUEL' },
    specifications: [{ label: 'Stolpe', value: 'ONEPOLE Lite 1500 Twin' }, { label: 'Höjd', value: '1,5 m' }, { label: 'Avsedd laddarmodell', value: 'Två Zaptec Pro' }, { label: 'Fundament', value: 'Ett ONEPOLE PRO Base Mount stålfundament' }, { label: 'Infästning', value: 'c/c 140 mm' }],
    includes: ['En ONEPOLE Lite 1500 Twin för två Zaptec Pro', 'Ett ONEPOLE PRO Base Mount stålfundament, c/c 140 mm', 'Laddare, bakplattor och installation ingår inte.'],
    compatibility: 'Paketet avser Twin-utförandet för två Zaptec Pro. Exakt kombination och leveransomfattning bekräftas i offert. Installatören bedömer markförhållanden, fundament och infästning; installation avtalas separat.',
    sources: [{ label: 'ONEPOLE Lite 1500 Twin – produktunderlag hos EFUEL', url: 'https://www.efuel.se/produkt/onepole-lite-1500-twin-daisy-zaptec-pro' }, { label: 'ONEPOLE PRO Base Mount – produktunderlag hos EFUEL', url: 'https://www.efuel.se/produkt/onepole-pro-base-mount-st-lfundament' }],
    verifiedAt: '2026-11-11',
  },
  {
    id: 'charge-amps-aura-rcd', name: 'Charge Amps Aura RCD', brand: 'Charge Amps', model: 'Aura RCD', variant: 'Standard · LAN/Wi-Fi', kind: 'produkt', category: 'laddare',
    description: 'AC-laddare i standardutförande med LAN/Wi-Fi och två Typ 2-uttag. Upp till 22 kW per uttag beroende på elanslutningen och bilen.',
    features: ['Två Typ 2-uttag', 'Upp till 22 kW per uttag', 'LAN/Wi-Fi', 'OCPP'],
    modelImage: { src: '/images/products/charge-amps-aura-rcd.webp', alt: 'Charge Amps Aura med två Typ 2-uttag, produktbild.' },
    imageCredit: 'Charge Amps via EFUEL',
    specifications: [{ label: 'Modell', value: 'Charge Amps Aura RCD' }, { label: 'Variant', value: 'Standard med LAN/Wi-Fi' }, { label: 'Fordonsanslutning', value: 'Två Typ 2-uttag' }, { label: 'Maximal laddeffekt', value: 'Upp till 22 kW per uttag, beroende på elanslutning och bil' }, { label: 'Uppkoppling', value: 'LAN/Wi-Fi' }, { label: 'Protokoll', value: 'OCPP' }],
    includes: ['Charge Amps Aura RCD, standardvariant med LAN/Wi-Fi. Exakt leveransomfattning bekräftas i offert.'],
    compatibility: 'Exakt modell och version, elanslutning, lastbalansering och önskat Monta-upplägg kontrolleras i offert. Monta listar Aura OCPP; stöd för det valda utförandet och betalflödet behöver bekräftas.',
    sources: [{ label: 'Charge Amps Aura RCD – produktunderlag hos EFUEL', url: 'https://www.efuel.se/produkt/charge-amps-aura-rcd' }, { label: 'Monta – Charge Amps Aura OCPP', url: 'https://monta.com/en/supported-charging-stations/charge-amps-aura-ocpp/' }],
    verifiedAt: '2026-11-11',
  },
  {
    id: 'go-e-gemini-flex-2-0-11-kw', name: 'go-e Charger Gemini flex 2.0 11 kW', brand: 'go-e', model: 'Charger Gemini flex 2.0', variant: '11 kW · CEE 16 A', kind: 'produkt', category: 'laddare',
    description: 'AC-laddare med upp till 11 kW vid trefas och röd CEE 16 A-anslutning. Fordonet ansluts med en separat Typ 2-laddkabel. Effekten beror på bilen och tillgänglig anslutning.',
    features: ['Upp till 11 kW', 'CEE 16 A', 'Integrerat SIM'],
    image: '/images/products/go-e-gemini-flex-2-0-11-kw.webp',
    imageCredit: 'go-e',
    manufacturerWarranty: goeWarranty,
    specifications: [{ label: 'Modell', value: 'Charger Gemini flex 2.0' }, { label: 'Tillverkarens artikelnummer', value: 'CH-05-11-01' }, { label: 'Maximal laddeffekt', value: '11 kW AC vid trefas' }, { label: 'Nätanslutning', value: 'Röd CEE 16 A' }, { label: 'Fordonsanslutning', value: 'Typ 2-uttag' }, { label: 'Uppkoppling', value: 'Integrerat SIM och Wi-Fi' }, { label: 'Identifiering', value: 'RFID' }, { label: 'Kapslingsklass', value: 'IP65' }, { label: 'Protokoll', value: 'OCPP 1.6' }],
    includes: ['go-e Charger Gemini flex 2.0, 11 kW', 'Väggfäste och 1 RFID-chip', 'Typ 2-laddkabel ingår inte och köps separat.'],
    compatibility: 'Dynamisk lastbalansering kräver go-e Controller, som är ett separat tillbehör. Produktbladet anger användning utan försäljning av laddström. Modellen får enligt produktbladet inte användas i Norge. För användning i Sverige kontrolleras anslutning och avsedd användning inför offert. Stöd för ett specifikt Monta-upplägg kontrolleras separat; kommersiell debitering utlovas inte.',
    sources: [{ label: 'go-e – Charger Gemini flex 2.0', url: 'https://go-e.com/sv-se/produkter/go-e-charger-gemini-flex-2-0' }, { label: 'go-e:s produktblad (svenska, PDF)', url: 'https://go-e.com/fileadmin/Support/Anleitungen/Sweden/go-e-charger-gemini-flex-2-0-produktblad.pdf' }],
  },
  {
    id: 'go-e-gemini-flex-2-0-22-kw', name: 'go-e Charger Gemini flex 2.0 22 kW', brand: 'go-e', model: 'Charger Gemini flex 2.0', variant: '22 kW · CEE 32 A', kind: 'produkt', category: 'laddare',
    description: 'AC-laddare med upp till 22 kW vid trefas och röd CEE 32 A-anslutning. Fordonet ansluts med en separat Typ 2-laddkabel. Effekten beror på bilen och tillgänglig anslutning.',
    features: ['Upp till 22 kW', 'CEE 32 A', 'Integrerat SIM'],
    image: '/images/products/go-e-gemini-flex-2-0-22-kw.webp',
    imageCredit: 'go-e',
    manufacturerWarranty: goeWarranty,
    specifications: [{ label: 'Modell', value: 'Charger Gemini flex 2.0' }, { label: 'Tillverkarens artikelnummer', value: 'CH-05-22-01' }, { label: 'Maximal laddeffekt', value: '22 kW AC vid trefas' }, { label: 'Nätanslutning', value: 'Röd CEE 32 A' }, { label: 'Fordonsanslutning', value: 'Typ 2-uttag' }, { label: 'Uppkoppling', value: 'Integrerat SIM och Wi-Fi' }, { label: 'Identifiering', value: 'RFID' }, { label: 'Kapslingsklass', value: 'IP65' }, { label: 'Protokoll', value: 'OCPP 1.6' }],
    includes: ['go-e Charger Gemini flex 2.0, 22 kW', 'Väggfäste och 1 RFID-chip', 'Typ 2-laddkabel ingår inte och köps separat.'],
    compatibility: 'Dynamisk lastbalansering kräver go-e Controller, som är ett separat tillbehör. Produktbladet anger användning utan försäljning av laddström. Modellen får enligt produktbladet inte användas i Norge. För användning i Sverige kontrolleras anslutning och avsedd användning inför offert. Stöd för ett specifikt Monta-upplägg kontrolleras separat; kommersiell debitering utlovas inte.',
    sources: [{ label: 'go-e – Charger Gemini flex 2.0', url: 'https://go-e.com/sv-se/produkter/go-e-charger-gemini-flex-2-0' }, { label: 'go-e:s produktblad (svenska, PDF)', url: 'https://go-e.com/fileadmin/Support/Anleitungen/Sweden/go-e-charger-gemini-flex-2-0-produktblad.pdf' }],
  },
  ...([
    [11, 16, 'uttag', null],
    [11, 16, '5m', 5],
    [11, 16, '7-5m', 7.5],
    [22, 32, 'uttag', null],
    [22, 32, '5m', 5],
    [22, 32, '7-5m', 7.5],
  ] satisfies [kw: number, amps: number, suffix: string, cableLength: number | null][]).map(([kw, amps, suffix, cableLength]): Product => {
    const connection = cableLength === null ? 'Typ 2-uttag' : `Fast Typ 2-kabel ${String(cableLength).replace('.', ',')} m`;
    return {
      id: `teltonika-evc2-${kw}-kw-${suffix}`, name: `Teltonika EVC2 ${kw} kW – ${connection}`, brand: 'Teltonika', model: 'EVC2', variant: `${kw} kW · ${connection}`, kind: 'produkt', category: 'laddare',
      description: `AC-laddare med ${connection.toLocaleLowerCase('sv-SE')}, grå standardfront och upp till ${kw} kW vid trefas, ${amps} A. Faktisk laddeffekt beror på bilen och elanslutningen. Beställs på kundorder; utförande och leveransvillkor bekräftas i offert.`,
      features: [`Upp till ${kw} kW · ${amps} A`, connection, 'Grå standardfront', 'OCPP 1.6 JSON'],
      modelImage: { src: cableLength === null ? '/images/products/teltonika-evc2-socket.webp' : '/images/products/teltonika-evc2-cable.webp', alt: cableLength === null ? 'Teltonika EVC2, grå variant med Typ 2-uttag.' : 'Teltonika EVC2, grå variant med fast Typ 2-kabel.' },
      imageCredit: 'Teltonika Energy',
      specifications: [{ label: 'Modell', value: 'Teltonika EVC2' }, { label: 'Maximal laddeffekt', value: `${kw} kW AC vid trefas` }, { label: 'Maximal ström', value: `${amps} A` }, { label: 'Fordonsanslutning', value: connection }, { label: 'Front', value: 'Grå standardfront' }, { label: 'Protokoll', value: 'OCPP 1.6 JSON' }],
      includes: [`Teltonika EVC2, ${kw} kW, ${connection.toLocaleLowerCase('sv-SE')}`, 'Grå standardfront', cableLength === null ? 'Laddkabel ingår inte och köps separat.' : `Fast Typ 2-laddkabel, ${String(cableLength).replace('.', ',')} m, ingår.`],
      compatibility: 'Exakt utförande, elanslutning och installationsförutsättningar kontrolleras i offert. OCPP 1.6 JSON anges i Teltonikas wiki. Stöd för önskat Monta-upplägg och eventuellt behov av extern MID-mätare bekräftas för installationen.',
      sources: [{ label: 'Teltonika Energy – EVC2 produktvarianter', url: 'https://wiki.teltonika-energy.com/view/TeltoCharge_product_codes_EVC2' }, { label: 'Teltonika Energy – EVC2 funktioner', url: 'https://wiki.teltonika-energy.com/view/Functionalities_EVC2' }],
      verifiedAt: '2026-11-11',
    };
  }),
  {
    id: 'perific-max-310', name: 'Perific Max 5010 + 310 DIN', brand: 'Perific', model: 'Max', variant: 'EVI · 3 × 16 mm strömsensor', kind: 'paket', category: 'lastbalansering',
    description: 'Mät- och lastbalanseringspaket med EVI-licens, DIN-matning och tre strömtransformatorer med 16 mm öppning.',
    features: ['3 × 16 mm', 'EVI-licens & DIN'],
    modelImage: { src: '/images/products/perific-max-310-16-mm.webp', alt: 'Perific Max-mätare med tre strömsensorer med 16 mm öppning. DIN-matning visas inte tydligt.' },
    imageCredit: 'Skårebo',
    specifications: [{ label: 'Paket', value: '5010 + 310 DIN' }, { label: 'Strömsensorer', value: '3 st, 16 mm öppning' }, { label: 'Licens', value: 'EVI' }, { label: 'Matning', value: 'DIN-matning' }],
    includes: ['Perific Max', 'EVI-licens', 'DIN-matning (framgår inte tydligt av bilden)', 'Tre 16 mm strömtransformatorer'],
    compatibility: 'Sensoröppning är inte en strömklassning. Installatören bedömer mätpunkt och plats. Stöd för vald laddare och integration verifieras separat.',
    sources: [{ label: 'Paketunderlag hos Skårebo', url: 'https://skarebo.se/lastbalansering/perific-max-5010310-din-licens-evi-stromsensor-16/' }, { label: 'Perific – Max produktfamilj', url: 'https://perific.com/products/max' }],
  },
  {
    id: 'perific-max-320', name: 'Perific Max 5010 + 320 DIN', brand: 'Perific', model: 'Max', variant: 'EVI · 3 × 36 mm strömsensor', kind: 'paket', category: 'lastbalansering',
    description: 'Mät- och lastbalanseringspaket med EVI-licens, DIN-matning och tre strömtransformatorer med 36 mm öppning.',
    features: ['3 × 36 mm', 'EVI-licens & DIN'],
    modelImage: { src: '/images/products/perific-max-320-36-mm.webp', alt: 'Perific Max-mätare med tre strömsensorer med 36 mm öppning. DIN-matning visas inte tydligt.' },
    imageCredit: 'Skårebo',
    specifications: [{ label: 'Paket', value: '5010 + 320 DIN' }, { label: 'Strömsensorer', value: '3 st, 36 mm öppning' }, { label: 'Licens', value: 'EVI' }, { label: 'Matning', value: 'DIN-matning' }],
    includes: ['Perific Max', 'EVI-licens', 'DIN-matning (framgår inte tydligt av bilden)', 'Tre 36 mm strömtransformatorer'],
    compatibility: 'Detta är 320-paketet med 36 mm sensorer. Mätpunkt, plats och integration behöver kontrolleras för anläggningen innan produktvalet bekräftas.',
    sources: [{ label: 'Paketunderlag hos Skårebo', url: 'https://skarebo.se/lastbalansering/perific-max-5010320-din-licens-evi-stromsensor-36/' }, { label: 'Perific – Max produktfamilj', url: 'https://perific.com/products/max' }],
  },
  {
    id: 's-line-easee-2-way', name: 'S-line Base för Easee 2-Way', brand: 'S-line', model: 'Base 2-Way', variant: 'Laddstolpe', kind: 'produkt', category: 'montage',
    description: 'Laddstolpe för ett Easee-upplägg med två laddare. Exakt laddarmodell, infästning och fundament behöver stämmas av tillsammans.',
    features: ['2-Way', 'För Easee-upplägg'],
    modelImage: { src: '/images/products/s-line-base-easee-2-way.webp', alt: 'S-line Base för Easee 2-Way, laddstolpe med två monterade Easee-laddare. Laddarna ingår inte.' },
    imageNote: 'Bilden visar stolpen med två monterade Easee-laddare. Laddarna ingår inte.',
    imageCredit: 'Skårebo',
    mountingExample: { src: '/images/products/s-line-base-easee-2-way-montering.webp', alt: 'Foto av S-line Base med en Easee-laddare och upprullad laddkabel på kabelhållaren.', caption: 'Monteringsexempel med Easee-laddare och laddkabel. Laddare och kabel ingår inte.', credit: 'Skårebo' },
    specifications: [{ label: 'Produkt', value: 'S-line Base laddstolpe' }, { label: 'Utförande', value: '2-Way för Easee' }],
    includes: ['Laddstolpe. Laddare, fundament och övriga montagedelar specificeras separat.'],
    compatibility: 'Benämningen för Easee innebär inte stöd för samtliga Easee-modeller. Vi kontrollerar exakt kombination innan vi bekräftar offert.',
    sources: [{ label: 'Produktunderlag hos Skårebo', url: 'https://skarebo.se/stolpar-fundament-och-fastplattor/stolpar/s-line-base-laddstolpe-for-easee-2-way/' }],
  },
  {
    id: 'bultfundament-cc110', name: 'Bultfundament M8 CC110', brand: '', model: 'Bultfundament', variant: 'Höjd 400 mm', kind: 'produkt', category: 'montage',
    description: 'Betongfundament med M8-bultar och CC110. Val av fundament ska göras utifrån stolpens infästning och markförutsättningarna.',
    features: ['M8 · CC110', 'Höjd 400 mm'],
    modelImage: { src: '/images/products/bultfundament-m8-cc110-400-mm.webp', alt: 'Bultfundament M8 CC110, 400 mm, med bultar och en svart stolpdel monterad.' },
    imageCredit: 'Skårebo',
    specifications: [{ label: 'Bultar', value: 'M8' }, { label: 'Bultavstånd', value: 'CC110' }, { label: 'Höjd', value: '400 mm' }],
    includes: ['Betongfundament med bultar. Montagedetaljer och passform bekräftas i offert.', 'Stolpen visas monterad på bilden och ingår inte.'],
    compatibility: 'CC110 ska matcha stolpens infästning. Installatören behöver bedöma markarbete och lämpligt montage; generell passform utlovas inte.',
    sources: [{ label: 'Produktunderlag hos Skårebo', url: 'https://skarebo.se/stolpar-fundament-och-fastplattor/fundament/betongfundament-med-bult-cc110-400-mm/' }],
  },
  ...sLineCables,
  {
    id: 's-line-kabelhallare-svart', name: 'S-Line kabelhållare', brand: 'S-line', model: 'Kabelhållare', variant: 'Svart', kind: 'produkt', category: 'tillbehor',
    description: 'Separat svart kabelhållare för att hänga upp laddkabeln när den inte används.',
    features: ['Svart', 'Separat tillbehör'],
    modelImage: { src: '/images/products/s-line-kabelhallare-svart.webp', alt: 'Svart S-Line-kabelhållare.' },
    imageCredit: 'Skårebo',
    specifications: [{ label: 'Produkt', value: 'Kabelhållare' }, { label: 'Färg', value: 'Svart' }],
    includes: ['S-Line kabelhållare, svart. Laddkabel och laddare ingår inte.'],
    compatibility: 'Kontrollera infästning och monteringsyta före montage. Kabelhållaren väljs separat från laddkabeln.',
    sources: [{ label: 'Produktunderlag hos Skårebo', url: 'https://skarebo.se/tillbehor/kabelhallare/s-line-kabelhallare-svart/' }],
    verifiedAt: '2026-11-06',
  },
];

export function getAvailableProducts(): Product[] {
  return PRODUCTS.filter(product => isProductAvailable(product.id));
}

export function getProduct(id: unknown): Product | undefined {
  return typeof id === 'string' && isProductAvailable(id) ? PRODUCTS.find(product => product.id === id) : undefined;
}
export function filterProducts({ q = '', category = '', brand = '' }: { q?: string; category?: string; brand?: string } = {}) {
  const tokens = q.trim().toLocaleLowerCase('sv-SE').match(/\d+\s*(?:kw|a|m)\b|\S+/g) || [];
  const terms = tokens.map(token => {
    const unit = token.match(/^(\d+)\s*(kw|a|m)$/);
    if (unit) return new RegExp(`(^|\\D)${unit[1]}\\s*${unit[2]}\\b`);
    return /^\d+$/.test(token) ? new RegExp(`(^|\\D)${token}(?!\\d)`) : token;
  });
  return getAvailableProducts().filter(product => {
    if ((category && product.category !== category) || (brand && product.brand !== brand)) return false;
    const text = [product.name, product.brand, product.variant, product.description, ...product.features].join(' ').toLocaleLowerCase('sv-SE');
    return terms.every(term => typeof term === 'string' ? text.includes(term) : term.test(text));
  });
}
export function parseQuantity(value: unknown): number | null {
  if ((typeof value !== 'string' && typeof value !== 'number') || !/^\d{1,4}$/.test(String(value))) return null;
  const quantity = Number(value);
  return quantity >= 1 && quantity <= 9999 ? quantity : null;
}
export function quoteHref(id: string, quantity = 1) {
  return `/kontakt?productId=${encodeURIComponent(id)}&quantity=${quantity}#kontaktformular`;
}
