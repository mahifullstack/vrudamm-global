'use client';

import Link from 'next/link';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';

export interface FooterProductLink {
  name: string;
  slug: string;
}

export interface FooterSettings {
  email?: string;
  phone?: string;
  location?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  footerTagline?: string;
}

interface FooterProps {
  products?: FooterProductLink[];
  settings?: FooterSettings;
}

const DEFAULT_FOOTER_PRODUCTS: FooterProductLink[] = [
  { name: 'Pink Onion Powder', slug: 'dehydrated-pink-onion-powder' },
  { name: 'Red Onion Powder', slug: 'dehydrated-red-onion-powder' },
  { name: 'White Onion Powder', slug: 'dehydrated-white-onion-powder' },
  { name: 'White Onion Flakes', slug: 'dehydrated-white-onion-flakes' },
  { name: 'Red Onion Flakes', slug: 'dehydrated-red-onion-flakes' },
  { name: 'Pink Onion Flakes', slug: 'dehydrated-pink-onion-flakes' },
  { name: 'Garlic Powder', slug: 'dehydrated-garlic-powder' },
  { name: 'Garlic Flakes', slug: 'dehydrated-garlic-flakes' },
];

export default function Footer({ products, settings }: FooterProps) {
  const productLinks =
    Array.isArray(products) && products.length > 0 ? products : DEFAULT_FOOTER_PRODUCTS;

  const email =
    !settings?.email || settings.email === 'exports@vrudammglobal.com'
      ? 'Info@vrundammglobal.com'
      : settings.email;
  const phone =
    !settings?.phone || settings.phone.includes('Demo')
      ? '+91 95373 05925'
      : settings.phone;
  const location = settings?.location || 'Gujarat Agricultural Corridor, India';
  const linkedinUrl =
    settings?.linkedinUrl ||
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    'https://www.linkedin.com/company/vrudamm-global';
  const instagramUrl =
    settings?.instagramUrl ||
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    'https://www.instagram.com/vrudammglobal';
  const facebookUrl =
    settings?.facebookUrl ||
    process.env.NEXT_PUBLIC_FACEBOOK_URL ||
    'https://www.facebook.com/vrudammglobal';
  const tagline =
    settings?.footerTagline ||
    'Naturally Sourced. Carefully Dehydrated. Globally Delivered. An export-focused B2B partner for dehydrated onion and garlic ingredients.';

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ marginBottom: 16 }}>
              <div
                className="brand-logo-wrap footer-logo-wrap"
                style={{
                  background: 'rgba(249, 246, 240, 0.94)',
                  backdropFilter: 'blur(8px)',
                  padding: '2px 6px',
                  borderRadius: '8px',
                  border: '1px solid rgba(197, 164, 109, 0.45)',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.22)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  overflow: 'hidden',
                }}
              >
                <img
                  src="/images/vrundamm-logo.png?v=2"
                  alt="Vrudamm Global"
                  className="brand-logo-img brand-logo-img--dark"
                  style={{
                    height: '62px',
                    width: 'auto',
                    objectFit: 'contain',
                    transform: 'scale(1.28)',
                  }}
                />
              </div>
            </div>
            <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.75)', maxWidth: 320 }}>
              {tagline}
            </p>
            <div className="footer-social-links">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vrudamm Global on LinkedIn"
                className="footer-social-btn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vrudamm Global on Instagram"
                className="footer-social-btn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vrudamm Global on Facebook"
                className="footer-social-btn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/quality-assurance">Quality Assurance</Link></li>
              <li><Link href="/our-process">Our Process</Link></li>
              <li><Link href="/global-presence">Global Presence</Link></li>
              <li><Link href="/insights">Insights &amp; Guides</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Dehydrated Products</h4>
            <ul className="footer-links">
              {productLinks.slice(0, 8).map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`}>{p.name}</Link>
                </li>
              ))}
              <li><Link href="/contact">Request B2B Quotation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Export Desk</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} color="#C5A46D" />
                <a href={`mailto:${email}`}>{email}</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} color="#C5A46D" />
                <a href="mailto:Sales@vrundammglobal.com">Sales@vrundammglobal.com</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} color="#C5A46D" />
                <a href="mailto:Export@vrundammglobal.com">Export@vrundammglobal.com</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={15} color="#C5A46D" />
                <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={15} color="#C5A46D" />
                <span>{location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Vrudamm Global. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
            <a href="/sitemap.xml">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
