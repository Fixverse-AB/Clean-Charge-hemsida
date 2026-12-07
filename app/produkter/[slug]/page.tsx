import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { FileText, ShieldCheck } from 'lucide-react';
import ClientLayout from '@/app/ClientLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductVisual from '@/components/ProductVisual';
import { PRODUCTS, CATEGORIES, getProduct } from '@/lib/catalog';
import { LOCAL_BUSINESS_ID, breadcrumbJsonLd } from '@/lib/jsonld';
import { PRICE_VALID_UNTIL, formatSek, productPrice } from '@/lib/prices';
import { SITE_URL, openGraphBase, openGraphImages } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map(p => ({ slug: p.id })); }
// Keep titles near 60 characters with the " | Clean Charge AB" suffix: drop the variant when the name already carries it.
function productTitle(name: string, variant: string) {
  const full = `${name} – ${variant}`;
  return full.length <= 42 ? full : name;
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return { title: productTitle(product.name, product.variant), description: product.description, alternates: { canonical: `${SITE_URL}/produkter/${product.id}` }, openGraph: { ...openGraphBase, title: product.name, description: product.description, url: `${SITE_URL}/produkter/${product.id}`, images: openGraphImages() } };
}
export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const category = CATEGORIES.find(c => c.id === product.category)!;
  const productImage = product.image || product.modelImage?.src;
  const price = productPrice(product.id);
  const offers = price ? { offers: { '@type': 'Offer', url: `${SITE_URL}/produkter/${product.id}`, price, priceCurrency: 'SEK', priceValidUntil: PRICE_VALID_UNTIL, itemCondition: 'https://schema.org/NewCondition', priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'SEK', valueAddedTaxIncluded: false }, seller: { '@id': LOCAL_BUSINESS_ID } } } : {};
  const schemas = [breadcrumbJsonLd([{ name: 'Produkter', path: '/produkter' }, { name: product.name, path: `/produkter/${product.id}` }]), { '@context': 'https://schema.org', '@type': 'Product', '@id': `${SITE_URL}/produkter/${product.id}`, name: product.name, description: product.description, model: product.model, ...(product.brand ? { brand: { '@type': 'Brand', name: product.brand } } : {}), category: category.name, additionalProperty: product.specifications.map(s => ({ '@type': 'PropertyValue', name: s.label, value: s.value })), ...(productImage ? { image: `${SITE_URL}${productImage}` } : {}), ...offers }];
  const verifiedDate = product.verifiedAt ? new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(product.verifiedAt)) : '4 november 2026';
  const sensorVariants = product.brand === 'Perific' ? PRODUCTS.filter(candidate => candidate.brand === 'Perific') : [];
  return <ClientLayout>
    {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
    <section className="pt-32 sm:pt-36 lg:pt-40 pb-12 sm:pb-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6">
      <Breadcrumbs items={[{ name: 'Produkter', href: '/produkter' }, { name: product.name, href: `/produkter/${product.id}` }]} />
      <div className="grid lg:grid-cols-2 lg:grid-rows-[auto_1fr] gap-y-7 lg:gap-x-16 items-start">
        <div className="lg:col-start-2 lg:row-start-1">
          <Link href={`/produkter?category=${product.category}#sortiment`} className="inline-flex min-h-11 text-sm font-semibold text-brand-green-interactive hover:underline">{category.name}{product.kind === 'paket' ? ' / Paket' : ''}</Link>
          <h1 className="font-[800] mt-2 mb-4">{product.name}</h1>
          <p className="text-lg text-slate-600 font-medium">{product.variant}</p>
        </div>
        <figure className="min-w-0 lg:col-start-1 lg:row-start-1 lg:row-span-2">
          <ProductVisual product={product} priority detail />
          <a href={product.sources[0].url} className="inline-flex gap-2 items-center min-h-11 mt-3 text-sm font-semibold text-brand-green-interactive underline underline-offset-4"><FileText aria-hidden="true" className="w-4 h-4" />Se produktunderlag</a>
        </figure>
        <div className="lg:col-start-2 lg:row-start-2">
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">{product.description}</p>
          {product.manufacturerWarranty && <a href="#garanti" className="inline-flex items-center gap-2 min-h-11 mb-4 text-sm font-semibold text-brand-green-interactive underline underline-offset-4"><ShieldCheck aria-hidden="true" className="w-5 h-5 shrink-0" />{product.manufacturerWarranty.summary}</a>}
          <ul className="flex flex-wrap gap-x-6 gap-y-3 border-y border-slate-200 py-5 mb-7">{product.features.map(feature => <li key={feature} className="text-sm font-semibold">{feature}</li>)}</ul>
          {price && <div className="mb-7"><p className="tabular-nums"><span className="text-3xl sm:text-4xl font-[800] tracking-tight">{formatSek(price)}</span> <span className="text-base text-slate-600">exkl. moms</span></p><p className="text-sm text-slate-600 leading-relaxed mt-2">Pris per {product.kind === 'paket' ? 'paket' : 'st'}. Frakt och installation tillkommer. Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar.</p></div>}
          {sensorVariants.length > 0 && <nav aria-label="Välj sensorvariant" className="mb-7"><p className="text-sm font-semibold mb-3">Strömsensorernas öppning</p><div className="flex flex-wrap gap-3">{sensorVariants.map(candidate => <Link key={candidate.id} href={`/produkter/${candidate.id}`} aria-current={candidate.id === product.id ? 'page' : undefined} className={`inline-flex min-h-12 items-center px-5 py-3 rounded-full text-sm font-semibold border ${candidate.id === product.id ? 'border-brand-green-interactive bg-[#f5f5f7] text-brand-green-interactive' : 'border-slate-300 hover:border-brand-green-interactive'}`}>{candidate.features[0]} sensorer</Link>)}</div></nav>}
          <form action="/kontakt#kontaktformular" method="get" className="rounded-[28px] bg-[#f5f5f7] p-6 sm:p-8">
            <input type="hidden" name="productId" value={product.id} />
            <label htmlFor="quantity" className="block text-sm font-semibold mb-3">Antal {product.kind === 'paket' ? 'paket' : 'produkter'}</label>
            <div className="flex gap-3 flex-col sm:flex-row"><input id="quantity" name="quantity" type="number" min="1" max="9999" step="1" defaultValue="1" required inputMode="numeric" autoComplete="off" className="w-full sm:w-24 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900" /><button className="btn btn-primary" type="submit">Begär offert</button></div>
            <p className="text-sm text-slate-600 leading-relaxed mt-5">En förfrågan är ingen beställning. Vi återkommer med produktval, omfattning, prisuppgifter och leveransvillkor.</p>
          </form>
        </div>
      </div>
      <nav aria-label="Produktinformation" className="flex flex-wrap gap-x-7 gap-y-1 border-b border-slate-200 mt-9 sm:mt-12 text-sm font-semibold">{[['Specifikationer','#specifikationer'],[product.kind === 'paket' ? 'Paketets innehåll' : 'Leveransomfattning','#omfattning'],['Produktunderlag','#produktunderlag'],...(product.manufacturerWarranty ? [['Tillverkargaranti','#garanti']] : [])].map(([label,href]) => <a key={href} href={href} className="inline-flex min-h-12 items-center text-slate-700 hover:text-brand-green-interactive hover:underline underline-offset-4">{label}</a>)}</nav>
    </div></section>
    <section className="pb-14 sm:pb-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20">
      <div id="specifikationer" className="scroll-mt-32"><h2 className="font-bold mb-7">Specifikationer</h2><dl>{product.specifications.map(spec => <div key={spec.label} className="grid grid-cols-2 gap-5 py-4 border-b border-slate-200 text-sm sm:text-base"><dt className="text-slate-600">{spec.label}</dt><dd className="font-semibold tabular-nums">{spec.value}</dd></div>)}</dl>{product.category === 'laddare' && <p className="text-sm text-slate-600 leading-relaxed mt-5">Angiven maximal laddeffekt är ett produktvärde. Faktisk effekt beror på fordon, elanslutning och konfiguration.</p>}</div>
      <div id="omfattning" className="scroll-mt-32 bg-slate-50 p-6 sm:p-9 rounded-[28px]"><h2 className="font-bold mb-6">{product.kind === 'paket' ? 'Paketets innehåll' : 'Leveransomfattning'}</h2><ul className="list-disc pl-5 space-y-3 text-slate-600 leading-relaxed">{product.includes.map(item => <li key={item}>{item}</li>)}</ul><h3 className="text-xl font-bold mt-8 mb-3">Kontrollera kombinationen</h3><p className="text-slate-600 leading-relaxed">{product.compatibility}</p></div>
    </div></section>
    {product.packageImage && <section className="pb-10 sm:pb-14"><div className="container mx-auto max-w-7xl px-4 sm:px-6">
      <figure className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
        <div className="relative h-64 w-64 sm:h-72 sm:w-72 shrink-0 rounded-2xl bg-slate-50"><Image src={product.packageImage.src} alt={product.packageImage.alt} fill sizes="288px" className="object-contain p-4" /></div>
        <figcaption><h2 className="text-xl font-bold">{product.packageImage.caption}</h2><p className="text-sm text-slate-600 mt-2">Produktbild: {product.packageImage.credit}.</p></figcaption>
      </figure>
    </div></section>}
    {product.mountingExample && <section className="pb-14 sm:pb-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6">
      <h2 className="font-bold mb-7">Monteringsexempel</h2>
      <figure className="max-w-2xl"><div className="relative aspect-square rounded-[28px] bg-white overflow-hidden"><Image src={product.mountingExample.src} alt={product.mountingExample.alt} fill sizes="(max-width: 767px) 95vw, 672px" className="object-contain p-6 sm:p-8" /></div><figcaption className="text-sm text-slate-600 leading-relaxed mt-3">{product.mountingExample.caption}</figcaption></figure>
    </div></section>}
    {product.manufacturerWarranty && <section id="garanti" aria-labelledby="garanti-rubrik" className="scroll-mt-32 pb-14 sm:pb-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-20">
      <div><h2 id="garanti-rubrik" className="font-bold mb-5">Tillverkargaranti</h2><p className="text-lg font-semibold mb-4">{product.manufacturerWarranty.summary}</p><p className="text-slate-600 leading-relaxed">{product.manufacturerWarranty.description}</p>{product.manufacturerWarranty.scopeNote && <p className="text-slate-600 leading-relaxed mt-4">{product.manufacturerWarranty.scopeNote}</p>}<a href={product.manufacturerWarranty.termsUrl} className="inline-flex items-center gap-2 min-h-11 mt-3 font-semibold text-brand-green-interactive underline underline-offset-4"><FileText aria-hidden="true" className="w-4 h-4 shrink-0" />{product.manufacturerWarranty.termsLabel}</a></div>
      <div className="bg-slate-50 p-6 sm:p-8 rounded-[1.5rem] self-start"><h3 className="text-xl font-bold mb-4">Vi hjälper er vidare</h3><p className="text-slate-600 leading-relaxed">Kontakta Clean Charge med ordernummer, serienummer och en felbeskrivning. Vi hjälper er vidare med tillverkaren eller leverantören. Retur behöver godkännas i förväg; eventuellt arbete och frakt bedöms enligt garantivillkoren.</p><Link href="/kontakt?arende=support#kontaktformular" className="inline-flex items-center min-h-11 mt-4 font-semibold text-brand-green-interactive underline underline-offset-4">Få hjälp med ett garantiärende</Link></div>
    </div></section>}
    <section id="produktunderlag" className="scroll-mt-32 bg-slate-50 py-14 sm:py-20"><div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-20">
      <div><h2 className="font-bold mb-5">Produktunderlag och källor</h2><ul className="space-y-2">{product.sources.map(source => <li key={source.url}><a href={source.url} className="inline-flex gap-3 items-center min-h-11 font-semibold text-brand-green-interactive underline underline-offset-4"><FileText aria-hidden="true" className="w-4 h-4 shrink-0" />{source.label}</a></li>)}</ul>{product.imageNote && <p className="text-sm text-slate-600 leading-relaxed mt-4">{product.imageNote}</p>}{product.imageCredit && <p className="text-sm text-slate-600 mt-3">Produktbild: {product.imageCredit}.</p>}{product.mountingExample && <p className="text-sm text-slate-600 mt-2">Monteringsexempel: {product.mountingExample.credit}.</p>}<p className="text-sm text-slate-500 mt-4">Produktuppgifter kontrollerade {verifiedDate}. Exakt variant och omfattning bekräftas i offert.</p></div>
      <div><h2 className="font-bold mb-5">Rätt utrustning.<br />Ett genomtänkt upplägg.</h2><p className="text-slate-600 leading-relaxed">Clean Charge hjälper er med produktval och betalhantering via Monta. Vi kontrollerar stöd för exakt laddarmodell och funktion. Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar.</p><div className="flex flex-wrap gap-6 mt-4"><Link href="/monta" className="inline-flex items-center min-h-11 text-brand-green-interactive font-semibold underline underline-offset-4">Betallösning med Monta</Link><Link href="/produkter" className="inline-flex items-center min-h-11 text-brand-green-interactive font-semibold underline underline-offset-4">Tillbaka till sortimentet</Link></div></div>
    </div></section>
  </ClientLayout>;
}
