'use client';

import { CertificationLogoItem, DEFAULT_CERTIFICATIONS } from '@/lib/productSpecs';

interface CertificationsMarqueeProps {
  heading?: string;
  certifications?: CertificationLogoItem[];
}

function CertificationLogoGroup({
  items,
  hidden,
}: {
  items: CertificationLogoItem[];
  hidden?: boolean;
}) {
  return (
    <div className="cert-marquee-group" aria-hidden={hidden || undefined}>
      {items.map((cert, idx) => (
        <div
          key={`${cert.id || idx}-${hidden ? 'dup' : 'main'}`}
          className={`cert-logo-tile${cert.roundFill ? ' cert-logo-tile--round-fill' : ''}`}
        >
          <img src={cert.src} alt={hidden ? '' : cert.alt} loading="lazy" />
        </div>
      ))}
    </div>
  );
}

export default function CertificationsMarquee({
  heading = 'Accreditations & Quality Certifications',
  certifications,
}: CertificationsMarqueeProps) {
  const items =
    Array.isArray(certifications) && certifications.length > 0
      ? certifications
      : DEFAULT_CERTIFICATIONS;

  return (
    <section className="cert-section" aria-label="Certifications and Export Accreditations">
      <div className="container">
        <div className="cert-header">
          <span className="eyebrow">Certified &amp; Export Compliant</span>
          <h2>{heading}</h2>
        </div>
      </div>

      <div className="cert-marquee-viewport">
        <div className="cert-marquee-track">
          <CertificationLogoGroup items={items} />
          <CertificationLogoGroup items={items} hidden />
        </div>
      </div>
    </section>
  );
}
