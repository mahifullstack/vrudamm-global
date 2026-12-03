import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ marginBottom: 16 }}>
              <div className="brand-logo-wrap footer-logo-wrap">
                <img
                  src="/images/vrundamm-logo.png"
                  alt="Vrudamm Global"
                  className="brand-logo-img"
                />
              </div>
            </div>
            <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.75)', maxWidth: 320 }}>
              Naturally Sourced. Carefully Dehydrated. Globally Delivered. An export-focused B2B
              partner for dehydrated onion and garlic ingredients.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
              <a
                href="#linkedin"
                onClick={(e) => e.preventDefault()}
                aria-label="LinkedIn placeholder"
                style={{
                  padding: '6px 12px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 4,
                  fontSize: '0.8rem',
                }}
              >
                LinkedIn
              </a>
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram placeholder"
                style={{
                  padding: '6px 12px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 4,
                  fontSize: '0.8rem',
                }}
              >
                Instagram
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/quality-assurance">Quality Assurance</Link></li>
              <li><Link to="/our-process">Our Process</Link></li>
              <li><Link to="/global-presence">Global Presence</Link></li>
              <li><Link to="/insights">Insights &amp; Guides</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Dehydrated Products</h4>
            <ul className="footer-links">
              <li><Link to="/products/dehydrated-onion-flakes">Dehydrated Onion Flakes</Link></li>
              <li><Link to="/products/dehydrated-onion-powder">Dehydrated Onion Powder</Link></li>
              <li><Link to="/products/dehydrated-garlic-flakes">Dehydrated Garlic Flakes</Link></li>
              <li><Link to="/products/dehydrated-garlic-powder">Dehydrated Garlic Powder</Link></li>
              <li><Link to="/contact">Request B2B Quotation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Export Desk</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} color="#C5A46D" />
                <a href="mailto:exports@vrudammglobal.com">exports@vrudammglobal.com</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={15} color="#C5A46D" />
                <span>+91 (Export Desk — Demo)</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={15} color="#C5A46D" />
                <span>Gujarat Agricultural Corridor, India</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Globe size={15} color="#C5A46D" />
                <Link to="/admin">Admin Portal</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Vrudamm Global. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
            <a href="/sitemap.xml">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
