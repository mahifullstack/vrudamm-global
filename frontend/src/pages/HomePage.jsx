import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Factory,
  Globe,
  Layers,
  MessageSquare,
  PackageCheck,
  ShieldCheck,
  Sprout,
  Truck,
} from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/SeoHead';
import ProductCard from '../components/ProductCard';
import FaqAccordion from '../components/FaqAccordion';
import WorldMapVisual from '../components/WorldMapVisual';
import Reveal from '../components/Reveal';

const PROCESS_STEPS = [
  { num: '01', title: 'Raw Material Selection', desc: 'Careful sourcing of sound, mature white onion and garlic harvests.' },
  { num: '02', title: 'Cleaning', desc: 'Multi-stage washing, peeling, and foreign-matter removal.' },
  { num: '03', title: 'Cutting', desc: 'Precision slicing into uniform flakes or preparation for milling.' },
  { num: '04', title: 'Dehydration', desc: 'Temperature-controlled hot-air drying to preserve natural aroma.' },
  { num: '05', title: 'Quality Inspection', desc: 'Visual sorting, moisture verification, and sieve grading.' },
  { num: '06', title: 'Packaging', desc: 'Food-grade moisture-barrier inner liners in export cartons.' },
  { num: '07', title: 'Export', desc: 'Clean container loading and structured B2B trade documentation.' },
];

