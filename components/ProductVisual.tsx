import Image from 'next/image';
import type { Product } from '@/types';

export default function ProductVisual({ product, priority = false, detail = false, compact = false }: { product: Product; priority?: boolean; detail?: boolean; compact?: boolean }) {
  const image = product.image || product.modelImage?.src;
  const cableImage = product.category === 'laddkablar' && Boolean(image);
  const alt = product.image ? `${product.name}, ${product.variant}` : product.modelImage?.alt;
  return <div className={`relative ${cableImage ? 'aspect-[5/3]' : compact ? 'h-64 sm:h-72' : image ? (detail ? 'aspect-square' : 'aspect-[4/3]') : 'min-h-[200px] lg:min-h-[260px]'} rounded-[28px] ${cableImage || product.id === 'easee-charge-pro' ? 'bg-white' : 'bg-[#f5f5f7]'} overflow-hidden`}>
    {image ? <Image src={image} alt={alt || product.name} fill priority={priority} sizes={compact ? '(max-width: 767px) 95vw, 30vw' : detail ? '(max-width: 1023px) 95vw, 48vw' : '(max-width: 639px) 95vw, (max-width: 1023px) 45vw, 30vw'} className={cableImage ? 'object-cover object-center' : `object-contain ${product.brand === 'Zaptec' ? 'scale-[1.2]' : ''} ${compact ? 'p-4' : 'p-8 sm:p-10'}`} /> : <div className={`flex flex-col ${compact ? 'gap-3 p-6' : 'gap-8 p-7 sm:p-9'}`} aria-label={`${product.name}, ${product.variant}`}>
      <p className="text-sm font-semibold text-brand-green-interactive">{product.brand || 'Montage'}</p>
      <div><p className={`font-display ${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'} tracking-tight font-semibold text-slate-900 leading-tight`}>{product.model}</p><p className="mt-3 text-sm text-slate-600 leading-relaxed">{product.variant}</p>{!compact && <p className="text-xs text-slate-500 mt-5">Modell och utförande</p>}</div>
    </div>}
  </div>;
}
