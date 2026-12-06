import { createOgImage, ogContentType, ogSize } from '@/lib/og-image';

export const alt = 'Laddbox Örebro — laddutrustning för organisationer';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return createOgImage({
    title: 'Laddbox Örebro.',
    subtitle:
      'Utrustning och betalhantering. Huvudkontor i Örebro, kunder i hela Sverige.',
  });
}
