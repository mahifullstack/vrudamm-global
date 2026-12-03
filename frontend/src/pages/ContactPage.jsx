import { Link, useSearchParams } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import InquiryForm from '../components/InquiryForm';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedProduct = searchParams.get('product') || '';

  return (
    <>
      <SeoHead
        title="Contact Us & Request a Quote | Vrudamm Global"
        description="Submit a B2B export inquiry to Vrudamm Global for bulk dehydrated onion flakes, onion powder, garlic flakes, or garlic powder."
        canonicalPath="/contact"
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Contact Us</span>
          </div>
          <h1>Contact Vrudamm Global</h1>
          <p>
            Connect with our B2B export desk for product specifications, packaging options, or bulk
            quotations.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div>
              <span className="eyebrow">Direct Export Desk</span>
              <h2>Let’s Discuss Your Ingredient Supply</h2>
              <p style={{ marginTop: 12 }}>
                Whether you are sourcing for commercial food manufacturing, seasoning blends, or
                wholesale import distribution, our team provides prompt, transparent responses.
              </p>
            </div>

            <div className="feature-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Mail size={18} color="#173D32" />
                  <div>
                    <strong>Export Email</strong>
                    <div>exports@vrudammglobal.com</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Phone size={18} color="#173D32" />
                  <div>
                    <strong>Phone / WhatsApp</strong>
                    <div>+91 (Export Desk — Demo)</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <MapPin size={18} color="#173D32" />
                  <div>
                    <strong>Sourcing &amp; Export Hub</strong>
                    <div>Gujarat Agricultural Corridor, India</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Globe size={18} color="#173D32" />
                  <div>
                    <strong>Trade Focus</strong>
                    <div>B2B Bulk Dehydrated Onion &amp; Garlic Exports</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <InquiryForm defaultProduct={preselectedProduct} sourcePage="contact" />
        </div>
      </section>
    </>
  );
}

