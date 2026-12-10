import type { MetadataRoute } from 'next';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { getSiteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await ensureInitialized();
  const siteUrl = getSiteUrl();
  const [products, blogs] = await Promise.all([
    Repositories.products.findAll({ isActive: true }),
    Repositories.blogs.findAll({ isPublished: true }),
  ]);

  const staticPaths = [
    '/',
    '/about',
    '/products',
    '/quality-assurance',
    '/our-process',
    '/global-presence',
    '/insights',
    '/faq',
    '/contact',
    '/privacy-policy',
    '/terms',
  ];

  return [
    ...staticPaths.map((p) => ({
      url: `${siteUrl}${p}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: p === '/' ? 1.0 : 0.8,
    })),
    ...products.map((p) => ({
      url: `${siteUrl}/products/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...blogs.map((b) => ({
      url: `${siteUrl}/insights/${b.slug}`,
      lastModified: b.updatedAt ? new Date(b.updatedAt) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}

