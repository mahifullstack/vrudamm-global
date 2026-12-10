import type { Metadata } from 'next';
import { ensureInitialized } from './init';
import { Repositories } from './models/repository';

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    'https://vrudamm-global.vercel.app'
  ).replace(/\/+$/, '');
}

export async function buildPageMetadata({
  canonicalPath,
  title,
  description,
  keywords,
  ogImage = '/images/hero-spices.jpg',
}: {
  canonicalPath: string;
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
}): Promise<Metadata> {
  await ensureInitialized();
  const seo = await Repositories.seo.findOne({ pagePath: canonicalPath }).catch(() => null);

  const finalTitle = seo?.title || title;
  const finalDesc = seo?.description || description;
  const finalKeywords = seo?.keywords || keywords;
  const origin = getSiteUrl();
  const canonicalUrl = `${origin}${canonicalPath}`;

  return {
    title: finalTitle,
    description: finalDesc,
    ...(finalKeywords ? { keywords: finalKeywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      siteName: 'Vrudamm Global',
      title: seo?.ogTitle || finalTitle,
      description: seo?.ogDescription || finalDesc,
      url: canonicalUrl,
      images: [{ url: `${origin}${ogImage}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.ogTitle || finalTitle,
      description: seo?.ogDescription || finalDesc,
      images: [`${origin}${ogImage}`],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Vrudamm Global',
    url: getSiteUrl(),
    description:
      'B2B food export company specializing in dehydrated onion flakes, dehydrated onion powder, dehydrated garlic flakes, and dehydrated garlic powder.',
    email: 'exports@vrudammglobal.com',
  };
}
