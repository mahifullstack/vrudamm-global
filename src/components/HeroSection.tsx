'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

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
    image: '/images/garlic-powder.jpg',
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
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goTo = (index: number) => {
    setActiveIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      className="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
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

      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow hero-stagger-1">Vrudamm Global · Dehydrated Food Exports</span>
          <h1 className="hero-stagger-2">{heroHeading}</h1>
          <p className="hero-stagger-3">{heroSubheading}</p>
          <div className="hero-ctas hero-stagger-4">
            <Link href="/products" className="btn btn-gold">
              Explore Our Products <ArrowRight size={17} />
            </Link>
            <Link href="/contact" className="btn btn-outline-light">
              Request a Quote
            </Link>
          </div>
        </div>

        {/* Moving / Rotating Product Poster Showcase */}
        <div className="hero-showcase hero-stagger-3">
          <div className="hero-showcase-frame">
            <div className="hero-poster-stage">
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={slide.image}
                  className={`hero-poster-slide ${idx === activeIndex ? 'is-active' : ''}`}
                  aria-hidden={idx !== activeIndex}
                >
                  <img src={slide.image} alt={slide.alt} />
                </div>
              ))}
              <div className="hero-poster-vignette" aria-hidden="true" />
            </div>

            <div className="hero-poster-topbar">
              <span className="hero-poster-tag">
                0{activeIndex + 1} / 0{HERO_SLIDES.length} · {current.tag}
              </span>
              <div className="hero-poster-nav">
                <button
                  type="button"
                  className="hero-poster-btn"
                  aria-label="Previous product poster"
                  onClick={() => goTo(activeIndex - 1)}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="hero-poster-btn"
                  aria-label="Next product poster"
                  onClick={() => goTo(activeIndex + 1)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="hero-poster-dots" role="tablist" aria-label="Product posters">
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

            <div className="hero-poster-progress" aria-hidden="true">
              <div
                key={`${activeIndex}-${isPaused ? 'paused' : 'play'}`}
                className={`hero-poster-progress-bar ${isPaused ? 'is-paused' : ''}`}
              />
            </div>
          </div>

          <Link href={current.href} className="hero-floating-badge">
            <strong key={`title-${activeIndex}`}>{current.title}</strong>
            <span key={`sub-${activeIndex}`}>{current.subtitle}</span>
          </Link>
        </div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
