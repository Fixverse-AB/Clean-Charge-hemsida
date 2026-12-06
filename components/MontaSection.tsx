import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import MontaFlow from '@/components/MontaFlow';

export default function MontaSection() {
  return <section id="betalhantering" className="scroll-mt-28 bg-[#003dff] text-white py-12 sm:py-16 lg:py-20 overflow-hidden">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-9 lg:gap-12 items-center">
        <div>
          <Image src="/images/brand/monta-logo.svg" alt="Monta" width={164} height={49} unoptimized className="h-9 sm:h-11 w-auto brightness-0 invert mb-7 lg:mb-9" />
          <h2 className="text-[2.4rem] sm:text-5xl lg:text-[3.6rem] font-[800] tracking-tighter leading-[1.04] mb-5 sm:mb-7">Betalning för laddning.<br />Med Monta.</h2>
          <p className="text-base sm:text-lg text-white leading-relaxed max-w-lg mb-7">Låt personal, boende och besökare betala för sin laddning. Clean Charge hjälper er med betalhantering via Monta – från behov till ett upplägg för er anläggning. Exempel från Monta Charge. Tillgängliga funktioner och villkor beror på vald utrustning och avtal.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 items-center">
            <Link href="/monta" className="focus-on-dark inline-flex gap-2 items-center min-h-[52px] bg-white text-[#003dff] rounded-full px-6 py-3 font-bold hover:bg-blue-50 transition-colors">Betallösning med Monta <ArrowUpRight aria-hidden="true" className="w-4 h-4" /></Link>
            <Link href="/kontakt?arende=monta#kontaktformular" className="focus-on-dark inline-flex items-center min-h-11 text-white font-semibold underline underline-offset-4">Prata med oss</Link>
          </div>
        </div>
        <figure className="min-w-0">
          <div className="relative aspect-[6/5] lg:aspect-square overflow-hidden rounded-[28px] ">
            <Image src="/images/brand/Charge_2.png" alt="Exempel från Monta Charge-appen med laddning och betalning i mobilen" fill sizes="(max-width: 1023px) 190vw, 95vw" className="object-cover object-right origin-right scale-[1.45] lg:scale-[1.2]" />
          </div>
        </figure>
      </div>
      <MontaFlow id="monta-betalflode" />
    </div>
  </section>;
}
