import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { buildPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const revalidate = 60;

export async function generateMetadata() {
  return buildPageMetadata({
    canonicalPath: '/insights',
    title: 'Insights & Export Guides | Vrudamm Global',
    description:
      'Industry insights, formulation guides, and export packaging best practices for dehydrated onion and garlic buyers.',
  });
}

export default async function InsightsListPage() {
  await ensureInitialized();
  const posts = await Repositories.blogs.findAll({ isPublished: true }, { createdAt: -1 });

  return (
    <>
      <JsonLd />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> <span>/</span> <span>Insights</span>
          </div>
          <h1>Insights &amp; Export Guides</h1>
          <p>
            Practical perspectives on dehydrated allium formulation, moisture-barrier export
            packaging, and B2B ingredient sourcing.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <div className="grid-3">
            {posts.map((post) => (
              <article className="product-card" key={post.id || post.slug}>
                <div className="product-card-media">
                  <img
                    src={post.image || '/images/hero-spices.jpg'}
                    alt={post.title}
                    loading="lazy"
                  />
                  <span className="product-card-badge">{post.category}</span>
                </div>
                <div className="product-card-body">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.8rem',
                      color: 'var(--color-text-muted)',
                      marginBottom: 8,
                    }}
                  >
                    <Clock size={14} /> <span>{post.readTime || '4 min read'}</span>
                  </div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: 10 }}>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <Link href={`/insights/${post.slug}`} className="btn btn-outline">
                    Read Article <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

