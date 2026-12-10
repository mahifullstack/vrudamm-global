import Link from 'next/link';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { buildPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import ProductsCatalogClient from '@/components/ProductsCatalogClient';

export const revalidate = 60;

export async function generateMetadata() {
  return buildPageMetadata({
    canonicalPath: '/products',
    title: 'Dehydrated Products | Vrudamm Global',
    description:
      'Explore Vrudamm Global’s dehydrated product collection: White Onion Powder, Pink Onion Powder, Red Onion Powder, White Onion Flakes, Red Onion Flakes, Garlic Powder, and Garlic Flakes.',
  });
}

export default async function ProductsPage() {
  await ensureInitialized();
  const [products, categories] = await Promise.all([
    Repositories.products.findAll({ isActive: true }, { createdAt: 1 }),
    Repositories.categories.findAll({ isActive: true }, { createdAt: 1 }),
  ]);

  return (
    <>
      <JsonLd />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> <span>/</span> <span>Products</span>
          </div>
          <h1>Dehydrated Products</h1>
          <p>
            Export-grade dehydrated onion and garlic ingredients processed for consistent flavor,
            clean appearance, and reliable commercial performance.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <ProductsCatalogClient
            initialProducts={products.map((p) => ({
              id: p.id,
              slug: p.slug,
              name: p.name,
              category: p.category,
              categorySlug: p.categorySlug,
              shortDescription: p.shortDescription,
              description: p.description,
              image: p.image,
              badge: p.badge,
              forms: p.forms,
              fullForms: p.fullForms,
              metrics: p.metrics,
              qualityGrades: p.qualityGrades,
            }))}
            categories={categories.map((c) => ({
              id: c.id,
              slug: c.slug,
              name: c.name,
            }))}
          />
        </div>
      </section>
    </>
  );
}

