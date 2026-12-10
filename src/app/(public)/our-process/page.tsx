import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Flame,
  PackageCheck,
  Scissors,
  ShieldCheck,
  Ship,
  Sprout,
} from 'lucide-react';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { buildPageMetadata } from '@/lib/seo';
import { DEFAULT_PROCESS_STAGES, ProcessStageItem } from '@/lib/productSpecs';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';

export const revalidate = 60;

export async function generateMetadata() {
  return buildPageMetadata({
    canonicalPath: '/our-process',
    title: 'Our Dehydration Process | Vrudamm Global',
    description:
      'Explore Vrudamm Global’s 7-stage onion and garlic dehydration factory workflow: Raw Material Selection, Cleaning, Cutting, Hot-Air Dehydration, Quality Inspection, Packaging, and Global Export.',
  });
}

const STAGE_ICONS = [Sprout, Droplets, Scissors, Flame, ShieldCheck, PackageCheck, Ship];

const DEFAULT_METRICS = [
  { value: '7 Stages', label: 'End-to-End Controlled Workflow' },
  { value: 'SS 304', label: 'Food-Grade Processing Contact' },
  { value: 'Low Moisture', label: 'Export-Stable Shelf Protection' },
  { value: '100% Pure', label: 'Zero Additives or Preservatives' },
];

export default async function OurProcessPage() {
  await ensureInitialized();
  const pageData = await Repositories.pages.findOne({ pageKey: 'process' });

  const stages: ProcessStageItem[] =
    Array.isArray(pageData?.sections?.stages) && pageData.sections.stages.length > 0
      ? pageData.sections.stages
      : DEFAULT_PROCESS_STAGES;

  const metrics: { value: string; label: string }[] =
    Array.isArray(pageData?.sections?.metrics) && pageData.sections.metrics.length > 0
      ? pageData.sections.metrics
      : DEFAULT_METRICS;

  return (
    <>
      <JsonLd />

      <section className="page-hero page-hero--with-bg">
        <img
          src={stages[3]?.image || '/images/process/plant-lakota.jpg'}
          alt=""
          aria-hidden="true"
          className="page-hero-bg"
        />
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> <span>/</span> <span>Our Process</span>
          </div>
          <h1>
            {pageData?.heroHeading ||
              'Seven Controlled Stages from Farm Selection to Global Dispatch'}
          </h1>
          <p>
            {pageData?.heroSubheading ||
              'Inside Vrudamm Global’s hygienic processing and dehydration workflow engineered for aroma retention, clean appearance, and international export readiness.'}
          </p>
        </div>
      </section>

      {/* Facility & Processing Unit Overview */}
      <section className="section section-ivory">
        <div className="container facility-overview-grid">
          <Reveal variant="slide-left">
            <div>
              <span className="eyebrow">Processing Unit &amp; Factory Standards</span>
              <h2>
                {pageData?.sections?.facilityTitle ||
                  'Built for Clean-Label Consistency at Commercial Scale'}
              </h2>
              <p style={{ marginTop: 16, fontSize: '1.02rem' }}>
                {pageData?.sections?.facilityBody ||
                  'Every batch of Vrudamm Global dehydrated white, pink, and red onion—and garlic—moves through an integrated facility designed around food hygiene, stainless-steel handling, regulated hot-air dehydration, and laboratory moisture verification.'}
              </p>
              <div className="facility-metrics">
                {metrics.map((metric) => (
                  <div className="facility-metric-card" key={metric.value}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={100}>
            <div className="facility-mosaic">
              <div className="facility-photo-frame facility-photo-frame--wide">
                <img
                  src={stages[3]?.image || '/images/process/plant-lakota.jpg'}
                  alt={stages[3]?.imageAlt || 'Stainless steel dehydration and food processing factory floor'}
                />
                <span className="facility-photo-caption">Processing &amp; Dehydration Unit</span>
              </div>
              <div className="facility-photo-frame facility-photo-frame--sub">
                <img
                  src={stages[1]?.image || '/images/process/plant-1559.jpg'}
                  alt={stages[1]?.imageAlt || 'Hygienic sorting and conveyor inspection line'}
                />
                <span className="facility-photo-caption">Conveyor Sorting Line</span>
              </div>
              <div className="facility-photo-frame facility-photo-frame--sub">
                <img
                  src={stages[4]?.image || '/images/quality-inspection.jpg'}
                  alt={stages[4]?.imageAlt || 'Laboratory quality control and moisture verification'}
                />
                <span className="facility-photo-caption">QC &amp; Moisture Lab</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visual 7-Stage Processing Journey */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-header centered">
              <span className="eyebrow">Step-by-Step Factory Workflow</span>
              <h2>From Raw Harvest to Sealed Export Container</h2>
              <p>
                A closer look at the machinery, inspection gates, and handling standards behind every
                Vrudamm Global shipment.
              </p>
            </div>
          </Reveal>

          <div className="pzig-list">
            {stages.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
              const stepNum = stage.num || String(idx + 1).padStart(2, '0');
              const isImageRight = idx % 2 === 1;

              return (
                <Reveal key={stepNum || idx} delay={50}>
                  <article className={`pzig-card${isImageRight ? ' is-right' : ''}`}>
                    <div className="pzig-media">
                      <img
                        src={stage.image}
                        alt={stage.imageAlt || stage.title}
                        loading="lazy"
                      />
                      <span className="pzig-step-pill">Step {stepNum}</span>
                    </div>

                    <div className="pzig-body">
                      <div className="pzig-meta">
                        <span className="pzig-icon">
                          <Icon size={17} />
                        </span>
                        <span className="pzig-kicker">
                          Stage {stepNum} · {stage.unitTag}
                        </span>
                      </div>

                      <h2>{stage.title}</h2>
                      <p className="pzig-desc">{stage.detail}</p>

                      {Array.isArray(stage.checks) && stage.checks.length > 0 && (
                        <ul className="pzig-checks">
                          {stage.checks.map((item) => (
                            <li key={item}>
                              <CheckCircle2
                                size={15}
                                color="#657C50"
                                style={{ flexShrink: 0, marginTop: 2 }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section section-forest" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 740 }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Inspect Our Output
          </span>
          <h2>Ready to Evaluate Samples or Request Specifications?</h2>
          <p style={{ margin: '16px auto 28px' }}>
            Explore our complete range of dehydrated onion and garlic powders and flakes, or
            connect directly with our export desk for bulk quotations.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            <Link href="/products" className="btn btn-gold">
              Explore Finished Products <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn btn-outline-light">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
