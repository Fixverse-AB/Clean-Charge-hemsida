import Link from 'next/link';

// Clean Charges prislista för betalhantering via Monta (beslutad av Rávon dec 2026).
// Ändra bara här – komponenten används på /monta, /foretag och /laddbox-brf.
export const MONTA_PRICE = {
  perChargePointMonth: 69,
  revenueSharePct: 8,
  revenueSharePctVolume: 5,
  volumeFromChargePoints: 50,
};

const exampleChargePoints = 10;
const exampleRevenue = 5000;
const exampleTotal =
  exampleChargePoints * MONTA_PRICE.perChargePointMonth + (exampleRevenue * MONTA_PRICE.revenueSharePct) / 100;

const kr = (value: number) => `${value.toLocaleString('sv-SE')} kr`;

export default function MontaPrice({ showMontaLink = true, headingId = 'monta-pris' }: { showMontaLink?: boolean; headingId?: string }) {
  const { perChargePointMonth, revenueSharePct, revenueSharePctVolume, volumeFromChargePoints } = MONTA_PRICE;
  return (
    <section aria-labelledby={headingId} className="bg-white py-10 sm:py-14">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-[28px] bg-[#eef2ff] text-slate-900 px-5 py-9 sm:p-10 lg:p-14 grid lg:grid-cols-[1fr_1fr] gap-9 lg:gap-14">
          <div>
            <p className="eyebrow text-[#003dff]">Pris</p>
            <h2 id={headingId} className="font-[800] mb-5">Betalhantering via Monta</h2>
            <p className="flex flex-wrap items-baseline gap-x-3">
              <span className="text-5xl sm:text-6xl font-[800] tracking-tight">{perChargePointMonth} kr</span>
              <span className="text-lg text-slate-700">per laddpunkt och månad, allt inkluderat</span>
            </p>
            <p className="mt-4 text-lg text-slate-800">
              + {revenueSharePct} % av laddintäkten exkl. moms.{' '}
              <span className="font-semibold">{revenueSharePctVolume} % från {volumeFromChargePoints} laddpunkter.</span>
            </p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 items-center">
              <Link href="/kontakt?arende=monta#kontaktformular" className="btn bg-[#003dff] text-white hover:bg-[#0030c9]">Begär offert</Link>
              {showMontaLink && (
                <Link href="/monta" className="inline-flex items-center min-h-11 text-[#003dff] font-semibold underline underline-offset-4">Så fungerar betalningen med Monta</Link>
              )}
            </div>
          </div>
          <div>
            <ul className="space-y-0">
              {[
                'Ingen bindningstid och en månads uppsägning.',
                'Förarna betalar i Monta-appen och laddintäkten hamnar på ert Monta-konto.',
                'Laddutrustningen offereras separat. Installationen avtalar ni med en behörig elektriker, er egen eller en som vi förmedlar.',
                'Alla priser är exkl. moms.',
              ].map((item) => (
                <li key={item} className="flex gap-4 border-t border-slate-300 py-4 leading-relaxed text-slate-700">
                  <span aria-hidden="true" className="w-4 h-4 mt-1.5 shrink-0 rounded-sm border border-[#003dff]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">Exempel:</span> {exampleChargePoints} laddpunkter och {kr(exampleRevenue)} i laddintäkt exkl. moms en månad ger{' '}
              {exampleChargePoints} × {perChargePointMonth} kr + {revenueSharePct} % = {kr(exampleTotal)} för månaden.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
