import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS, quoteHref } from '@/lib/catalog';
import type { Product } from '@/types';
import { formatSek, productPrice } from '@/lib/prices';

export default function ProductGrid({ products = PRODUCTS, limit }: { products?: Product[]; limit?: number }) {
  const visible = limit ? products.slice(0, limit) : products;
  return <div className="grid grid-cols-2 xl:grid-cols-3 gap-x-3 sm:gap-x-8 lg:gap-x-10">
    {visible.map(product => {
      const charger = product.category === 'laddare';
      const image = product.image || product.modelImage?.src;
      const cableImage = product.category === 'laddkablar' && Boolean(image);
      return <article id={product.id} key={product.id} data-product-id={product.id} className={`scroll-mt-32 min-w-0 py-6 sm:py-7 ${charger ? 'group relative flex flex-col' : 'col-span-2 xl:col-span-3 grid sm:grid-cols-[1.1fr_0.9fr] xl:grid-cols-[1.1fr_1fr_auto] gap-5 sm:gap-x-10 border-t border-slate-200'}`}>
        <div className="min-w-0">
          {(charger || image) && <>
            <div className={cableImage ? "relative aspect-[5/3] w-44 max-w-full mb-3 overflow-hidden bg-white" : charger ? "relative aspect-[4/3] mb-3 overflow-hidden rounded-[20px] bg-[#f5f5f7]" : "relative h-28 w-36 max-w-full mb-3 overflow-hidden"}>{image ? <Image src={image} alt={product.image ? `${product.name}, ${product.variant}` : product.modelImage!.alt} fill sizes={cableImage ? "176px" : charger ? "(max-width: 1279px) 45vw, 30vw" : "144px"} className={cableImage ? 'object-cover object-center' : charger ? 'object-contain p-[12%]' : 'object-contain'} /> : <div className="h-full flex flex-col justify-center bg-[#f5f5f7] rounded-[28px] px-7"><p className="text-sm text-slate-600 mb-2">{product.brand}</p><p className="font-display text-3xl font-medium">{product.model}</p><p className="text-sm text-slate-600 mt-2">{product.variant}</p></div>}</div>
          </>}
          <p className="text-xs sm:text-sm font-medium text-slate-600 mb-2">{product.brand || 'Montage'}{product.kind === 'paket' ? ' · Paket' : ''}</p>
          <h3 className="text-base sm:text-2xl tracking-tight leading-tight"><Link href={`/produkter/${product.id}`} className={`group-hover:text-brand-green-interactive ${charger ? 'after:absolute after:inset-0' : 'inline-flex min-h-11 items-center'}`}>{product.name}</Link></h3>
          <p className="text-sm text-slate-600 leading-relaxed mt-2">{product.variant}</p>
          {productPrice(product.id) && <p className="mt-2 text-sm sm:text-base font-semibold tabular-nums">{formatSek(productPrice(product.id)!)} <span className="font-normal text-slate-600">exkl. moms</span></p>}
        </div>
        <div className={`min-w-0 ${charger ? 'mt-5 hidden sm:block' : ''}`}><p className="text-sm text-slate-600 leading-relaxed max-w-lg">{product.description}</p><ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium mt-3">{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
        <div className={`${charger ? 'relative z-10 mt-auto pt-2 sm:pt-4' : 'sm:col-span-2 xl:col-span-1 xl:self-center xl:flex-col'} flex flex-wrap gap-x-6 gap-y-1 items-start`}>
          <Link href={`/produkter/${product.id}`} className={`${charger ? 'hidden sm:inline-flex' : 'inline-flex'} min-h-11 items-center text-sm font-medium text-slate-900 underline underline-offset-4 hover:text-brand-green-interactive`}>Specifikationer</Link>
          <Link href={quoteHref(product.id)} aria-label={`Begär offert på ${product.name}`} className="inline-flex items-center min-h-11 text-sm font-semibold text-brand-green-interactive underline underline-offset-4 hover:text-[#00664c]">Begär offert</Link>
        </div>
      </article>;
    })}
  </div>;
}
