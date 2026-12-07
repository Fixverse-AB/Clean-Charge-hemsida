// Säljpris per laddare (eller paket) i kronor, exkl. moms, frakt och installation.
// Beslutat av Rávon 2026-12-07. Endast säljpriset hör hemma här – lägg aldrig in
// inköpspriser, marginaler, leverantörer eller artikelnummer i repot.
// Produkter utan pris här visas som "pris i offert" och saknar offers i JSON-LD.
export const PRODUCT_PRICES: Record<string, number> = {
  'zaptec-go': 5412,
  'zaptec-pro-mid': 9442,
  'easee-charge-core': 7530,
  'easee-charge-pro': 9878,
  'charge-amps-aura-rcd': 13525,
};

/** Priserna gäller till och med detta datum och ska ses över före det. */
export const PRICE_VALID_UNTIL = '2026-12-31';

export function productPrice(id: string): number | undefined {
  return PRODUCT_PRICES[id];
}

export function formatSek(amount: number): string {
  return `${amount.toLocaleString('sv-SE')} kr`;
}
