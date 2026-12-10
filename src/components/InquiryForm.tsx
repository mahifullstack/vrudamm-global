'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { api } from '@/services/api';

interface ProductOption {
  id?: string;
  slug: string;
  name: string;
}

export default function InquiryForm({
  defaultProduct = '',
  productSlug = '',
  sourcePage = 'contact',
  heading = 'Request a B2B Export Quotation',
  initialProducts = [],
}: {
  defaultProduct?: string;
  productSlug?: string;
  sourcePage?: string;
  heading?: string;
  initialProducts?: ProductOption[];
}) {
  const [products, setProducts] = useState<ProductOption[]>(initialProducts);
  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    businessEmail: '',
    country: '',
    phoneWhatsapp: '',
    productInterestedIn: defaultProduct || '',
    requiredQuantity: '',
    message: '',
    website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  useEffect(() => {
    if (initialProducts.length > 0) return;
    api
      .getProducts()
      .then((res) => setProducts(res.data || []))
      .catch(() => {});
  }, [initialProducts.length]);

  useEffect(() => {
    if (defaultProduct) {
      setForm((prev) => ({ ...prev, productInterestedIn: defaultProduct }));
    }
  }, [defaultProduct]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (
      !form.fullName.trim() ||
      !form.companyName.trim() ||
      !form.businessEmail.trim() ||
      !form.country.trim() ||
      !form.phoneWhatsapp.trim() ||
      !form.productInterestedIn.trim() ||
      !form.requiredQuantity.trim()
    ) {
      setFeedback({ type: 'error', text: 'Please fill in all required B2B inquiry fields.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitInquiry({
        ...form,
        productSlug,
        sourcePage,
      });
      setFeedback({
        type: 'success',
        text: res.message || 'Inquiry submitted successfully. Our export team will respond shortly.',
      });
      setForm({
        fullName: '',
        companyName: '',
        businessEmail: '',
        country: '',
        phoneWhatsapp: '',
        productInterestedIn: defaultProduct || '',
        requiredQuantity: '',
        message: '',
        website: '',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to submit inquiry.';
      setFeedback({ type: 'error', text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="inquiry-card">
      <h3 style={{ marginBottom: 8 }}>{heading}</h3>
      <p style={{ fontSize: '0.92rem', marginBottom: 22 }}>
        Share your product requirements and destination details. Our export desk responds to B2B
        inquiries with tailored specifications and quotation terms.
      </p>

      {feedback && (
        <div
          className={`alert ${feedback.type === 'success' ? 'alert-success' : 'alert-error'}`}
          role="status"
        >
          {feedback.text}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={handleChange}
          className="honeypot-field"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor={`fullName-${sourcePage}`}>Full Name *</label>
            <input
              id={`fullName-${sourcePage}`}
              name="fullName"
              className="form-control"
              placeholder="e.g. Elena Rostova"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor={`companyName-${sourcePage}`}>Company Name *</label>
            <input
              id={`companyName-${sourcePage}`}
              name="companyName"
              className="form-control"
              placeholder="e.g. Nordic Spice & Foods GmbH"
              value={form.companyName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor={`businessEmail-${sourcePage}`}>Business Email *</label>
            <input
              id={`businessEmail-${sourcePage}`}
              type="email"
              name="businessEmail"
              className="form-control"
              placeholder="procurement@company.com"
              value={form.businessEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor={`country-${sourcePage}`}>Destination Country *</label>
            <input
              id={`country-${sourcePage}`}
              name="country"
              className="form-control"
              placeholder="e.g. Germany, UAE, USA"
              value={form.country}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor={`phoneWhatsapp-${sourcePage}`}>Phone / WhatsApp *</label>
            <input
              id={`phoneWhatsapp-${sourcePage}`}
              name="phoneWhatsapp"
              className="form-control"
              placeholder="+49 170 0000000"
              value={form.phoneWhatsapp}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor={`product-${sourcePage}`}>Product Interested In *</label>
            <select
              id={`product-${sourcePage}`}
              name="productInterestedIn"
              className="form-control"
              value={form.productInterestedIn}
              onChange={handleChange}
              required
            >
              <option value="">Select a Dehydrated Product</option>
              {products.map((p) => (
                <option key={p.id || p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="Multiple Dehydrated Products">Multiple Dehydrated Products</option>
            </select>
          </div>

          <div className="form-group full">
            <label htmlFor={`qty-${sourcePage}`}>Required Quantity *</label>
            <input
              id={`qty-${sourcePage}`}
              name="requiredQuantity"
              className="form-control"
              placeholder="e.g. 5 MT, 1x 20ft Container, or Trial Sample + Bulk"
              value={form.requiredQuantity}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full">
            <label htmlFor={`msg-${sourcePage}`}>Message / Packaging &amp; Port Notes</label>
            <textarea
              id={`msg-${sourcePage}`}
              name="message"
              rows={4}
              className="form-control"
              placeholder="Share preferred mesh/cut size, packaging weight, or destination port..."
              value={form.message}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
          style={{ marginTop: 22, width: '100%' }}
        >
          <Send size={16} />
          {submitting ? 'Submitting Inquiry...' : 'Submit Export Inquiry'}
        </button>
      </form>
    </div>
  );
}

