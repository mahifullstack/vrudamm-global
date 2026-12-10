'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Products', to: '/products' },
    { label: 'Quality', to: '/quality-assurance' },
    { label: 'Process', to: '/our-process' },
    { label: 'Global Presence', to: '/global-presence' },
    { label: 'Insights', to: '/insights' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact', to: '/contact' },
  ];

  const isActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);
  const useWhiteLogo = isHome && !scrolled;

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''} ${!isHome ? 'solid' : ''}`}>
      <div className="container navbar-inner">
        <Link href="/" className="brand-logo" aria-label="Vrudamm Global Home">
          <div className="brand-logo-wrap">
            <img
              src={useWhiteLogo ? '/images/vrundamm-logo-white.png' : '/images/vrundamm-logo.png?v=2'}
              alt="Vrudamm Global"
              className={`brand-logo-img ${useWhiteLogo ? 'brand-logo-img--light' : 'brand-logo-img--dark'}`}
            />
          </div>
        </Link>

        <nav aria-label="Main Navigation">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  href={item.to}
                  className={`nav-link ${isActive(item.to) ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <Link href="/contact" className="btn btn-gold">
            Request a Quote
          </Link>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          {navItems.map((item) => (
            <Link key={item.to} href={item.to} className={isActive(item.to) ? 'active' : ''}>
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary" style={{ marginTop: 8 }}>
            Request a Quote
          </Link>
        </div>
      )}
    </header>
  );
}

