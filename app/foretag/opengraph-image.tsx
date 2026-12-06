import { createOgImage, ogContentType, ogSize } from '@/lib/og-image';

export const alt = 'Laddbox för företag — utrustning och betalhantering via Monta';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return createOgImage({
    title: 'Laddbox för företag.',
    subtitle:
      'Utrustning för arbetsplatser, verksamhetsfordon och besökare.',
  });
}
