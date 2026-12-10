'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ProductSpecCard from '@/components/ProductSpecCard';
import {
  ProductFormRow,
  ProductSpecMetric,
  resolveProductSpec,
} from '@/lib/productSpecs';

interface CategoryItem {
  id?: string;
  slug: string;
  name: string;
  description?: string;
}

interface ProductItem {
  id?: string;
  slug: string;
  name: string;
  category?: string;
  categorySlug?: string;
  shortDescription: string;
  description?: string;
  image: string;
  badge?: string;
  forms?: ProductFormRow[];
  fullForms?: ProductFormRow[];
  metrics?: ProductSpecMetric[];
  qualityGrades?: string[];
}

export default function ProductsCatalogClient({
  initialProducts,
  categories,
}: {
  initialProducts: ProductItem[];
  categories: CategoryItem[];
}) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const cat = new URLSearchParams(window.location.search).get('category');
    if (cat && categories.some((c) => c.slug === cat)) {
      setSelectedCategory(cat);
    }
  }, [categories]);

  const filteredProducts = useMemo(() => {
    let list = initialProducts;
    if (selectedCategory) {
      list = list.filter(
        (p) =>
          p.categorySlug === selectedCategory ||
          String(p.category || '').toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          String(p.name || '').toLowerCase().includes(q) ||
          String(p.category || '').toLowerCase().includes(q) ||
          String(p.shortDescription || '').toLowerCase().includes(q) ||
          String(p.description || '').toLowerCase().includes(q)
      );
    }
    return list;
  }, [initialProducts, selectedCategory, search]);

  const groupedSections = useMemo(() => {
    if (selectedCategory) {
      const cat = categories.find((c) => c.slug === selectedCategory);
      return [
        {
          slug: selectedCategory,
          name: cat?.name || filteredProducts[0]?.category || 'Products',
          items: filteredProducts,
        },
      ].filter((g) => g.items.length > 0);
    }

    const groups = categories
      .map((cat) => ({
        slug: cat.slug,
        name: cat.name,
        items: filteredProducts.filter(
          (p) =>
            p.categorySlug === cat.slug ||
            String(p.category || '').toLowerCase() === cat.name.toLowerCase()
        ),
      }))
      .filter((g) => g.items.length > 0);

    const assignedIds = new Set(groups.flatMap((g) => g.items.map((p) => p.id || p.slug)));
    const remaining = filteredProducts.filter((p) => !assignedIds.has(p.id || p.slug));
    if (remaining.length > 0) {
      groups.push({ slug: 'other', name: 'Other Products', items: remaining });
    }
    return groups;
  }, [categories, filteredProducts, selectedCategory]);

  return (
    <>
      <div className="catalog-toolbar">
        <div className="catalog-tabs" role="tablist" aria-label="Product categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === ''}
            className={`btn ${selectedCategory === '' ? 'btn-primary' : 'btn-outline'}`}
            style={{ padding: '9px 18px' }}
            onClick={() => setSelectedCategory('')}
          >
            All Products ({initialProducts.length})
          </button>
          {categories.map((cat) => {
            const count = initialProducts.filter(
              (p) =>
                p.categorySlug === cat.slug ||
                String(p.category || '').toLowerCase() === cat.name.toLowerCase()
            ).length;
            return (
              <button
                key={cat.id || cat.slug}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.slug}
                className={`btn ${selectedCategory === cat.slug ? 'btn-primary' : 'btn-outline'}`}
                style={{ padding: '9px 18px' }}
                onClick={() => setSelectedCategory(cat.slug)}
              >
                {cat.name} ({count})
              </button>
            );
          })}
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

      {filteredProducts.length === 0 ? (
        <div className="feature-card" style={{ textAlign: 'center' }}>
          <h3>No matching products found</h3>
          <p style={{ marginTop: 8 }}>
            Try clearing your search filter or contact our export desk for custom dehydrated
            requirements.
          </p>
        </div>
      ) : (
        <div className="catalog-sections">
          {groupedSections.map((group) => (
            <div key={group.slug} className="catalog-category-group">
              <div className="catalog-category-heading">
                <h2>{group.name}</h2>
                <span className="catalog-category-count">
                  {group.items.length} {group.items.length === 1 ? 'Product' : 'Products'}
                </span>
              </div>
              <div className="spec-cards-grid">
                {group.items.map((product) => {
                  const { spec, activeForm } = resolveProductSpec(product, true);
                  return (
                    <ProductSpecCard
                      key={product.id || product.slug}
                      spec={spec}
                      activeForm={activeForm}
                      detailsHref={`/products/${product.slug}`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
