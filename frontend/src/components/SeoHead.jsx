import { useEffect } from 'react';
import { api } from '../services/api';

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead({
  title,
  description,
  keywords,
  canonicalPath,
  ogImage = '/images/hero-spices.jpg',
  schemaData = null,
}) {
  useEffect(() => {
    let active = true;

    async function applySeo() {
      let finalTitle = title;
      let finalDesc = description;
      let finalKeywords = keywords;

      if (canonicalPath) {
        try {
          const res = await api.getSeo(canonicalPath);
          if (active && res?.data) {
            finalTitle = res.data.title || finalTitle;
            finalDesc = res.data.description || finalDesc;
            finalKeywords = res.data.keywords || finalKeywords;
          }
        } catch {
          // Use fallback props
        }
      }

      if (!active) return;

      if (finalTitle) document.title = finalTitle;
      if (finalDesc) setMetaTag('name', 'description', finalDesc);
      if (finalKeywords) setMetaTag('name', 'keywords', finalKeywords);

      const origin = window.location.origin;
      const canonicalUrl = `${origin}${canonicalPath || window.location.pathname}`;
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonicalUrl);

      setMetaTag('property', 'og:title', finalTitle);
      setMetaTag('property', 'og:description', finalDesc);
      setMetaTag('property', 'og:url', canonicalUrl);
      setMetaTag('property', 'og:image', `${origin}${ogImage}`);
    }

    applySeo();
    return () => {
      active = false;
    };
  }, [title, description, keywords, canonicalPath, ogImage]);

  useEffect(() => {
    const existing = document.getElementById('vrudamm-jsonld');
    if (existing) existing.remove();

    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Vrudamm Global',
      url: window.location.origin,
      description:
        'B2B food export company specializing in dehydrated onion flakes, dehydrated onion powder, dehydrated garlic flakes, and dehydrated garlic powder.',
      email: 'exports@vrudammglobal.com',
    };

    const payload = schemaData ? [orgSchema, ...(Array.isArray(schemaData) ? schemaData : [schemaData])] : [orgSchema];
    const script = document.createElement('script');
    script.id = 'vrudamm-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(payload);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('vrudamm-jsonld');
      if (el) el.remove();
    };
  }, [schemaData]);

  return null;
}
