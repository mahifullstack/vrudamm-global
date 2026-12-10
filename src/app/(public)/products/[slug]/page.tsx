import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, Package, ThermometerSun } from 'lucide-react';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import InquiryForm from '@/components/InquiryForm';
import ProductSpecCard from '@/components/ProductSpecCard';
import { resolveProductSpec } from '@/lib/productSpecs';

export const revalidate = 60;

const LEGACY_SLUG_MAP: Record<string, string> = {
  'dehydrated-onion-flakes': 'dehydrated-white-onion-flakes',
  'dehydrated-onion-powder': 'dehydrated-white-onion-powder',
};

function resolveSlug(slug: string): string {
  return LEGACY_SLUG_MAP[slug] || slug;
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  await ensureInitialized();
  const slug = resolveSlug(params.slug);
  const product = await Repositories.products.findOne({
    slug,
    isActive: true,
  });
  if (!product) {
    return { title: 'Product Not Found | Vrudamm Global' };
  }
  return buildPageMetadata({
    canonicalPath: `/products/${product.slug}`,
    title: product.seoTitle || `${product.name} | Vrudamm Global`,
    description: product.seoDescription || product.shortDescription,
    ogImage: product.image || '/images/hero-spices.jpg',
  });
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  await ensureInitialized();
  const slug = resolveSlug(params.slug);
  const [product, allProducts] = await Promise.all([
    Repositories.products.findOne({ slug, isActive: true }),
    Repositories.products.findAll({ isActive: true }, { createdAt: 1 }),
  ]);

  if (!product) {
    return notFound();
  }

  const { spec, activeForm } = resolveProductSpec(
    {
      slug: product.slug,
      name: product.name,
      image: product.image,
      categorySlug: product.categorySlug,
      badge: product.badge,
      forms: product.forms,
      fullForms: product.fullForms,
      metrics: product.metrics,
      qualityGrades: product.qualityGrades,
    },
    false
  );

  const origin = getSiteUrl();
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    category: product.category,
    brand: { '@type': 'Brand', name: 'Vrudamm Global' },
    image: `${origin}${product.image}`,
  };

  return (
    <>
      <JsonLd schemaData={productSchema} />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> <span>/</span>
            <Link href="/products">Products</Link> <span>/</span>
            <span>{product.name}</span>
          </div>
          <h1>{product.name}</h1>
          <p>{product.shortDescription}</p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <div
              style={{
                borderRadius: 10,
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-card)',
                backgroundColor: '#fff',
              }}
            >
              <img
                src={product.image}
                alt={`${product.name} — Vrudamm Global`}
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
              />
            </div>

            <div className="feature-card" style={{ marginTop: 28 }}>
              <h3>Product Overview</h3>
              <p style={{ marginTop: 10 }}>{product.description}</p>
            </div>

            {Array.isArray(product.applications) && product.applications.length > 0 && (
              <div className="feature-card" style={{ marginTop: 22 }}>
                <h3>Key Food &amp; Industrial Applications</h3>
                <ul
                  style={{
                    listStyle: 'none',
                    marginTop: 14,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  {product.applications.map((appItem: string, idx: number) => (
                    <li
                      key={idx}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.94rem' }}
                    >
                      <Check size={17} color="#657C50" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{appItem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <ProductSpecCard
              spec={spec}
              activeForm={activeForm}
              hideMedia
              enquiryHref="#product-quote-form"
            />

            <div className="feature-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <Package size={20} color="#173D32" />
                <h3 style={{ margin: 0 }}>Packaging Information</h3>
              </div>
              <p>{product.packagingInfo}</p>
            </div>

            <div className="feature-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <ThermometerSun size={20} color="#173D32" />
                <h3 style={{ margin: 0 }}>Storage Guidelines</h3>
              </div>
              <p>{product.storageInfo}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="product-quote-form" className="section section-alt">
        <div className="container" style={{ maxWidth: 820 }}>
          <InquiryForm
            defaultProduct={product.name}
            productSlug={product.slug}
            sourcePage={`product:${product.slug}`}
            heading={`Request a Quote — ${product.name}`}
            initialProducts={allProducts.map((p) => ({
              id: p.id,
              slug: p.slug,
              name: p.name,
            }))}
          />
        </div>
      </section>
    </>
  );
}

