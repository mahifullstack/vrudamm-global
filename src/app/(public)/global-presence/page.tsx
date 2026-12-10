import Link from 'next/link';
import { ArrowRight, FileCheck, Globe, Package, Ship } from 'lucide-react';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { buildPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import WorldMapVisual from '@/components/WorldMapVisual';
import styles from './global-presence.module.css';

export const revalidate = 60;

export async function generateMetadata() {
  return buildPageMetadata({
    canonicalPath: '/global-presence',
    title: 'Global Presence & Export Logistics | Vrudamm Global',
    description:
      'Partner with Vrudamm Global for international B2B food ingredient supply, export-oriented packaging, and reliable buyer communication.',
  });
}

export default async function GlobalPresencePage() {
  await ensureInitialized();
  const pageData = await Repositories.pages.findOne({ pageKey: 'global' });
  const heroHeading =
    pageData?.heroHeading || 'Connecting Agricultural Origin to International Food Supply Chains';
  const heroSubheading =
    pageData?.heroSubheading ||
    'Export-oriented packaging, dry container loading discipline, and responsive B2B trade communication for global importers and food manufacturers.';

  return (
    <>
      <JsonLd />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> <span>/</span> <span>Global Presence</span>
          </div>
          <h1>{heroHeading}</h1>
          <p>{heroSubheading}</p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <div className={styles.showcaseGrid}>
            <div className={styles.mapWrapper}>
              <WorldMapVisual />
              <div className={styles.mapFooter}>
                <span className={styles.regionPill}>
                  <span className={styles.regionDot} /> Origin Sourcing
                </span>
                <span className={styles.regionPill}>
                  <span className={styles.regionDot} /> Middle East
                </span>
                <span className={styles.regionPill}>
                  <span className={styles.regionDot} /> Europe
                </span>
                <span className={styles.regionPill}>
                  <span className={styles.regionDot} /> North America
                </span>
                <span className={styles.regionPill}>
                  <span className={styles.regionDot} /> Asia-Pacific
                </span>
              </div>
            </div>

            <div className={styles.imageCard}>
              <img
                src="/images/export-packaging.jpg"
                alt="Palletized export-ready multi-wall kraft bags and cartons by Vrudamm Global"
                loading="lazy"
              />
              <div className={styles.imageOverlay}>
                <p className={styles.imageOverlayTitle}>Export-Grade Palletization</p>
                <p className={styles.imageOverlayText}>
                  Moisture-sealed multi-wall kraft bags &amp; cartons ready for container loading.
                </p>
              </div>
            </div>
          </div>

          <div className="grid-4">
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

          <div className={styles.ctaWrap}>
            <Link href="/contact" className="btn btn-primary">
              Discuss Your Destination Port &amp; Volume <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
