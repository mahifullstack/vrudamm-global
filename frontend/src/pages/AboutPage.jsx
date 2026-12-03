import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/SeoHead';

export default function AboutPage() {
  const [page, setPage] = useState(null);

  useEffect(() => {
    api
      .getPageContent('about')
      .then((res) => setPage(res.data))
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoHead
        title="About Us | Vrudamm Global"
        description="Learn about Vrudamm Global, our quality-focused agricultural sourcing, export-oriented packaging, and commitment to international food manufacturers."
        canonicalPath="/about"
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>About Us</span>
          </div>
          <h1>{page?.heroHeading || 'Crafted for Consistency. Structured for International Supply.'}</h1>
          <p>
            {page?.heroSubheading ||
              'Vrudamm Global focuses exclusively on delivering reliable dehydrated onion and garlic products with transparent communication and export-grade packaging.'}
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Our Story</span>
            <h2>A Focused B2B Partner in Dehydrated Allium Ingredients</h2>
            <p style={{ marginTop: 16 }}>
              {page?.sections?.story ||
                'Vrudamm Global was established with a clear purpose: to give international food manufacturers, seasoning companies, and wholesale importers a dependable, straightforward sourcing partner for dehydrated onion and garlic ingredients.'}
            </p>
            <p style={{ marginTop: 14 }}>
              Rather than overextending into unrelated commodities, we dedicate our attention to
              the agricultural selection, controlled dehydration, grading, and export-ready packing
              of white onion and garlic formats.
            </p>
          </div>
          <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid var(--color-border)' }}>
            <img
              src="/images/hero-spices.jpg"
              alt="Vrudamm Global dehydrated onion and garlic collection"
              style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid-3">
          <div className="feature-card">
            <div className="feature-card-icon"><Compass size={22} /></div>
            <h3>Our Mission</h3>
            <p>
              {page?.sections?.mission ||
                'To deliver pure, consistently processed dehydrated food ingredients backed by responsive communication, hygienic packaging, and disciplined export documentation.'}
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-card-icon"><Eye size={22} /></div>
            <h3>Our Vision</h3>
            <p>
              {page?.sections?.vision ||
                'To be recognized by global B2B food buyers as a trusted, transparent, and quality-driven export house for dehydrated agricultural ingredients.'}
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-card-icon"><ShieldCheck size={22} /></div>
            <h3>Our Commitment</h3>
            <p>
              Every buyer inquiry receives honest specifications, clear communication on packaging
              and lead times, and attentive support from sample stage to shipment.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-ivory" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <h2>Explore Our Core Dehydrated Portfolio</h2>
          <p style={{ margin: '14px auto 26px' }}>
            Review technical specifications, industrial applications, and packaging formats for our
            four flagship dehydrated onion and garlic products.
          </p>
          <Link to="/products" className="btn btn-primary">
            View All Products <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

