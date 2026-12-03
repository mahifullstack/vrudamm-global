import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/SeoHead';

export function InsightsListPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getBlogs()
      .then((res) => setPosts(res.data || []))
      .catch((err) => {
        setError(err.message || 'Unable to load articles.');
        setPosts([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SeoHead
        title="Insights & Export Guides | Vrudamm Global"
        description="Industry insights, formulation guides, and export packaging best practices for dehydrated onion and garlic buyers."
        canonicalPath="/insights"
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Insights</span>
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
          {loading ? (
            <p>Loading articles...</p>
          ) : error ? (
            <div className="feature-card" style={{ textAlign: 'center' }}>
              <h3>Unable to load articles</h3>
              <p style={{ marginTop: 8 }}>{error}</p>
            </div>
          ) : (
            <div className="grid-3">
              {posts.map((post) => (
                <article className="product-card" key={post.id || post.slug}>
                  <div className="product-card-media">
                    <img src={post.image || '/images/hero-spices.jpg'} alt={post.title} loading="lazy" />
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
                    <Link to={`/insights/${post.slug}`} className="btn btn-outline">
                      Read Article <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function InsightDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .getBlogBySlug(slug)
      .then((res) => setPost(res.data))
      .catch((err) => {
        setError(err.message || 'Article not found.');
        setPost(null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="container"><p>Loading article...</p></div>
      </section>
    );
  }

    if (error || !post) {
      return (
        <section className="section" style={{ paddingTop: 140 }}>
          <div className="container">
            <h1>{error && !error.toLowerCase().includes('not found') ? 'Unable to Load Article' : 'Article Not Found'}</h1>
            {error && <p style={{ marginTop: 12 }}>{error}</p>}
            <Link to="/insights" className="btn btn-primary" style={{ marginTop: 16 }}>
              Back to Insights
            </Link>
          </div>
        </section>
      );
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
        <SeoHead
          title={`${post.title} | Vrudamm Global`}
          description={post.excerpt}
          canonicalPath={`/insights/${post.slug}`}
          ogImage={post.image || '/images/hero-spices.jpg'}
          schemaData={articleSchema}
        />

        <section className="page-hero">
          <div className="container page-hero-inner">
            <div className="breadcrumbs">
              <Link to="/">Home</Link> <span>/</span>
              <Link to="/insights">Insights</Link> <span>/</span>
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

            <div style={{ marginTop: 40, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
              <Link to="/insights" className="btn btn-outline">
                <ArrowLeft size={16} /> All Articles
              </Link>
              <Link to="/contact" className="btn btn-primary">
                Request a Product Quote <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

