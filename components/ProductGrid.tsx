import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS, quoteHref } from '@/lib/catalog';
import type { Product } from '@/types';

export default function ProductGrid({ products = PRODUCTS, limit }: { products?: Product[]; limit?: number }) {
  const visible = limit ? products.slice(0, limit) : products;
  return <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-8 lg:gap-x-10">
    {visible.map(product => {
      const charger = product.category === 'laddare';
      const image = product.image || product.modelImage?.src;
      const cableImage = product.category === 'laddkablar' && Boolean(image);
      return <article id={product.id} key={product.id} data-product-id={product.id} className={`scroll-mt-32 min-w-0 py-6 sm:py-7 ${charger ? 'flex flex-col' : 'md:col-span-2 xl:col-span-3 grid sm:grid-cols-[1.1fr_0.9fr] xl:grid-cols-[1.1fr_1fr_auto] gap-5 sm:gap-x-10 border-t border-slate-200'}`}>
        <div className="min-w-0">
          {(charger || image) && <>
            <div className={cableImage ? "relative aspect-[5/3] w-44 max-w-full mb-3 overflow-hidden bg-white" : charger ? "relative h-40 mb-3 overflow-hidden" : "relative h-28 w-36 max-w-full mb-3 overflow-hidden"}>{image ? <Image src={image} alt={product.image ? `${product.name}, ${product.variant}` : product.modelImage!.alt} fill sizes={cableImage ? "176px" : charger ? "(max-width: 767px) 90vw, (max-width: 1279px) 45vw, 30vw" : "144px"} className={cableImage ? 'object-cover object-center' : `object-contain ${product.brand === 'Zaptec' ? 'scale-[1.2]' : ''}`} /> : <div className="h-full flex flex-col justify-center bg-[#f5f5f7] rounded-[28px] px-7"><p className="text-sm text-slate-600 mb-2">{product.brand}</p><p className="font-display text-3xl font-medium">{product.model}</p><p className="text-sm text-slate-600 mt-2">{product.variant}</p></div>}</div>
          </>}
          <p className="text-xs sm:text-sm font-medium text-slate-600 mb-2">{product.brand || 'Montage'}{product.kind === 'paket' ? ' · Paket' : ''}</p>
          <h3 className="text-xl sm:text-2xl tracking-tight leading-tight"><Link href={`/produkter/${product.id}`} className="hover:text-brand-green-interactive">{product.name}</Link></h3>
          <p className="text-sm text-slate-600 leading-relaxed mt-2">{product.variant}</p>
        </div>
        <div className={`min-w-0 ${charger ? 'mt-5' : ''}`}><p className="text-sm text-slate-600 leading-relaxed max-w-lg">{product.description}</p><ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium mt-3">{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
        <div className={`${charger ? 'mt-auto pt-4' : 'sm:col-span-2 xl:col-span-1 xl:self-center xl:flex-col'} flex flex-wrap gap-x-6 gap-y-1 items-start`}>
          <Link href={`/produkter/${product.id}`} className="inline-flex min-h-11 items-center text-sm font-medium text-slate-900 underline underline-offset-4 hover:text-brand-green-interactive">Specifikationer</Link>
          <Link href={quoteHref(product.id)} aria-label={`Begär offert på ${product.name}`} className="inline-flex items-center min-h-11 text-sm font-semibold text-brand-green-interactive underline underline-offset-4 hover:text-[#00664c]">Begär offert</Link>
        </div>
      </article>;
    })}
  </div>;
}
