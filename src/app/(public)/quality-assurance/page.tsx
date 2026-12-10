import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  FileCheck2,
  FlaskConical,
  Layers,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { buildPageMetadata } from '@/lib/seo';
import { DEFAULT_QUALITY_LABS, QualityLabItem } from '@/lib/productSpecs';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';

export const revalidate = 60;

export async function generateMetadata() {
  return buildPageMetadata({
    canonicalPath: '/quality-assurance',
    title: 'Quality Assurance & Lab Testing | Vrudamm Global',
    description:
      'Discover Vrudamm Global’s quality assurance standards, Certificate of Analysis (COA), laboratory analytical & microbiological testing, moisture control, and hygienic export packaging.',
  });
}

export default async function QualityAssurancePage() {
  await ensureInitialized();
  const pageData = await Repositories.pages.findOne({ pageKey: 'quality' });
  const sec = pageData?.sections || {};

  const coaImage = sec.coaImage || '/images/quality/certificate-of-analysis.png';
  const inspectionImage = sec.inspectionImage || '/images/quality-inspection.jpg';
  const labTests: QualityLabItem[] =
    Array.isArray(sec.labTests) && sec.labTests.length > 0 ? sec.labTests : DEFAULT_QUALITY_LABS;

  return (
    <>
      <JsonLd />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> <span>/</span> <span>Quality Assurance</span>
          </div>
          <h1>
            {pageData?.heroHeading ||
              'Uncompromising Focus on Purity, Moisture Control, and Traceability'}
          </h1>
          <p>
            {pageData?.heroSubheading ||
              'Every stage of Vrudamm Global’s handling is structured to preserve natural flavor, visual cleanliness, and ambient shelf stability for international buyers.'}
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Quality Philosophy</span>
            <h2>{sec.philosophyTitle || 'Built Around Buyer-Ready Consistency'}</h2>
            <p style={{ marginTop: 14 }}>
              {sec.philosophyBody ||
                'Food manufacturers and seasoning blenders rely on predictable aroma, color, and moisture levels in every incoming batch. Our quality workflow concentrates on raw material screening, hygienic processing, careful sorting, and moisture-barrier export packaging.'}
            </p>
            <p style={{ marginTop: 12 }}>
              We do not use artificial colors or preservatives—delivering 100% pure dehydrated
              onion and garlic formats suited for clean-label food production.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                borderRadius: 10,
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <img
                src={inspectionImage}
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

      {/* Certificate of Analysis (COA) & Laboratory Testing */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-header centered">
              <span className="eyebrow">Batch Verification &amp; Lab Reports</span>
              <h2>{sec.coaHeading || 'Certificate of Analysis (COA) & Laboratory Testing'}</h2>
              <p>
                {sec.coaSubtitle ||
                  'Every export lot is evaluated against physical, chemical, and microbiological benchmarks—backed by a batch-wise Certificate of Analysis upon buyer request.'}
              </p>
            </div>
          </Reveal>

          <div className="quality-coa-grid">
            <Reveal variant="slide-left">
              <div className="coa-showcase-card">
                <div className="coa-frame">
                  <img
                    src={coaImage}
                    alt="Vrudamm Global Certificate of Analysis (COA) specimen report"
                    loading="lazy"
                  />
                </div>
                <div className="coa-footer">
                  <div>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <FileCheck2 size={19} color="#173D32" />
                      Specimen Certificate of Analysis
                    </h3>
                    <p>Lot-level physical, chemical &amp; microbiological verification report.</p>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <a
                      href={coaImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                      style={{ padding: '9px 16px', fontSize: '0.84rem' }}
                    >
                      View Full COA <ExternalLink size={14} />
                    </a>
                    <Link
                      href="/contact"
                      className="btn btn-primary"
                      style={{ padding: '9px 16px', fontSize: '0.84rem' }}
                    >
                      Request Batch COA
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal variant="slide-right" delay={100}>
              <div className="lab-testing-stack">
                {labTests.map((lab, idx) => (
                  <article className="lab-photo-card" key={`${lab.title}-${idx}`}>
                    <div className="lab-photo-media">
                      <img src={lab.image} alt={lab.imageAlt || lab.title} loading="lazy" />
                      <span className="lab-photo-badge">{lab.badge}</span>
                    </div>
                    <div className="lab-photo-body">
                      <h3>{lab.title}</h3>
                      <p>{lab.description}</p>
                    </div>
                  </article>
                ))}

                <div className="feature-card" style={{ padding: 22 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <FlaskConical size={20} color="#173D32" />
                    <h3 style={{ margin: 0, fontSize: '1.18rem' }}>Included in Every Export Lot</h3>
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[
                      'Lot-wise Certificate of Analysis (COA) aligned to buyer specs',
                      'Pre-shipment sample retention for full batch traceability',
                      'Moisture-barrier seal verification prior to container loading',
                    ].map((pt) => (
                      <li
                        key={pt}
                        style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.9rem' }}
                      >
                        <CheckCircle2 size={16} color="#657C50" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="section-header centered">
            <span className="eyebrow">AEO Q&amp;A</span>
            <h2>How Does Vrudamm Global Maintain Dehydrated Ingredient Quality?</h2>
          </div>
          <div className="feature-card">
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                'Raw Material Selection: Only sound, mature onions and garlic cloves enter processing.',
                'Multi-Stage Cleaning: Thorough washing and outer skin removal prior to cutting.',
                'Controlled Dehydration: Regulated warm-air drying preserves volatile aromatics without scorching.',
                'Pre-Shipment Verification: Lot-level laboratory testing, visual checks, and COA verification before container loading.',
              ].map((line) => (
                <li key={line} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} color="#173D32" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 24 }}>
              <Link href="/contact" className="btn btn-primary">
                Request Product Specifications <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
