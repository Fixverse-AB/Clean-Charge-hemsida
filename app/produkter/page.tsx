import type { Metadata } from 'next';
import Link from 'next/link';
import { Search } from 'lucide-react';
import ClientLayout from '@/app/ClientLayout';
import ProductHero from '@/components/ProductHero';
import ProductGrid from '@/components/ProductGrid';
import { getAvailableProducts, CATEGORIES, filterProducts } from '@/lib/catalog';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { SITE_URL, openGraphBase, openGraphImages } from '@/lib/seo';

export const dynamic = 'force-dynamic';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const query = await searchParams;
  return { title: 'Laddboxar, laddkablar och tillbehör', description: 'Utforska laddboxar, laddkablar, lastbalansering och tillbehör. Sök, jämför produktunderlag och begär offert för er organisation.', alternates: { canonical: `${SITE_URL}/produkter` }, openGraph: { ...openGraphBase, title: 'Laddutrustning för organisationer', description: 'Laddare, lastbalansering och montage. Produktval och leverans bekräftas i offert.', url: `${SITE_URL}/produkter`, images: openGraphImages() }, ...(Object.values(query).some(Boolean) ? { robots: { index: false, follow: true } } : {}) };
}

export default async function ProdukterPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const value = (key: string) => typeof params[key] === 'string' ? (params[key] as string).slice(0, 120) : '';
  const q = value('q'); const category = value('category'); const brand = value('brand');
  const products = filterProducts({ q, category, brand });
  const availableProducts = getAvailableProducts();
  const itemList = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: availableProducts.map((product, index) => ({ '@type': 'ListItem', position: index + 1, item: { '@type': 'Product', '@id': `${SITE_URL}/produkter/${product.id}`, name: product.name, description: product.description, url: `${SITE_URL}/produkter/${product.id}`, ...(product.brand ? { brand: { '@type': 'Brand', name: product.brand } } : {}) } })) };
  const brands = [...new Set(availableProducts.map(product => product.brand).filter(Boolean))];
  const field = 'w-full min-h-12 rounded-xl border border-slate-300 bg-white text-slate-900 px-3 py-3';
  return <ClientLayout>
    {[itemList, breadcrumbJsonLd([{ name: 'Produkter', path: '/produkter' }])].map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}
    <ProductHero />
    <section id="sortiment" className="scroll-mt-28 bg-white pb-16 sm:pb-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <form key={JSON.stringify([q, category, brand])} action="/produkter#sortiment" method="get" role="search" aria-label="Sök i sortimentet" className="bg-slate-50 rounded-xl border border-slate-200 p-4 sm:p-5 grid sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto] gap-4 items-end mb-5">
          <div><label htmlFor="catalog-search" className="block text-sm font-semibold mb-2">Produkt eller modell</label><div className="relative"><Search aria-hidden="true" className="absolute left-3 top-4 w-5 h-5 text-slate-500" /><input id="catalog-search" name="q" type="search" defaultValue={q} maxLength={120} autoComplete="off" placeholder="Sök till exempel Zaptec eller Perific…" className={`${field} pl-10`} /></div></div>
          <div><label htmlFor="category" className="block text-sm font-semibold mb-2">Kategori</label><select id="category" name="category" defaultValue={category} className={field}><option value="">Alla kategorier</option>{!CATEGORIES.some(c => c.id === category) && category && <option value={category}>Okänd kategori</option>}{CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div><label htmlFor="brand" className="block text-sm font-semibold mb-2">Varumärke</label><select id="brand" name="brand" defaultValue={brand} className={field}><option value="">Alla varumärken</option>{brand && !brands.includes(brand) && <option value={brand}>Okänt varumärke</option>}{brands.map(b => <option key={b}>{b}</option>)}</select></div>
          <button className="min-h-12 rounded-full bg-brand-green-interactive text-white font-bold px-6 py-3 hover:bg-[#00664c]" type="submit">Visa produkter</button>
        </form>
        <p className="text-sm text-slate-600 leading-relaxed mb-5 max-w-2xl">Produktval, omfattning och leveranstid bekräftas i offert. En förfrågan är ingen beställning.</p>
        <div className="flex flex-wrap justify-between items-baseline gap-3 border-b border-slate-200 pb-4"><h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{category ? CATEGORIES.find(c => c.id === category)?.name || 'Sökresultat' : 'Sortiment'}</h2><p role="status" className="text-sm text-slate-600">{products.length} {products.length === 1 ? 'produkt' : 'produkter'}{(q || category || brand) && <> · <Link href="/produkter#sortiment" className="inline-flex items-center min-h-11 font-semibold text-brand-green-interactive underline">Rensa sökning och filter</Link></>}</p></div>
        {products.length ? <ProductGrid products={products} /> : <div className="py-10 max-w-xl"><h3 className="text-2xl font-bold mb-4">Ingen produkt matchar ditt urval.</h3><p className="text-slate-600 leading-relaxed mb-5">Prova ett annat modellnamn eller ta bort ett filter. Behöver ni en annan produkt hjälper vi er att undersöka alternativen.</p><Link href="/kontakt" className="inline-flex items-center min-h-11 text-brand-green-interactive font-bold underline">Fråga oss om produktval</Link></div>}
      </div>
    </section>
    <section className="bg-slate-50 border-y border-slate-200 py-12 sm:py-16"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 gap-10">
      <article id="laddkablar" className="scroll-mt-28"><h2 className="text-2xl font-bold mb-4">Välj rätt laddkabel</h2><p className="text-slate-600 leading-relaxed max-w-lg">Jämför raka Typ 2-kablar för 16 A och upp till 11 kW eller 32 A och upp till 22 kW vid trefas. Välj längd efter avståndet till bilen. Kabelhållare finns som separat tillbehör.</p><div className="flex flex-wrap gap-x-6 gap-y-1 mt-4"><Link href="/produkter/laddkablar" className="inline-flex items-center min-h-11 font-semibold text-brand-green-interactive underline">Jämför Typ 2-laddkablar</Link><Link href="/produkter?category=laddkablar#sortiment" className="inline-flex items-center min-h-11 font-semibold text-brand-green-interactive underline">Se laddkablar</Link><Link href="/produkter/s-line-kabelhallare-svart" className="inline-flex items-center min-h-11 font-semibold text-brand-green-interactive underline">Se kabelhållaren</Link></div></article>
      <article><h2 className="text-2xl font-bold mb-4">Konfigurering av Easee</h2><p className="text-slate-600 leading-relaxed max-w-lg">En separat tjänst som behöver anpassas efter modell och anläggning. Vi går igenom vad konfigureringen ska omfatta. Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar.</p><Link href="/kontakt?product=Konfigurering%20Easee#kontaktformular" className="inline-flex items-center min-h-11 mt-4 font-semibold text-brand-green-interactive underline">Fråga om konfigurering</Link></article>
    </div></section>
  </ClientLayout>;
}
