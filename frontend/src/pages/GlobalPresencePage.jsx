import { Link } from 'react-router-dom';
import { ArrowRight, FileCheck, Globe, Package, Ship } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import WorldMapVisual from '../components/WorldMapVisual';

export default function GlobalPresencePage() {
  return (
    <>
      <SeoHead
        title="Global Presence & Export Logistics | Vrudamm Global"
        description="Partner with Vrudamm Global for international B2B food ingredient supply, export-oriented packaging, and reliable buyer communication."
        canonicalPath="/global-presence"
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Global Presence</span>
          </div>
          <h1>Connecting Agricultural Origin to International Food Supply Chains</h1>
          <p>
            Export-oriented packaging, dry container loading discipline, and responsive B2B trade
            communication for global importers and food manufacturers.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', marginBottom: 40 }}>
            <WorldMapVisual />
            <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-card)' }}>
              <img
                src="/images/export-packaging.jpg"
                alt="Palletized export-ready multi-wall kraft bags and cartons by Vrudamm Global"
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
          </div>

          <div className="grid-4" style={{ marginTop: 40 }}>
            <div className="feature-card">
              <div className="feature-card-icon"><Package size={20} /></div>
              <h3>Export Packaging</h3>
              <p>Moisture-barrier inner poly liners inside durable outer sacks or cartons.</p>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon"><Ship size={20} /></div>
              <h3>Ocean &amp; Air Freight</h3>
              <p>Flexible coordination for containerized sea shipments and urgent air cargo.</p>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon"><FileCheck size={20} /></div>
              <h3>Trade Documentation</h3>
              <p>Clear commercial invoices, packing lists, and buyer-requested export paperwork.</p>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon"><Globe size={20} /></div>
              <h3>Buyer Communication</h3>
              <p>Dedicated export desk updates from order confirmation through port dispatch.</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 44 }}>
            <Link to="/contact" className="btn btn-primary">
              Discuss Your Destination Port &amp; Volume <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

