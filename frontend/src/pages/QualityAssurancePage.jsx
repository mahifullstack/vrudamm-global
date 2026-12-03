import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, Layers, PackageCheck, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function QualityAssurancePage() {
  return (
    <>
      <SeoHead
        title="Quality Assurance | Vrudamm Global"
        description="Discover Vrudamm Global’s quality assurance standards, raw material selection, moisture control, and hygienic export packaging."
        canonicalPath="/quality-assurance"
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Quality Assurance</span>
          </div>
          <h1>Uncompromising Focus on Purity, Moisture Control, and Traceability</h1>
          <p>
            Every stage of Vrudamm Global’s handling is structured to preserve natural flavor,
            visual cleanliness, and ambient shelf stability for international buyers.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Quality Philosophy</span>
            <h2>Built Around Buyer-Ready Consistency</h2>
            <p style={{ marginTop: 14 }}>
              Food manufacturers and seasoning blenders rely on predictable aroma, color, and
              moisture levels in every incoming batch. Our quality workflow concentrates on raw
              material screening, hygienic processing, careful sorting, and moisture-barrier
              export packaging.
            </p>
            <p style={{ marginTop: 12 }}>
              We do not use artificial colors or preservatives—delivering 100% pure dehydrated
              onion and garlic formats suited for clean-label food production.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-card)' }}>
              <img
                src="/images/quality-inspection.jpg"
                alt="Quality inspection of dehydrated onion and garlic flakes at Vrudamm Global"
                style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
            <div className="grid-2" style={{ gap: 18 }}>
              <div className="feature-card">
                <div className="feature-card-icon"><Eye size={20} /></div>
                <h3>Visual Sorting</h3>
                <p>Inspection to remove discolored pieces, husks, and foreign matter.</p>
              </div>
              <div className="feature-card">
                <div className="feature-card-icon"><ShieldCheck size={20} /></div>
                <h3>Moisture Discipline</h3>
                <p>Regulated drying targets to support crispness and free-flowing powder texture.</p>
              </div>
              <div className="feature-card">
                <div className="feature-card-icon"><Layers size={20} /></div>
                <h3>Sieve &amp; Grade Check</h3>
                <p>Consistent flake sizing and powder mesh grading aligned to buyer specs.</p>
              </div>
              <div className="feature-card">
                <div className="feature-card-icon"><PackageCheck size={20} /></div>
                <h3>Barrier Packing</h3>
                <p>Food-grade poly-lined bags and cartons sealed for ocean and air freight.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="section-header centered">
            <span className="eyebrow">AEO Q&amp;A</span>
            <h2>How Does Vrudamm Global Maintain Dehydrated Ingredient Quality?</h2>
          </div>
          <div className="feature-card">
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                'Raw Material Selection: Only sound, mature white onions and garlic cloves enter processing.',
                'Multi-Stage Cleaning: Thorough washing and outer skin removal prior to cutting.',
                'Controlled Dehydration: Regulated warm-air drying preserves volatile aromatics without scorching.',
                'Pre-Shipment Verification: Lot-level visual, aroma, and packaging integrity checks before container loading.',
              ].map((line) => (
                <li key={line} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} color="#173D32" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 24 }}>
              <Link to="/contact" className="btn btn-primary">
                Request Product Specifications <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

