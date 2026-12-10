import { buildPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const revalidate = 60;

export async function generateMetadata() {
  return buildPageMetadata({
    canonicalPath: '/privacy-policy',
    title: 'Privacy Policy | Vrudamm Global',
    description: 'Privacy Policy for Vrudamm Global B2B food export website and inquiry submissions.',
  });
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd />
      <section className="page-hero">
        <div className="container page-hero-inner">
          <h1>Privacy Policy</h1>
          <p>How Vrudamm Global handles B2B inquiry and contact information.</p>
        </div>
      </section>
      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p>
            Vrudamm Global collects business contact details submitted voluntarily through our
            inquiry forms—such as name, company name, business email, country, phone/WhatsApp,
            and product requirements—solely to respond to B2B trade inquiries and prepare export
            quotations.
          </p>
          <p>
            We do not sell or rent buyer contact information to third parties. For updates or
            deletion requests regarding your submitted inquiry data, please write to
            exports@vrudammglobal.com.
          </p>
        </div>
      </section>
    </>
  );
}

