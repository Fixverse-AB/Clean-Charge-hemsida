import type { Solution } from './types';
export { PRODUCTS } from './lib/catalog';

export const SOLUTIONS: Solution[] = [
  { title: 'Företag', description: 'Laddutrustning för arbetsplatser och verksamhetsfordon.', image: '/images/solutions/commercial.png', link: '/foretag' },
  { title: 'BRF och fastighetsbolag', description: 'Utrustning och betalhantering för boende och hyresgäster.', image: '/images/solutions/brf.png', link: '/fastighetsbolag' },
  { title: 'Samfälligheter', description: 'Laddutrustning för gemensamma parkeringar.', image: '/images/hero/juice-YX-BmnafcJE-unsplash.jpg', link: '/samfallighet' },
];