const INDUSTRIES = [
  { title: 'Food Manufacturers', desc: 'Ready meals, canned soups, sauces, and commercial culinary bases.' },
  { title: 'Seasoning Companies', desc: 'Compound spice blends, dry rubs, bouillons, and ethnic masalas.' },
  { title: 'Snack Manufacturers', desc: 'Extruded snacks, potato chips, savory biscuits, and nut coatings.' },
  { title: 'Food Processing Industries', desc: 'Industrial meat, plant-based protein, and dressing formulations.' },
  { title: 'Importers & Distributors', desc: 'Wholesale ingredient traders and private-label foodservice packers.' },
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [productsError, setProductsError] = useState('');
  const [faqs, setFaqs] = useState([]);
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    Promise.all([
      api.getProducts({ featured: 'true' }).catch((err) => {
        setProductsError(err.message || 'Unable to load products.');
        return { data: [] };
      }),
      api.getFaqs().catch(() => ({ data: [] })),
      api.getPageContent('home').catch(() => ({ data: null })),
    ]).then(([prodRes, faqRes, pageRes]) => {
      setProducts(prodRes.data || []);
      setFaqs((faqRes.data || []).slice(0, 5));
      setPageData(pageRes.data || null);
    });
  }, []);

  const faqSchema = faqs.length
    ? {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    }
    : null;

  return (
    <>
      <SeoHead
        title="Vrudamm Global | Premium Dehydrated Onion & Garlic Exporter"
        description="Naturally Sourced. Carefully Dehydrated. Globally Delivered. Vrudamm Global supplies export-grade dehydrated onion flakes, onion powder, garlic flakes, and garlic powder."
        canonicalPath="/"
        schemaData={faqSchema}
      />

      {/* A. Premium Hero Section */}
      <section className="hero">
        <img
          src="/images/hero-spices.jpg"
          alt="Dehydrated onion flakes, garlic flakes, onion powder and garlic powder by Vrudamm Global"
          className="hero-bg"
        />
        <div className="hero-overlay" />
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow hero-stagger-1">Vrudamm Global · Dehydrated Food Exports</span>
            <h1 className="hero-stagger-2">
              {pageData?.heroHeading ||
                'Naturally Sourced. Carefully Dehydrated. Globally Delivered.'}
            </h1>
            <p className="hero-stagger-3">
              {pageData?.heroSubheading ||
                'Vrudamm Global is a B2B international food export partner dedicated to supplying clean, consistent dehydrated onion and garlic ingredients to food manufacturers, seasoning blenders, and global importers.'}
            </p>
            <div className="hero-ctas hero-stagger-4">
              <Link to="/products" className="btn btn-gold">
                Explore Our Products <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn btn-outline-light">
                Request a Quote
              </Link>
            </div>
          </div>

          <div className="hero-showcase hero-stagger-3">
            <div className="hero-showcase-frame">
              <img
                src="/images/hero-spices.jpg"
                alt="Export-grade dehydrated onion flakes, garlic flakes, onion powder and garlic powder"
              />
            </div>
            <div className="hero-floating-badge">
              <strong>Dehydrated Allium Portfolio</strong>
              <span>100% Pure · Export-Oriented Packaging</span>
            </div>
          </div>
        </div>
        <div className="hero-scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </section>

      {/* Editorial Value Marquee */}
      <div className="editorial-marquee" aria-hidden="true">
        <div className="editorial-marquee-track">
          <span>100% Pure Allium Ingredients</span>
          <span>·</span>
          <span>Moisture-Barrier Export Packaging</span>
          <span>·</span>
          <span>Consistent Granulation &amp; Color</span>
          <span>·</span>
          <span>Clean-Label Dehydration</span>
          <span>·</span>
          <span>Dedicated B2B Export Desk</span>
          <span>·</span>
          <span>100% Pure Allium Ingredients</span>
          <span>·</span>
          <span>Moisture-Barrier Export Packaging</span>
          <span>·</span>
          <span>Consistent Granulation &amp; Color</span>
          <span>·</span>
          <span>Clean-Label Dehydration</span>
          <span>·</span>
          <span>Dedicated B2B Export Desk</span>
        </div>
      </div>

      {/* B. Trust & Business Highlights */}
      <section className="trust-strip" aria-label="Business Highlights">
        <div className="container grid-4">
          <div className="trust-item">
            <div className="trust-icon"><Sprout size={20} /></div>
            <div>
              <h3>Quality-Focused Sourcing</h3>
              <p>Selected fresh onion and garlic lots evaluated for soundness and pungency.</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon"><ShieldCheck size={20} /></div>
            <div>
              <h3>Consistent Product Standards</h3>
              <p>Disciplined dehydration and sorting for uniform color, aroma, and texture.</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon"><PackageCheck size={20} /></div>
            <div>
              <h3>Export-Oriented Packaging</h3>
              <p>Moisture-barrier inner liners engineered to protect cargo during transit.</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon"><MessageSquare size={20} /></div>
            <div>
              <h3>Reliable Buyer Communication</h3>
              <p>Clear specification sharing, responsive quoting, and structured dispatch updates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* C. About Vrudamm Global */}
      <section className="section section-ivory">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <Reveal variant="slide-left">
            <div>
              <span className="eyebrow">About Vrudamm Global</span>
              <h2>
                {pageData?.sections?.aboutTitle ||
                  'Rooted in Agricultural Integrity, Built for Global Trade'}
              </h2>
              <p style={{ marginTop: 18, fontSize: '1.03rem' }}>
                {pageData?.sections?.aboutBody ||
                  'At Vrudamm Global, we bridge dependable agricultural sourcing with disciplined dehydration and export execution. Every lot is selected, cleaned, dehydrated, and packed with the precision that international food processors and ingredient buyers expect.'}
              </p>
              <p style={{ marginTop: 14 }}>
                By focusing deeply on core dehydrated allium ingredients—onion flakes, onion powder,
                garlic flakes, and garlic powder—we maintain clarity, consistency, and attentive
                service for every commercial partner.
              </p>
              <div style={{ marginTop: 28 }}>
                <Link to="/about" className="btn btn-primary">
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal variant="slide-right" delay={120}>
            <div
              style={{
                borderRadius: 10,
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <img
                src="/images/quality-inspection.jpg"
                alt="Vrudamm Global food ingredient quality inspection and dehydrated onion flakes"
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* D. Our Product Collection */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-header centered">
              <span className="eyebrow">Dehydrated Products</span>
              <h2>Our Product Collection</h2>
              <p>
                Pure, export-grade dehydrated onion and garlic formats tailored for commercial food
                production, seasoning blends, and wholesale distribution.
              </p>
            </div>
          </Reveal>

          {productsError ? (
            <div className="feature-card" style={{ textAlign: 'center' }}>
              <h3>Unable to load product collection</h3>
              <p style={{ marginTop: 8 }}>{productsError}</p>
            </div>
          ) : (
            <div className="grid-4">
              {products.map((product, idx) => (
                <Reveal key={product.id || product.slug} delay={idx * 90}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* E. Why Choose Us */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Why Partner With Us</span>
            <h2>Why Global Buyers Choose Vrudamm Global</h2>
            <p>
              Built around the practical priorities of food procurement teams: dependable quality,
              transparent communication, and export-ready execution.
            </p>
          </div>
          <div className="grid-3">
            {[
              {
                icon: <Award size={22} />,
                title: 'Product Quality',
                desc: 'Clean visual appearance, natural pungency, and controlled low-moisture targets without artificial additives.',
              },
              {
                icon: <Layers size={22} />,
                title: 'Consistent Supply',
                desc: 'Structured procurement and batch planning aligned with recurring commercial manufacturing schedules.',
              },
              {
                icon: <Factory size={22} />,
                title: 'Careful Processing',
                desc: 'Hygienic washing, precision cutting, regulated hot-air dehydration, and thorough sorting.',
              },
              {
                icon: <PackageCheck size={22} />,
                title: 'Export-Focused Solutions',
                desc: 'Double-lined moisture-resistant packaging and clear documentation tailored for international freight.',
              },
              {
                icon: <MessageSquare size={22} />,
                title: 'Customer Support',
                desc: 'Direct, responsive B2B communication from initial sample inquiry through container dispatch.',
              },
              {
                icon: <CheckCircle2 size={22} />,
                title: 'Clean-Label Purity',
                desc: '100% pure dehydrated onion and garlic ingredients suited for modern clean-label formulations.',
              },
            ].map((item) => (
              <div className="feature-card" key={item.title}>
                <div className="feature-card-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Processing Journey */}
      <section className="section section-forest">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">From Harvest to Container</span>
            <h2>Our Processing Journey</h2>
            <p>
              Every shipment follows a disciplined seven-stage workflow designed to protect natural
              aroma, color, and shelf stability.
            </p>
          </div>
          <div className="process-timeline">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 70}>
                <div className="process-step">
                  <div className="process-step-num">{step.num}</div>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 34 }}>
            <Link to="/our-process" className="btn btn-gold">
              Explore Full Process <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* G. Industries We Serve */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">B2B Applications</span>
            <h2>Industries We Serve</h2>
            <p>
              Supplying dependable dehydrated allium ingredients across global food manufacturing and
              ingredient distribution channels.
            </p>
          </div>
          <div className="grid-5">
            {INDUSTRIES.map((ind) => (
              <div className="feature-card" key={ind.title} style={{ padding: 22 }}>
                <h3 style={{ fontSize: '1.18rem' }}>{ind.title}</h3>
                <p style={{ fontSize: '0.88rem' }}>{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Global Export Section */}
      <section className="section section-alt">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">International Trade</span>
            <h2>Structured for Global Export Readiness</h2>
            <p style={{ marginTop: 14 }}>
              Vrudamm Global coordinates export-ready packaging, pre-shipment inspection, and
              commercial documentation to support importers, food processors, and wholesale buyers
              across international shipping corridors.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 26 }}>
              <Link to="/global-presence" className="btn btn-primary">
                <Globe size={16} /> Global Presence
              </Link>
              <Link to="/contact" className="btn btn-outline">
                <Truck size={16} /> Discuss Logistics
              </Link>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <WorldMapVisual />
            <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-subtle)' }}>
              <img
                src="/images/export-packaging.jpg"
                alt="Export-ready multi-wall kraft bags and palletized cartons by Vrudamm Global"
                style={{ width: '100%', aspectRatio: '16 / 7', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* I. FAQ Section */}
      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 880 }}>
          <div className="section-header centered">
            <span className="eyebrow">Buyer Questions</span>
            <h2>Frequently Asked Questions</h2>
            <p>Direct answers on our dehydrated products, export packaging, and ordering workflow.</p>
          </div>
          <FaqAccordion faqs={faqs} />
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link to="/faq" className="btn btn-outline">
              View All FAQs <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* J. Strong Inquiry CTA */}
      <section className="section section-forest" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Start a B2B Conversation
          </span>
          <h2>Ready to Source Export-Grade Dehydrated Onion &amp; Garlic?</h2>
          <p style={{ margin: '16px auto 30px' }}>
            Request product specifications, packaging details, or a tailored bulk quotation from the
            Vrudamm Global export desk.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold">
              Request a Quote <ArrowRight size={17} />
            </Link>
            <Link to="/products" className="btn btn-outline-light">
              View Product Catalog
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

