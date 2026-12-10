import Link from 'next/link';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { buildPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import FaqAccordion from '@/components/FaqAccordion';

export const revalidate = 60;

export async function generateMetadata() {
  return buildPageMetadata({
    canonicalPath: '/faq',
    title: 'Frequently Asked Questions | Vrudamm Global',
    description:
      'Clear answers about Vrudamm Global’s dehydrated onion and garlic products, packaging, storage, and B2B quotation process.',
  });
}

export default async function FaqPage() {
  await ensureInitialized();
  const faqs = await Repositories.faqs.findAll({ isActive: true }, { order: 1 });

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
      <JsonLd schemaData={faqSchema} />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> <span>/</span> <span>FAQ</span>
          </div>
          <h1>Frequently Asked Questions</h1>
          <p>
            Clear, factual answers for international food buyers, procurement managers, and
            importers.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 880 }}>
          <FaqAccordion
            faqs={faqs.map((f) => ({ id: f.id, question: f.question, answer: f.answer }))}
          />
          <div className="feature-card" style={{ marginTop: 36, textAlign: 'center' }}>
            <h3>Have a Specific Technical or Export Question?</h3>
            <p style={{ margin: '10px 0 20px' }}>
              Our export desk will be glad to share tailored specification details or quotation terms.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Contact Our Export Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

