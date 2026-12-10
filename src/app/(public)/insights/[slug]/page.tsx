import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { buildPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  await ensureInitialized();
  const post = await Repositories.blogs.findOne({
    slug: params.slug,
    isPublished: true,
  });
  if (!post) {
    return { title: 'Article Not Found | Vrudamm Global' };
  }
  return buildPageMetadata({
    canonicalPath: `/insights/${post.slug}`,
    title: `${post.title} | Vrudamm Global`,
    description: post.excerpt,
    ogImage: post.image || '/images/hero-spices.jpg',
  });
}

export default async function InsightDetailPage({ params }: { params: { slug: string } }) {
  await ensureInitialized();
  const post = await Repositories.blogs.findOne({
    slug: params.slug,
    isPublished: true,
  });

  if (!post) {
    return notFound();
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: { '@type': 'Organization', name: 'Vrudamm Global' },
  };

  return (
    <>
      <JsonLd schemaData={articleSchema} />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> <span>/</span>
            <Link href="/insights">Insights</Link> <span>/</span>
            <span>{post.category}</span>
          </div>
          <h1>{post.title}</h1>
          <p>{post.author} · {post.readTime}</p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 820 }}>
          <img
            src={post.image || '/images/hero-spices.jpg'}
            alt={post.title}
            style={{
              width: '100%',
              aspectRatio: '16 / 9',
              objectFit: 'cover',
              borderRadius: 10,
              marginBottom: 32,
              border: '1px solid var(--color-border)',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontSize: '1.04rem' }}>
            {String(post.content || '')
              .split('\n\n')
              .map((para, idx) => (
                <p key={idx} style={{ color: 'var(--color-text)' }}>
                  {para}
                </p>
              ))}
          </div>

          <div style={{ marginTop: 40, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link href="/insights" className="btn btn-outline">
              <ArrowLeft size={16} /> All Insights
            </Link>
            <Link href="/contact" className="btn btn-primary">
              Request Export Quotation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

