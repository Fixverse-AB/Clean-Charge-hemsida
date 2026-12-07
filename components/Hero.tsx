import Image from 'next/image';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '@/lib/catalog';
import { quoteHref } from '@/lib/offering';

export default function Hero() {
  const models = [PRODUCTS.find(product => product.id === 'zaptec-pro-mid')!, PRODUCTS.find(product => product.id === 'zaptec-go')!];
  return <>
    <section id="home-hero" className="pt-32 pb-10 sm:pb-14 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="hero-center !max-w-5xl">
          <h1 className="display font-semibold mb-5 sm:mb-4">Laddutrustning{' '}<br />och betalhantering{' '}<br />för hela Sverige</h1>
          <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-5 sm:mb-4">Utrustning från flera fabrikat. Betalhantering med Monta.<br className="hidden sm:block" /> För företag, BRF:er och samfälligheter.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href={quoteHref} className="btn btn-primary btn-lg">Begär offert</Link>
            <Link href="/produkter" className="btn btn-secondary btn-lg">Se sortimentet</Link>
          </div>
          <p className="mt-4 text-sm text-slate-600"><span className="font-semibold text-slate-800">Zaptec-partner</span><span aria-hidden="true" className="mx-2 text-slate-300">·</span><Link href="/monta" className="inline-block py-1 -my-1 font-semibold text-slate-800 underline-offset-4 hover:underline hover:text-brand-green-interactive">Monta-operatör</Link><span className="hidden sm:inline"><span aria-hidden="true" className="mx-2 text-slate-300">·</span><Link href="/laddbox-orebro" className="inline-block py-1 -my-1 font-semibold text-slate-800 underline-offset-4 hover:underline hover:text-brand-green-interactive">Huvudkontor i Örebro</Link></span></p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-14 max-w-3xl mx-auto mt-4" aria-label="Zaptec-modellbilder">
          {models.map(product => <figure key={product.id} className="min-w-0 text-center">
            <div className="relative h-52 sm:h-72 lg:h-[280px] overflow-hidden"><Image src={product.image || product.modelImage!.src} alt={product.image ? `${product.name}, ${product.variant}` : product.modelImage!.alt} fill loading="eager" fetchPriority="high" sizes="(max-width: 639px) 44vw, 350px" className="object-contain scale-[1.2]" /></div>
            <figcaption className="text-[13px] sm:text-xs text-slate-600 leading-relaxed max-w-xs mx-auto mt-2">{`${product.brand} ${product.model}`}</figcaption>
          </figure>)}
        </div>
      </div>
    </section>
    <section id="sortiment-start" className="scroll-mt-28 bg-[#f5f5f7] py-6 sm:py-8">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1fr_1.1fr] gap-4 lg:gap-8 items-center">
        <form action="/produkter#sortiment" method="get" role="search" aria-label="Hitta laddutrustning" className="flex items-center gap-2 bg-white border border-slate-200 rounded-full p-1.5">
          <label htmlFor="home-search" className="sr-only">Sök produkt eller modell</label>
          <input id="home-search" name="q" type="search" maxLength={120} autoComplete="off" placeholder="Sök produkt eller modell…" className="min-w-0 w-full rounded-full bg-white text-slate-900 pl-4 py-3 text-base" />
          <button type="submit" aria-label="Sök i sortimentet" className="rounded-full bg-brand-green-interactive text-white p-3 min-w-12 min-h-12 hover:bg-[#00664c] transition-colors"><Search aria-hidden="true" className="w-5 h-5 mx-auto" /></button>
        </form>
        <nav aria-label="Produktkategorier" className="flex flex-wrap gap-x-5 gap-y-1 lg:justify-end text-sm font-medium text-slate-700">{CATEGORIES.map(category => <Link key={category.id} href={`/produkter?category=${category.id}#sortiment`} className="inline-flex items-center min-h-11 hover:text-brand-green-interactive underline-offset-4 hover:underline">{category.name}</Link>)}</nav>
      </div>
    </section>
  </>;
}
