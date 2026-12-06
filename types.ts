export type ProductCategory = 'laddare' | 'lastbalansering' | 'montage' | 'laddkablar' | 'tillbehor';
export interface Product {
  id: string;
  name: string;
  brand: string;
  model: string;
  variant: string;
  kind: 'produkt' | 'paket';
  category: ProductCategory;
  description: string;
  features: string[];
  image?: string;
  imageCredit?: string;
  imageNote?: string;
  /** Family illustration only; never an exact SKU image or Product JSON-LD image. */
  modelImage?: { src: string; alt: string };
  packageImage?: { src: string; alt: string; caption: string; credit: string };
  mountingExample?: { src: string; alt: string; caption: string; credit: string };
  manufacturerWarranty?: { years: number; summary: string; description: string; scopeNote?: string; termsUrl: string; termsLabel: string };
  specifications: { label: string; value: string }[];
  includes: string[];
  compatibility: string;
  sources: { label: string; url: string }[];
  verifiedAt?: string;
}
export interface Solution {
  title: string;
  description: string;
  image: string;
  link: string;
}
