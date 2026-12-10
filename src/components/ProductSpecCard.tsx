import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProductVarietySpec } from '@/lib/productSpecs';

interface ProductSpecCardProps {
  spec: ProductVarietySpec;
  activeForm?: string;
  hideMedia?: boolean;
  enquiryHref?: string;
  detailsHref?: string;
}

export default function ProductSpecCard({
  spec,
  activeForm,
  hideMedia = false,
  enquiryHref,
  detailsHref,
}: ProductSpecCardProps) {
  const targetHref =
    enquiryHref || `/contact?product=${encodeURIComponent(spec.enquiryProduct)}`;

  const compactForms = spec.forms.slice(0, 2);
  const findMetric = (keyword: string) =>
    spec.metrics.find((m) => m.label.toLowerCase().includes(keyword));

  const cardSpecs = [
    ...compactForms.map((f) => ({
      label: f.form,
      value: `${f.size} · ${f.packing.replace(/^Packing:\s*/i, '')}`,
    })),
    ...[findMetric('moisture'), findMetric('color'), findMetric('origin')]
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
      .map((m) => ({
        label: m.label.replace(/:$/, ''),
        value: m.value,
      })),
    ...(spec.grades.length > 0
      ? [{ label: 'Grades', value: spec.grades.join(', ') }]
      : []),
  ];

  return (
    <article className={`pro-spec-card${hideMedia ? ' pro-spec-card--detail' : ''}`}>
      {!hideMedia && (
        <div className="pro-spec-media">
          <img src={spec.image} alt={spec.imageAlt} loading="lazy" />
          <span className="pro-spec-badge">{spec.badge}</span>
        </div>
      )}

      <div className="pro-spec-body">
        {!hideMedia && (
          <h3 className="pro-spec-title">{spec.title}</h3>
        )}

        {hideMedia ? (
          <>
            <div className="pro-detail-head">
              <div>
                <div className="pro-spec-section-title" style={{ marginBottom: 2 }}>
                  Export Datasheet
                </div>
                <h3 className="pro-detail-heading">Forms &amp; Specifications</h3>
              </div>
              <span className="pro-detail-badge">{spec.badge}</span>
            </div>

            <div className="pro-spec-section-title">Available Forms &amp; Packing</div>
            <div className="pro-detail-forms">
              {spec.forms.map((row) => {
                const isHighlighted =
                  Boolean(activeForm) && row.form.toLowerCase() === activeForm?.toLowerCase();
                return (
                  <div
                    key={row.form}
                    className={`pro-detail-form-row${isHighlighted ? ' is-active' : ''}`}
                  >
                    <span className="pro-detail-form-name">{row.form}</span>
                    <span className="pro-detail-form-size">{row.size}</span>
                    <span className="pro-detail-form-pack">
                      {row.packing.replace(/^Packing:\s*/i, 'Pack: ')}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pro-spec-section-title" style={{ marginTop: 18 }}>
              Technical Specifications
            </div>
            <dl className="pro-detail-specs-grid">
              {spec.metrics.map((m) => (
                <div key={m.label} className="pro-detail-spec-item">
                  <dt>{m.label.replace(/:$/, '')}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>

            {spec.grades.length > 0 && (
              <div className="pro-detail-grades">
                <span className="pro-detail-grades-label">Quality Grades:</span>
                <div className="pro-detail-grades-list">
                  {spec.grades.map((g) => (
                    <span key={g} className="pro-detail-grade-pill">
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <dl className="pro-spec-list">
            {cardSpecs.map((item) => (
              <div key={item.label} className="pro-spec-row">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="pro-spec-actions">
          <Link href={targetHref} className="btn btn-primary pro-spec-enquire">
            Enquire Now
          </Link>
          {detailsHref && (
            <Link href={detailsHref} className="btn btn-outline pro-spec-details">
              Details <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
