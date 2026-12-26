'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { LANGUAGES } from '@/lib/i18n/translations';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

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
    { label: t('nav.home'), to: '/' },
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.products'), to: '/products' },
    { label: t('nav.quality'), to: '/quality-assurance' },
    { label: t('nav.process'), to: '/our-process' },
    { label: t('nav.global'), to: '/global-presence' },
    { label: t('nav.insights'), to: '/insights' },
    { label: t('nav.faq'), to: '/faq' },
    { label: t('nav.contact'), to: '/contact' },
  ];

  const isActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);
  const useWhiteLogo = isHome && !scrolled;

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''} ${!isHome ? 'solid' : ''}`}>
      <div className="container navbar-inner">
        <Link href="/" className="brand-logo" aria-label="Vrudamm Global Home">
          <div
            className="brand-logo-wrap"
            style={
              !scrolled && isHome
                ? {
                  background: 'rgba(249, 246, 240, 0.94)',
                  backdropFilter: 'blur(8px)',
                  padding: '2px 6px',
                  borderRadius: '8px',
                  border: '1px solid rgba(197, 164, 109, 0.45)',
                  boxShadow: '0 4px 14px rgba(27, 59, 43, 0.18)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  overflow: 'hidden',
                }
                : {
                  background: 'transparent',
                  padding: '2px 6px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  overflow: 'hidden',
                }
            }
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
          <div ref={langRef} className="notranslate" style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-label="Select Language"
              aria-expanded={langOpen}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 11px',
                borderRadius: 8,
                border: '1px solid rgba(197, 164, 109, 0.45)',
                background: isHome && !scrolled ? 'rgba(15, 38, 30, 0.62)' : 'rgba(23, 61, 50, 0.06)',
                color: isHome && !scrolled ? '#FFFFFF' : 'var(--color-primary)',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <Globe size={15} style={{ color: '#C5A46D', flexShrink: 0 }} />
              <span>{lang.toUpperCase()}</span>
              <ChevronDown
                size={13}
                style={{
                  opacity: 0.75,
                  transform: langOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>

            {langOpen && (
              <div
                role="menu"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  minWidth: 196,
                  background: '#FFFFFF',
                  border: '1px solid rgba(23, 61, 50, 0.12)',
                  borderRadius: 12,
                  padding: 6,
                  boxShadow: '0 16px 36px rgba(15, 43, 35, 0.18)',
                  zIndex: 1300,
                }}
              >
                {LANGUAGES.map((l) => {
                  const active = l.code === lang;
                  return (
                    <button
                      key={l.code}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                      }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        padding: '8px 10px',
                        borderRadius: 8,
                        border: 'none',
                        background: active ? 'rgba(23, 61, 50, 0.08)' : 'transparent',
                        color: active ? '#173D32' : '#2C3E35',
                        fontSize: '0.82rem',
                        fontWeight: active ? 700 : 500,
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            padding: '2px 6px',
                            borderRadius: 5,
                            background: active ? '#173D32' : 'rgba(23, 61, 50, 0.08)',
                            color: active ? '#F0D79E' : '#173D32',
                          }}
                        >
                          {l.short}
                        </span>
                        <span>{l.country}</span>
                      </span>
                      {active && <Check size={14} style={{ color: '#173D32', flexShrink: 0 }} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="btn btn-gold"
            style={{ whiteSpace: 'nowrap', padding: '10px 18px', fontSize: '0.86rem' }}
          >
            {t('nav.quote')}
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

