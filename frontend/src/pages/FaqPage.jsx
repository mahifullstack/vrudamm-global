import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import SeoHead from '../components/SeoHead';
import FaqAccordion from '../components/FaqAccordion';

export default function FaqPage() {
  const [faqs, setFaqs] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getFaqs()
      .then((res) => setFaqs(res.data || []))
      .catch ((err) => {
      setError(err.message || 'Unable to load FAQs.');
      setFaqs([]);
    });
}, []);

const faqSchema = faqs.length
  ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
  : null;

return (
  <>
    <SeoHead
      title="Frequently Asked Questions | Vrudamm Global"
      description="Clear answers about Vrudamm Global’s dehydrated onion and garlic products, packaging, storage, and B2B quotation process."
      canonicalPath="/faq"
      schemaData={faqSchema}
    />

    <section className="page-hero">
      <div className="container page-hero-inner">
        <div className="breadcrumbs">
          <Link to="/">Home</Link> <span>/</span> <span>FAQ</span>
        </div>
        <h1>Frequently Asked Questions</h1>
        <p>
          Clear, factual answers for international food buyers, procurement managers, and
          importers.
        </p>
      </div>
    </section>

    <section className="section section-ivory">
      <div className="container" style={{ maxWidth: 880 }}>
        {error ? (
          <div className="feature-card" style={{ textAlign: 'center' }}>
            <h3>Unable to load FAQs</h3>
            <p style={{ marginTop: 8 }}>{error}</p>
          </div>
        ) : (
          <FaqAccordion faqs={faqs} />
        )}
        <div className="feature-card" style={{ marginTop: 36, textAlign: 'center' }}>
          <h3>Have a Specific Technical or Export Question?</h3>
          <p style={{ margin: '10px 0 20px' }}>
            Our export desk will be glad to share tailored specification details or quotation terms.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Contact Our Export Team
          </Link>
        </div>
      </div>
    </section>
  </>
);
}

