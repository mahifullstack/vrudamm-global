import Link from 'next/link';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { buildPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import InquiryForm from '@/components/InquiryForm';

export const revalidate = 60;

export async function generateMetadata() {
  return buildPageMetadata({
    canonicalPath: '/contact',
    title: 'Contact Us & Request a Quote | Vrudamm Global',
    description:
      'Submit a B2B export inquiry to Vrudamm Global for bulk dehydrated onion flakes, onion powder, garlic flakes, or garlic powder.',
  });
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: { product?: string };
}) {
  await ensureInitialized();
  const [products, settingsPage] = await Promise.all([
    Repositories.products.findAll({ isActive: true }, { createdAt: 1 }),
    Repositories.pages.findOne({ pageKey: 'settings' }),
  ]);
  const preselectedProduct = searchParams?.product || '';
  const contactSettings = (settingsPage?.sections || {}) as {
    email?: string;
    phone?: string;
    location?: string;
  };
  const displayEmail =
    !contactSettings.email || contactSettings.email === 'exports@vrudammglobal.com'
      ? 'Info@vrundammglobal.com'
      : contactSettings.email;
  const displayPhone =
    !contactSettings.phone || contactSettings.phone.includes('Demo') || contactSettings.phone.includes('Export Desk')
      ? '+91 95373 05925'
      : contactSettings.phone;
  const displayLocation = contactSettings.location || 'Gujarat Agricultural Corridor, India';

  return (
    <>
      <JsonLd />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> <span>/</span> <span>Contact Us</span>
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
                    <div>{displayEmail}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Phone size={18} color="#173D32" />
                  <div>
                    <strong>Phone / WhatsApp</strong>
                    <div>{displayPhone}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <MapPin size={18} color="#173D32" />
                  <div>
                    <strong>Sourcing &amp; Export Hub</strong>
                    <div>{displayLocation}</div>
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

          <InquiryForm
            defaultProduct={preselectedProduct}
            sourcePage="contact"
            initialProducts={products.map((p) => ({
              id: p.id,
              slug: p.slug,
              name: p.name,
            }))}
          />
        </div>
      </section>
    </>
  );
}

