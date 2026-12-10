'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
}

export default function FaqAccordion({ faqs = [] }: { faqs?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqs.length) {
    return <p>No frequently asked questions available yet.</p>;
  }

  return (
    <div className="faq-list">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div className="faq-item" key={item.id || idx}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span>{item.question}</span>
              {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            {isOpen && <div className="faq-answer">{item.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}

