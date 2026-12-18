'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

interface HeroSlide {
  image: string;
  alt: string;
  tag: string;
  title: string;
  subtitle: string;
  href: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    image: '/images/hero-spices.jpg',
    alt: 'Export-grade dehydrated onion flakes, garlic flakes, onion powder and garlic powder by Vrudamm Global',
    tag: 'Allium Portfolio',
    title: 'Dehydrated Allium Portfolio',
    subtitle: '100% Pure · Export-Oriented Packaging',
    href: '/products',
  },
  {
    image: '/images/onion-flakes.jpg',
    alt: 'Crisp dehydrated white onion flakes in ceramic bowl for B2B food manufacturing',
    tag: 'Onion Grades',
    title: 'Dehydrated White Onion Flakes',
    subtitle: 'Uniform Kibbled Cuts · Controlled Moisture',
    href: '/products/dehydrated-white-onion-flakes',
  },
  {
    image: '/images/hero-garlic-export.jpg',
    alt: 'Fine milled dehydrated garlic powder with fresh garlic bulb for industrial seasoning',
    tag: 'Garlic Grades',
    title: 'Dehydrated Garlic Powder',
    subtitle: 'Fine Milled Aroma · Rich Natural Pungency',
    href: '/products/dehydrated-garlic-powder',
  },
];

const SLIDE_INTERVAL_MS = 5000;

interface HeroSectionProps {
  heroHeading: string;
  heroSubheading: string;
}

export default function HeroSection({ heroHeading, heroSubheading }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setActiveIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const current = HERO_SLIDES[activeIndex];

  return (
    <section className="hero">
      {/* Synchronized Moving Background Wallpapers */}
      <div className="hero-bg-stack" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.image}
            src={slide.image}
            alt=""
            className={`hero-bg-slide ${idx === activeIndex ? 'is-active' : ''}`}
          />
        ))}
      </div>
      <div className="hero-overlay" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          className="hero-content"
          style={{
            maxWidth: 680,
            textAlign: 'left',
          }}
        >
          <span
            className="eyebrow hero-stagger-1"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              background: 'rgba(15, 38, 30, 0.72)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(197, 164, 109, 0.55)',
              color: '#F0D79E',
              fontSize: '0.72rem',
              letterSpacing: '0.14em',
              marginBottom: 18,
            }}
          >
            {t('hero.eyebrow')}
          </span>
          <h1
            className="hero-stagger-2"
            style={{
              fontSize: 'clamp(2.35rem, 4.2vw, 3.5rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              textShadow: '0 4px 24px rgba(0, 0, 0, 0.35)',
              marginBottom: 18,
            }}
          >
            {lang === 'en' ? heroHeading : t('hero.heading')}
          </h1>
          <p
            className="hero-stagger-3"
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.65,
              color: 'rgba(255, 255, 255, 0.88)',
              maxWidth: 540,
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.25)',
            }}
          >
            {lang === 'en' ? heroSubheading : t('hero.subheading')}
          </p>
          <div className="hero-ctas hero-stagger-4">
            <Link href="/products" className="btn btn-gold">
              {t('hero.exploreProducts')} <ArrowRight size={17} />
            </Link>
            <Link href="/contact" className="btn btn-outline-light">
              {t('hero.requestQuote')}
            </Link>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginTop: 28,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show ${slide.title}`}
                  className={`hero-poster-dot ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => goTo(idx)}
                />
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                type="button"
                className="hero-poster-btn"
                aria-label="Previous slide"
                onClick={() => goTo(activeIndex - 1)}
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="hero-poster-btn"
                aria-label="Next slide"
                onClick={() => goTo(activeIndex + 1)}
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
