'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { api } from '@/services/api';

const QUICK_CHIPS = [
  'What products do you offer?',
  'Dehydrated Onion Flakes',
  'Dehydrated Garlic Powder',
  'How are products packaged?',
  'How do I request a quote?',
];

interface ChatMsg {
  sender: 'bot' | 'user';
  text: string;
  links?: Array<{ label: string; path: string }>;
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      sender: 'bot',
      text: 'Welcome to Vrudamm Global. I am Vrudamm Assistant. Ask me about our dehydrated onion and garlic products, packaging, quality process, or bulk B2B quotations.',
      links: [{ label: 'Browse Products', path: '/products' }],
    },
  ]);

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { sender: 'user', text: query }]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await api.sendChatMessage(query);
      const data = res.data || {};
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: data.reply,
          links: data.suggestedLinks || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: 'I am having trouble connecting right now. Please use our Inquiry Form so our export team can assist you directly.',
          links: [{ label: 'Contact Us', path: '/contact' }],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="floating-actions">
      {open && (
        <div className="chatbot-window" role="dialog" aria-label="Vrudamm Assistant">
          <div className="chatbot-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={18} color="#C5A46D" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>Vrudamm Assistant</div>
                <div style={{ fontSize: '0.72rem', opacity: 0.8 }}>B2B Export Knowledge Desk</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((m, idx) => (
              <div key={idx} className={`chat-msg ${m.sender}`}>
                <p style={{ color: 'inherit', margin: 0 }}>{m.text}</p>
                {m.links && m.links.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                    {m.links.map((lk) => (
                      <Link
                        key={lk.path}
                        href={lk.path}
                        onClick={() => setOpen(false)}
                        style={{
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          color: '#173D32',
                          backgroundColor: '#F8F6EF',
                          border: '1px solid #C5A46D',
                          padding: '3px 9px',
                          borderRadius: 4,
                        }}
                      >
                        {lk.label} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && <div className="chat-msg bot">Checking Vrudamm knowledge base...</div>}
          </div>

          <div className="chat-chips">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                className="chat-chip"
                onClick={() => sendMessage(chip)}
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            className="chatbot-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              type="text"
              placeholder="Ask about products, packaging, quotes..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Message Vrudamm Assistant"
            />
            <button
              type="submit"
              className="btn btn-primary"
              style={{ padding: '9px 14px' }}
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      <a
        href="https://wa.me/?text=Hello%20Vrudamm%20Global%2C%20I%20would%20like%20to%20inquire%20about%20your%20dehydrated%20products."
        target="_blank"
        rel="noreferrer"
        className="whatsapp-fab"
        aria-label="Chat on WhatsApp"
        title="WhatsApp Export Desk"
      >
        <MessageCircle size={22} />
      </a>

      <button
        type="button"
        className="chatbot-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle Vrudamm Assistant"
      >
        <Sparkles size={17} color="#C5A46D" />
        <span>Vrudamm Assistant</span>
      </button>
    </div>
  );
}

