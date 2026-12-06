import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { applicationHref } from '@/lib/offering';

export default function ProductHero() {
  return <section className="pt-32 pb-7 sm:pb-8 bg-white">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6">
      <Breadcrumbs items={[{ name: 'Produkter', href: '/produkter' }]} />
      <div className="grid lg:grid-cols-[1.5fr_0.8fr] gap-5 lg:gap-16 items-end">
        <div>
          <h1 className="text-[2.5rem] sm:text-5xl xl:text-6xl font-semibold tracking-tighter leading-[1.05] mb-4">Laddboxar och tillbehör.</h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">Sök modeller, läs produktunderlag och begär offert för er anläggning.</p>
        </div>
        <div className="lg:border-l border-slate-200 lg:pl-7">
          <Link href={applicationHref} className="inline-flex items-center min-h-11 font-semibold text-brand-green-interactive underline underline-offset-4">Ansök om kundkonto</Link>
          <p className="text-sm text-slate-600 leading-relaxed max-w-sm">Vi granskar er organisation och återkommer personligen.</p>
        </div>
      </div>
    </div>
  </section>;
}
