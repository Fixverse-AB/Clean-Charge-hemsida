import { getAvailableProducts } from '@/lib/catalog';
import { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.cleancharge.se';

  // lastModified speglar när varje sidas innehåll senast ändrades på riktigt.
  // Statiska datum (inte new Date()) så signalen är stabil mellan deploys –
  // uppdatera datumet när sidans innehåll faktiskt ändras.
  const routes = [
    { url: '/', priority: 1.0, changeFrequency: 'weekly' as const, lastModified: '2026-11-06' },
    { url: '/brf', priority: 0.9, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    ...getAvailableProducts().map(product => ({ url: `/produkter/${product.id}`, priority: 0.8, changeFrequency: 'monthly' as const, lastModified: product.verifiedAt ?? (['zaptec-go', 'zaptec-pro-mid'].includes(product.id) ? '2026-11-06' : product.manufacturerWarranty ? '2026-11-05' : '2026-11-04') })),
    { url: '/foretag', priority: 0.9, changeFrequency: 'monthly' as const, lastModified: '2026-11-23' },
    { url: '/hela-sverige', priority: 0.9, changeFrequency: 'monthly' as const, lastModified: '2026-11-05' },
    { url: '/fastighetsbolag', priority: 0.9, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/fastighetsbolag/stockholm', priority: 0.85, changeFrequency: 'monthly' as const, lastModified: '2026-11-09' },
    { url: '/fastighetsbolag/goteborg', priority: 0.85, changeFrequency: 'monthly' as const, lastModified: '2026-11-05' },
    { url: '/fastighetsbolag/malmo', priority: 0.85, changeFrequency: 'monthly' as const, lastModified: '2026-11-05' },
    { url: '/dc-laddstation', priority: 0.85, changeFrequency: 'monthly' as const, lastModified: '2026-11-23' },
    { url: '/monta', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-11-23' },
    { url: '/laddbox-orebro', priority: 0.7, changeFrequency: 'monthly' as const, lastModified: '2026-11-05' },
    { url: '/kunskap', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/ratt-till-laddpunkt-brf', priority: 0.75, changeFrequency: 'monthly' as const, lastModified: '2026-11-09' },
    { url: '/laddbox-brf', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/projektexempel-brf-laddning', priority: 0.78, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/lastbalansering-laddbox', priority: 0.75, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/individuell-debitering-laddbox', priority: 0.75, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/ladda-bilen-bidrag', priority: 0.65, changeFrequency: 'monthly' as const, lastModified: '2026-11-23' },
    { url: '/samfallighet', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/vad-kostar-laddbox', priority: 0.65, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/basta-laddboxen', priority: 0.65, changeFrequency: 'monthly' as const, lastModified: '2026-11-23' },
    { url: '/produkter', priority: 0.8, changeFrequency: 'weekly' as const, lastModified: '2026-11-11' },
    { url: '/produkter/laddkablar', priority: 0.7, changeFrequency: 'monthly' as const, lastModified: '2026-11-09' },
    { url: '/privat', priority: 0.75, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/publik', priority: 0.75, changeFrequency: 'monthly' as const, lastModified: '2026-11-05' },
    { url: '/om-oss', priority: 0.65, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/kontakt', priority: 0.7, changeFrequency: 'monthly' as const, lastModified: '2026-11-04' },
    { url: '/support', priority: 0.6, changeFrequency: 'monthly' as const, lastModified: '2026-11-05' },
    { url: '/integritetspolicy', priority: 0.3, changeFrequency: 'yearly' as const, lastModified: '2026-11-04' },
    { url: '/villkor', priority: 0.3, changeFrequency: 'yearly' as const, lastModified: '2026-11-04' },
    { url: '/cookies', priority: 0.3, changeFrequency: 'yearly' as const, lastModified: '2026-06-19' },
  ];

  return routes.map(({ url, priority, changeFrequency, lastModified }) => ({
    url: `${baseUrl}${url}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
