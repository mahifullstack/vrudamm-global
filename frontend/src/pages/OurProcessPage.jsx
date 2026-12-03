import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';

const DETAILED_STAGES = [
  {
    num: '01',
    title: 'Raw Material Selection',
    detail:
      'Fresh white onions and mature garlic bulbs are sourced from trusted agricultural lots and inspected for soundness, firmness, and natural pungency.',
  },
  {
    num: '02',
    title: 'Cleaning & Peeling',
    detail:
      'Outer dry skins, roots, and surface impurities are removed, followed by thorough washing in clean water.',
  },
  {
    num: '03',
    title: 'Precision Cutting',
    detail:
      'Cleaned bulbs and cloves are sliced into uniform thickness so dehydration occurs evenly across every piece.',
  },
  {
    num: '04',
    title: 'Controlled Dehydration',
    detail:
      'Regulated hot-air dehydration gently reduces moisture content while preserving natural ivory-gold color and characteristic aroma.',
  },
  {
    num: '05',
    title: 'Quality Inspection & Milling',
    detail:
      'Dried flakes undergo optical and manual sorting. Selected lots are milled and sieved into free-flowing onion or garlic powder.',
  },
  {
    num: '06',
    title: 'Export Packaging',
    detail:
      'Finished goods are sealed inside food-grade moisture-barrier poly liners within heavy-duty kraft bags or corrugated cartons.',
  },
  {
    num: '07',
    title: 'Global Export Dispatch',
    detail:
      'Packed cargo is staged in dry, clean storage and loaded with structured export documentation for international buyers.',
  },
];

export default function OurProcessPage() {
  return (
    <>
      <SeoHead
        title="Our Dehydration Process | Vrudamm Global"
        description="Follow Vrudamm Global’s 7-stage processing journey: Raw Material Selection, Cleaning, Cutting, Dehydration, Quality Inspection, Packaging, and Export."
        canonicalPath="/our-process"
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Our Process</span>
          </div>
          <h1>Seven Controlled Stages from Farm Selection to Global Dispatch</h1>
          <p>
            Precision dehydration engineered for aroma retention, clean appearance, and reliable
            shelf stability.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 920 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {DETAILED_STAGES.map((stage) => (
              <div
                key={stage.num}
                className="feature-card"
                style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: 'var(--color-accent-dark)',
                    lineHeight: 1,
                    minWidth: 46,
                  }}
                >
                  {stage.num}
                </div>
                <div>
                  <h2 style={{ fontSize: '1.5rem', marginBottom: 8 }}>{stage.title}</h2>
                  <p>{stage.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/products" className="btn btn-primary">
              Explore Finished Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

