import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/SeoHead';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getCategories()
      .then((res) => setCategories(res.data || []))
      .catch((err) => {
        console.error('Failed to load categories:', err);
      });
  }, []);

  useEffect(() => {
    setLoading(true);
    setError('');
    const params = {};
    if (selectedCategory) params.category = selectedCategory;
    if (search.trim()) params.search = search.trim();

    api
      .getProducts(params)
      .then((res) => setProducts(res.data || []))
      .catch((err) => {
        setError(err.message || 'Unable to load products from the server.');
        setProducts([]);
      })
      .finally(() => setLoading(false));
  }, [selectedCategory, search]);

  return (
    <>
      <SeoHead
        title="Dehydrated Products | Vrudamm Global"
        description="Explore Vrudamm Global’s dehydrated product collection: Dehydrated Onion Flakes, Dehydrated Onion Powder, Dehydrated Garlic Flakes, and Dehydrated Garlic Powder."
        canonicalPath="/products"
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Products</span>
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
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
              marginBottom: 36,
              padding: 20,
              backgroundColor: 'var(--color-white)',
              border: '1px solid var(--color-border)',
              borderRadius: 8,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className={`btn ${selectedCategory === '' ? 'btn-primary' : 'btn-outline'}`}
                style={{ padding: '9px 18px' }}
                onClick={() => setSelectedCategory('')}
              >
                All Products
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id || cat.slug}
                  type="button"
                  className={`btn ${selectedCategory === cat.slug ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '9px 18px' }}
                  onClick={() => setSelectedCategory(cat.slug)}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div style={{ position: 'relative', minWidth: 260, flex: '0 1 320px' }}>
              <Search
                size={17}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)',
                }}
              />
              <input
                type="search"
                className="form-control"
                style={{ paddingLeft: 38 }}
                placeholder="Search onion flakes, garlic powder..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
            </div>
          </div>

          {loading ? (
            <p>Loading product catalog...</p>
          ) : error ? (
            <div className="feature-card" style={{ textAlign: 'center' }}>
              <h3>Unable to load products</h3>
              <p style={{ marginTop: 8 }}>{error}</p>
            </div>
          ) : products.length === 0 ? (
            <div className="feature-card" style={{ textAlign: 'center' }}>
              <h3>No matching products found</h3>
              <p style={{ marginTop: 8 }}>
                Try clearing your search filter or contact our export desk for custom dehydrated
                requirements.
              </p>
            </div>
          ) : (
            <div className="grid-4">
              {products.map((product) => (
                <ProductCard key={product.id || product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

