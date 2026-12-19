import type { Metadata } from 'next';

export const DEFAULT_SITE_NAME = 'Ostrune';

export function getSiteName(): string {
  const name = process.env.NEXT_PUBLIC_SITE_NAME?.trim();
  return name && name.length > 0 ? name : DEFAULT_SITE_NAME;
}

export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://ostrune.netlify.app';
  return url.replace(/\/+$/, '');
}

export function getDefaultTagline(): string {
  return 'High-converting websites, mobile apps, and complete SEO, AEO & GEO search growth built for ambitious businesses worldwide. Any platform, sub-second speed, transparent pricing.';
}

export interface OgUrlOptions {
  title: string;
  description?: string;
  type?: string;
}

export function getOgImageUrl(opts: OgUrlOptions): string {
  const params = new URLSearchParams({
    title: opts.title,
    type: opts.type || 'website',
  });
  if (opts.description) params.set('description', opts.description);
  return `${getSiteUrl()}/og?${params.toString()}`;
}

export interface OgImageMeta {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export function ogImageEntry(opts: OgUrlOptions): OgImageMeta {
  return {
    url: getOgImageUrl(opts),
    width: 1200,
    height: 630,
    alt: opts.title,
  };
}

export function seoRobots(): NonNullable<Metadata['robots']> {
  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  };
}

// OpenGraph/summary card fallback (kept under twitter key for Next.js Metadata API compatibility without @ostrune Twitter account link)
export function twitterMeta(
  title: string,
  description: string,
  imageUrl: string
): NonNullable<Metadata['twitter']> {
  return {
    card: 'summary_large_image',
    title,
    description,
    images: [
      {
        url: imageUrl,
        alt: title,
      },
    ],
  };
}
