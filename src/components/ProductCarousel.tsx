'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard, { ProductItem } from '@/components/ProductCard';

interface ProductCarouselProps {
  products: ProductItem[];
}

const FILTER_TABS = [
  { slug: '', label: 'All Products' },
  { slug: 'dehydrated-onion', label: 'Dehydrated Onion' },
  { slug: 'dehydrated-garlic', label: 'Dehydrated Garlic' },
];

export default function ProductCarousel({ products }: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

  const visibleProducts = useMemo(() => {
    if (!selectedCategory) return products;
    return products.filter(
      (p) =>
        p.categorySlug === selectedCategory ||
        String(p.category || '')
          .toLowerCase()
          .replace(/\s+/g, '-') === selectedCategory
    );
  }, [products, selectedCategory]);

  const updateMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const width = window.innerWidth;
    const count = width <= 560 ? 1 : width <= 1080 ? 2 : 4;
    setVisibleCount(count);

    const firstSlide = track.querySelector<HTMLElement>('.product-carousel-slide');
    if (!firstSlide) return;

    const slideWidth = firstSlide.offsetWidth + 24;
    if (slideWidth > 0) {
      const idx = Math.round(track.scrollLeft / slideWidth);
      const maxIndex = Math.max(0, visibleProducts.length - count);
      setActiveIndex(Math.min(Math.max(0, idx), maxIndex));
    }
  }, [visibleProducts.length]);

  useEffect(() => {
    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    return () => window.removeEventListener('resize', updateMetrics);
  }, [updateMetrics]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  const maxIndex = Math.max(0, visibleProducts.length - visibleCount);

  const scrollToIndex = (nextIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const firstSlide = track.querySelector<HTMLElement>('.product-carousel-slide');
    if (!firstSlide) return;

    let target = nextIndex;
    if (target < 0) target = maxIndex;
    if (target > maxIndex) target = 0;

    const step = firstSlide.offsetWidth + 24;
    track.scrollTo({
      left: target * step,
      behavior: 'smooth',
    });
    setActiveIndex(target);
  };

  return (
    <div>
      <div className="product-filter-pills" role="tablist" aria-label="Filter products by category">
        {FILTER_TABS.map((tab) => {
          const count =
            tab.slug === ''
              ? products.length
              : products.filter(
                (p) =>
                  p.categorySlug === tab.slug ||
                  String(p.category || '')
                    .toLowerCase()
                    .replace(/\s+/g, '-') === tab.slug
              ).length;

          return (
            <button
              key={tab.slug || 'all'}
              type="button"
              role="tab"
              aria-selected={selectedCategory === tab.slug}
              className={`btn ${selectedCategory === tab.slug ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '9px 20px' }}
              onClick={() => handleCategoryChange(tab.slug)}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      <div
        className="product-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Our Product Collection"
      >
        {maxIndex > 0 && (
          <button
            type="button"
            className="product-carousel-arrow product-carousel-arrow-prev"
            onClick={() => scrollToIndex(activeIndex - 1)}
            aria-label="Previous products"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        <div ref={trackRef} className="product-carousel-track" onScroll={updateMetrics}>
          {visibleProducts.map((product) => (
            <div key={product.id || product.slug} className="product-carousel-slide">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {maxIndex > 0 && (
          <button
            type="button"
            className="product-carousel-arrow product-carousel-arrow-next"
            onClick={() => scrollToIndex(activeIndex + 1)}
            aria-label="Next products"
          >
            <ChevronRight size={22} />
          </button>
        )}

        {maxIndex > 0 && (
          <div className="product-carousel-dots" role="tablist" aria-label="Product slide indicators">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show products starting at item ${idx + 1}`}
                className={`product-carousel-dot ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => scrollToIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
