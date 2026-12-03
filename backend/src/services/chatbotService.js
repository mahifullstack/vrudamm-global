import { Repositories } from '../models/repository.js';

/**
 * Rule-based Vrudamm Assistant service backed by Admin-editable knowledge base
 * and live product records. Designed with a clean async interface so an external
 * LLM/AI provider can be plugged in later via AI_PROVIDER_API_KEY.
 */
export async function generateChatbotReply(userMessage) {
  const query = String(userMessage || '').trim().toLowerCase();
  if (!query) {
    return {
      reply:
        'Welcome to Vrudamm Global. Please ask about our dehydrated onion or garlic products, packaging, quality process, or how to request a bulk export quote.',
      matchedTopic: 'greeting',
      suggestedLinks: [
        { label: 'Explore Products', path: '/products' },
        { label: 'Request a Quote', path: '/contact' },
      ],
    };
  }

  const [knowledgeEntries, products] = await Promise.all([
    Repositories.chatbot.findAll({ isActive: true }),
    Repositories.products.findAll({ isActive: true }),
  ]);

  // Score knowledge base entries by keyword overlap
  let bestMatch = null;
  let bestScore = 0;

  for (const entry of knowledgeEntries) {
    let score = 0;
    const keywords = Array.isArray(entry.keywords) ? entry.keywords : [];
    for (const kw of keywords) {
      const normalizedKw = String(kw).trim().toLowerCase();
      if (normalizedKw && query.includes(normalizedKw)) {
        score += normalizedKw.split(' ').length * 2;
      }
    }
    if (entry.topic && query.includes(entry.topic.toLowerCase())) {
      score += 3;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  // Also check direct product name matches
  if (!bestMatch || bestScore < 2) {
    const matchedProduct = products.find(
      (p) =>
        query.includes(p.name.toLowerCase()) ||
        query.includes(p.slug.replace(/-/g, ' '))
    );
    if (matchedProduct) {
      return {
        reply: `${matchedProduct.name}: ${matchedProduct.shortDescription} Packaging: ${matchedProduct.packagingInfo || 'Export-grade multi-layer moisture-barrier packaging.'} Would you like to view full specifications or request a quotation?`,
        matchedTopic: matchedProduct.slug,
        suggestedLinks: [
          { label: `View ${matchedProduct.name}`, path: `/products/${matchedProduct.slug}` },
          { label: 'Request a Quote', path: `/contact?product=${encodeURIComponent(matchedProduct.name)}` },
        ],
      };
    }
  }

  if (bestMatch && bestScore > 0) {
    const links = [];
    if (bestMatch.suggestedAction && bestMatch.suggestedAction.startsWith('/')) {
      links.push({ label: 'Learn More', path: bestMatch.suggestedAction });
    } else {
      links.push({ label: 'Request a Quote', path: '/contact' });
    }
    return {
      reply: bestMatch.answer,
      matchedTopic: bestMatch.topic,
      suggestedLinks: links,
    };
  }

  return {
    reply:
      'Thank you for your question. I do not have specific details on that topic in my current knowledge base, and I want to ensure you receive accurate B2B export information. Please submit your requirement through our Inquiry Form so our export team can respond directly.',
    matchedTopic: 'fallback',
    suggestedLinks: [
      { label: 'Go to Inquiry Form', path: '/contact' },
      { label: 'Browse Products', path: '/products' },
    ],
  };
}
