import { buildPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const revalidate = 60;

export async function generateMetadata() {
  return buildPageMetadata({
    canonicalPath: '/terms',
    title: 'Terms of Use | Vrudamm Global',
    description: 'Terms of Use for the Vrudamm Global website.',
  });
}

export default function TermsPage() {
  return (
    <>
      <JsonLd />
      <section className="page-hero">
        <div className="container page-hero-inner">
          <h1>Terms of Use</h1>
          <p>General terms governing access to Vrudamm Global product information.</p>
        </div>
      </section>
      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p>
            Product descriptions, specifications, and packaging summaries published on this website
            are provided for general B2B informational purposes. Final commercial terms,
            specifications, and delivery schedules are confirmed via formal written quotations and
            sales contracts.
          </p>
        </div>
      </section>
    </>
  );
}

