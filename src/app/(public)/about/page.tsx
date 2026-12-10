import Link from 'next/link';
import { ArrowRight, Compass, Eye, ShieldCheck } from 'lucide-react';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { buildPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const revalidate = 60;

export async function generateMetadata() {
  return buildPageMetadata({
    canonicalPath: '/about',
    title: 'About Us | Vrudamm Global',
    description:
      'Learn about Vrudamm Global, our quality-focused agricultural sourcing, export-oriented packaging, and commitment to international food manufacturers.',
  });
}

export default async function AboutPage() {
  await ensureInitialized();
  const page = await Repositories.pages.findOne({ pageKey: 'about' });

  const teamMembers: Array<{ name: string; position: string; bio?: string; photo?: string }> =
    Array.isArray(page?.sections?.team) && page.sections.team.length > 0
      ? page.sections.team.filter((m: any) => m?.name || m?.position)
      : [
          {
            name: 'Founder & Managing Director',
            position: 'Executive Leadership & Global Strategy',
            bio: 'Oversees international buyer partnerships, sourcing standards, and long-term export growth.',
          },
          {
            name: 'Head of Quality & Operations',
            position: 'Dehydration Processing & QA',
            bio: 'Leads raw material selection, moisture-control grading, and pre-shipment lab compliance.',
          },
          {
            name: 'Export & Logistics Manager',
            position: 'International Trade & Documentation',
            bio: 'Manages container loading, customs paperwork, and port-to-port buyer communication.',
          },
        ];

  const getInitials = (name: string) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');

  return (
    <>
      <JsonLd />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> <span>/</span> <span>About Us</span>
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

      <section className="section section-ivory">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 36px' }}>
            <span className="eyebrow">Our Leadership</span>
            <h2>Meet the Team Behind Vrudamm Global</h2>
            <p style={{ marginTop: 10 }}>
              Dedicated professionals overseeing agricultural sourcing, quality assurance, and
              international trade execution.
            </p>
          </div>

          <div className="grid-3">
            {teamMembers.map((member, idx) => (
              <div
                key={`${member.name}-${idx}`}
                className="feature-card"
                style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              >
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    style={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      marginBottom: 16,
                      border: '2px solid #C5A46D',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      background: '#173D32',
                      color: '#C5A46D',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      marginBottom: 16,
                      border: '2px solid #C5A46D',
                    }}
                  >
                    {getInitials(member.name || 'VG')}
                  </div>
                )}
                <h3 style={{ marginBottom: 4 }}>{member.name}</h3>
                <p
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: '#A6844C',
                    marginBottom: member.bio ? 10 : 0,
                  }}
                >
                  {member.position}
                </p>
                {member.bio ? (
                  <p style={{ fontSize: '0.92rem', margin: 0 }}>{member.bio}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <h2>Explore Our Core Dehydrated Portfolio</h2>
          <p style={{ margin: '14px auto 26px' }}>
            Review technical specifications, industrial applications, and packaging formats for our
            four flagship dehydrated onion and garlic products.
          </p>
          <Link href="/products" className="btn btn-primary">
            View All Products <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

