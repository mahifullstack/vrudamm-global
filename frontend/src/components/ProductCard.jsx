import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ProductCard({ product }) {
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
        <Link to={`/products/${product.slug}`} className="btn btn-outline">
          View Details <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}

