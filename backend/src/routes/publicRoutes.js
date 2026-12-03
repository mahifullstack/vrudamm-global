import express from 'express';
import rateLimit from 'express-rate-limit';
import { Repositories } from '../models/repository.js';
import { sendInquiryNotification } from '../services/emailService.js';
import { syncInquiryToCrm } from '../services/crmService.js';
import { generateChatbotReply } from '../services/chatbotService.js';

const router = express.Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: { error: 'Too many inquiries submitted from this IP. Please try again shortly.' },
});

const chatLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 40,
  message: { error: 'Too many messages sent. Please pause briefly before continuing.' },
});

// Categories
router.get('/categories', async (req, res, next) => {
  try {
    const categories = await Repositories.categories.findAll({ isActive: true }, { name: 1 });
    res.json({ data: categories });
  } catch (err) {
    next(err);
  }
});

// Products
router.get('/products', async (req, res, next) => {
  try {
    const { category, search, featured } = req.query;
    let products = await Repositories.products.findAll({ isActive: true }, { createdAt: 1 });
    if (category) {
      products = products.filter(
        (p) => p.categorySlug === category || p.category.toLowerCase() === String(category).toLowerCase()
      );
    }
    if (featured === 'true') {
      products = products.filter((p) => p.isFeatured);
    }
    if (search) {
      const q = String(search).toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    res.json({ data: products });
  } catch (err) {
    next(err);
  }
});

router.get('/products/:slug', async (req, res, next) => {
  try {
    const product = await Repositories.products.findOne({ slug: req.params.slug, isActive: true });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ data: product });
  } catch (err) {
    next(err);
  }
});

// Page Content
router.get('/pages/:pageKey', async (req, res, next) => {
  try {
    const page = await Repositories.pages.findOne({ pageKey: req.params.pageKey });
    if (!page) {
      return res.status(404).json({ error: 'Page content not found' });
    }
    res.json({ data: page });
  } catch (err) {
    next(err);
  }
});

// Blog / Insights
router.get('/blogs', async (req, res, next) => {
  try {
    const blogs = await Repositories.blogs.findAll({ isPublished: true }, { createdAt: -1 });
    res.json({ data: blogs });
  } catch (err) {
    next(err);
  }
});

router.get('/blogs/:slug', async (req, res, next) => {
  try {
    const post = await Repositories.blogs.findOne({ slug: req.params.slug, isPublished: true });
    if (!post) {
      return res.status(404).json({ error: 'Article not found' });
    }
    res.json({ data: post });
  } catch (err) {
    next(err);
  }
});

// FAQs
router.get('/faqs', async (req, res, next) => {
  try {
    const faqs = await Repositories.faqs.findAll({ isActive: true }, { order: 1 });
    res.json({ data: faqs });
  } catch (err) {
    next(err);
  }
});

// SEO Metadata lookup
router.get('/seo', async (req, res, next) => {
  try {
    const { path: pagePath } = req.query;
    if (pagePath) {
      const seo = await Repositories.seo.findOne({ pagePath: String(pagePath) });
      return res.json({ data: seo });
    }
    const allSeo = await Repositories.seo.findAll();
    res.json({ data: allSeo });
  } catch (err) {
    next(err);
  }
});

// Inquiry Submission (with honeypot spam check, validation, DB save, Nodemailer, CRM hook)
router.post('/inquiries', inquiryLimiter, async (req, res, next) => {
  try {
    const {
      fullName,
      companyName,
      businessEmail,
      country,
      phoneWhatsapp,
      productInterestedIn,
      productSlug,
      requiredQuantity,
      message,
      sourcePage,
      website, // honeypot field
    } = req.body || {};

    // Honeypot spam protection
    if (website && String(website).trim().length > 0) {
      return res.status(400).json({ error: 'Invalid submission detected.' });
    }

    const errors = [];
    if (!fullName || String(fullName).trim().length < 2) errors.push('Full Name is required.');
    if (!companyName || String(companyName).trim().length < 2) errors.push('Company Name is required.');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!businessEmail || !emailRegex.test(String(businessEmail).trim())) {
      errors.push('A valid Business Email is required.');
    }
    if (!country || String(country).trim().length < 2) errors.push('Country is required.');
    if (!phoneWhatsapp || String(phoneWhatsapp).trim().length < 6) {
      errors.push('Phone / WhatsApp number is required.');
    }
    if (!productInterestedIn || String(productInterestedIn).trim().length < 2) {
      errors.push('Please select a product of interest.');
    }
    if (!requiredQuantity || String(requiredQuantity).trim().length < 1) {
      errors.push('Required Quantity is required.');
    }

    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(' '), errors });
    }

    const inquiryRecord = await Repositories.inquiries.create({
      fullName: String(fullName).trim(),
      companyName: String(companyName).trim(),
      businessEmail: String(businessEmail).trim().toLowerCase(),
      country: String(country).trim(),
      phoneWhatsapp: String(phoneWhatsapp).trim(),
      productInterestedIn: String(productInterestedIn).trim(),
      productSlug: productSlug ? String(productSlug).trim() : '',
      requiredQuantity: String(requiredQuantity).trim(),
      message: message ? String(message).trim() : '',
      sourcePage: sourcePage ? String(sourcePage).trim() : 'contact',
      status: 'new',
      crmSyncStatus: 'pending',
      emailNotificationSent: false,
    });

    const [emailResult, crmResult] = await Promise.all([
      sendInquiryNotification(inquiryRecord),
      syncInquiryToCrm(inquiryRecord),
    ]);

    const updated = await Repositories.inquiries.updateById(inquiryRecord.id, {
      emailNotificationSent: Boolean(emailResult.sent),
      crmSyncStatus: crmResult.crmSyncStatus,
      crmReferenceId: crmResult.crmReferenceId,
    });

    res.status(201).json({
      message:
        'Thank you. Your B2B inquiry has been recorded and our export desk will respond shortly.',
      data: {
        id: updated.id,
        createdAt: updated.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

// Chatbot Endpoint
router.post('/chatbot', chatLimiter, async (req, res, next) => {
  try {
    const { message } = req.body || {};
    const result = await generateChatbotReply(message);
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
});

export default router;
