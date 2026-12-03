import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Package, Shield, ThermometerSun } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/SeoHead';
import InquiryForm from '../components/InquiryForm';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .getProductBySlug(slug)
      .then((res) => setProduct(res.data))
      .catch((err) => setError(err.message || 'Product not found.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="container">
          <p>Loading product details...</p>
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="container">
          <h1>Product Not Found</h1>
          <p style={{ margin: '12px 0 24px' }}>
            The requested product could not be located in our catalog.
          </p>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    category: product.category,
    brand: { '@type': 'Brand', name: 'Vrudamm Global' },
    image: `${window.location.origin}${product.image}`,
  };

  return (
    <>
      <SeoHead
        title={product.seoTitle || `${product.name} | Vrudamm Global`}
        description={product.seoDescription || product.shortDescription}
        canonicalPath={`/products/${product.slug}`}
        ogImage={product.image}
        schemaData={productSchema}
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span>
            <Link to="/products">Products</Link> <span>/</span>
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

            {product.applications && product.applications.length > 0 && (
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
                  {product.applications.map((appItem, idx) => (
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
            {product.specifications && product.specifications.length > 0 && (
              <div>
                <h2 style={{ fontSize: '1.75rem', marginBottom: 14 }}>Available Specifications</h2>
                <table className="spec-table">
                  <tbody>
                    {product.specifications.map((spec, idx) => (
                      <tr key={idx}>
                        <th>{spec.label}</th>
                        <td>{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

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

            <a href="#product-quote-form" className="btn btn-gold" style={{ width: '100%' }}>
              <Shield size={17} /> Request a Quote for {product.name}
            </a>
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
          />
        </div>
      </section>
    </>
  );
}

