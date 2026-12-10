import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface ProductItem {
  id?: string;
  slug: string;
  name: string;
  category?: string;
  categorySlug?: string;
  shortDescription: string;
  image: string;
}

export default function ProductCard({ product }: { product: ProductItem }) {
  return (
    <article className="product-card">
      <div className="product-card-media">
        <img
          src={product.image}
          alt={`${product.name} — Vrudamm Global export-grade dehydrated ingredient`}
          loading="lazy"
        />
        <span className="product-card-badge">{product.category || 'Dehydrated Products'}</span>
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p>{product.shortDescription}</p>
        <Link href={`/products/${product.slug}`} className="btn btn-outline">
          View Details <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
