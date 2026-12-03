import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Vrudamm Global"
        description="Privacy Policy for Vrudamm Global B2B food export website and inquiry submissions."
        canonicalPath="/privacy-policy"
      />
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

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms of Use | Vrudamm Global"
        description="Terms of Use for the Vrudamm Global website."
        canonicalPath="/terms"
      />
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

export function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found | Vrudamm Global" description="The requested page could not be found." />
      <section className="section" style={{ paddingTop: 150, textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>404</span>
          <h1>Page Not Found</h1>
          <p style={{ margin: '14px 0 28px' }}>
            The page you are looking for may have moved or does not exist.
          </p>
          <Link to="/" className="btn btn-primary">
            Return to Home
          </Link>
        </div>
      </section>
    </>
  );
}

