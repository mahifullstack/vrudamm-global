import express from 'express';
import bcrypt from 'bcryptjs';
import { Repositories } from '../models/repository.js';
import { requireAdminAuth, signAdminToken } from '../middleware/auth.js';

const router = express.Router();

function toSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Admin Login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    const admin = await Repositories.admins.findOne({ email: String(email).trim().toLowerCase() });
    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }
    const valid = await bcrypt.compare(String(password), admin.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }
    const token = signAdminToken(admin);
    res.json({
      token,
      admin: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
    });
  } catch (err) {
    next(err);
  }
});

// All routes below require Admin JWT
router.use(requireAdminAuth);

// Dashboard Summary
router.get('/dashboard', async (req, res, next) => {
  try {
    const [products, categories, inquiries, blogs, faqs, knowledge] = await Promise.all([
      Repositories.products.count(),
      Repositories.categories.count(),
      Repositories.inquiries.findAll({}, { createdAt: -1 }),
      Repositories.blogs.count(),
      Repositories.faqs.count(),
      Repositories.chatbot.count(),
    ]);

    const newInquiries = inquiries.filter((i) => i.status === 'new').length;
    res.json({
      data: {
        counts: {
          products,
          categories,
          inquiries: inquiries.length,
          newInquiries,
          blogs,
          faqs,
          knowledge,
        },
        recentInquiries: inquiries.slice(0, 6),
      },
    });
  } catch (err) {
    next(err);
  }
});

// Products CRUD
router.get('/products', async (req, res, next) => {
  try {
    res.json({ data: await Repositories.products.findAll({}, { createdAt: -1 }) });
  } catch (err) {
    next(err);
  }
});

router.post('/products', async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.name || !body.shortDescription || !body.description) {
      return res.status(400).json({ error: 'Name, short description, and description are required.' });
    }
    const slug = body.slug ? toSlug(body.slug) : toSlug(body.name);
    const created = await Repositories.products.create({
      ...body,
      slug,
      category: body.category || 'Dehydrated Products',
      categorySlug: toSlug(body.category || 'Dehydrated Products'),
      image: body.image || '/images/hero-spices.jpg',
      applications: Array.isArray(body.applications) ? body.applications : [],
      specifications: Array.isArray(body.specifications) ? body.specifications : [],
      isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
      isFeatured: body.isFeatured !== undefined ? Boolean(body.isFeatured) : true,
    });
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/products/:id', async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (body.name && !body.slug) body.slug = toSlug(body.name);
    if (body.category) body.categorySlug = toSlug(body.category);
    const updated = await Repositories.products.updateById(req.params.id, body);
    if (!updated) return res.status(404).json({ error: 'Product not found' });
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/products/:id', async (req, res, next) => {
  try {
    const ok = await Repositories.products.deleteById(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
});

// Categories CRUD
router.get('/categories', async (req, res, next) => {
  try {
    res.json({ data: await Repositories.categories.findAll({}, { name: 1 }) });
  } catch (err) {
    next(err);
  }
});

router.post('/categories', async (req, res, next) => {
  try {
    const { name, description, isActive } = req.body || {};
    if (!name) return res.status(400).json({ error: 'Category name is required.' });
    const created = await Repositories.categories.create({
      name: String(name).trim(),
      slug: toSlug(name),
      description: description || '',
      isActive: isActive !== undefined ? Boolean(isActive) : true,
    });
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/categories/:id', async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (body.name) body.slug = toSlug(body.name);
    const updated = await Repositories.categories.updateById(req.params.id, body);
    if (!updated) return res.status(404).json({ error: 'Category not found' });
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/categories/:id', async (req, res, next) => {
  try {
    const ok = await Repositories.categories.deleteById(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Category not found' });
    res.json({ message: 'Category deleted' });
  } catch (err) {
    next(err);
  }
});

// Page Content CRUD
router.get('/pages', async (req, res, next) => {
  try {
    res.json({ data: await Repositories.pages.findAll({}, { pageKey: 1 }) });
  } catch (err) {
    next(err);
  }
});

router.put('/pages/:id', async (req, res, next) => {
  try {
    const updated = await Repositories.pages.updateById(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Page not found' });
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

// Blog CRUD
router.get('/blogs', async (req, res, next) => {
  try {
    res.json({ data: await Repositories.blogs.findAll({}, { createdAt: -1 }) });
  } catch (err) {
    next(err);
  }
});

router.post('/blogs', async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.title || !body.excerpt || !body.content) {
      return res.status(400).json({ error: 'Title, excerpt, and content are required.' });
    }
    const created = await Repositories.blogs.create({
      ...body,
      slug: body.slug ? toSlug(body.slug) : toSlug(body.title),
      image: body.image || '/images/hero-spices.jpg',
      isPublished: body.isPublished !== undefined ? Boolean(body.isPublished) : true,
    });
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/blogs/:id', async (req, res, next) => {
  try {
    const updated = await Repositories.blogs.updateById(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Blog post not found' });
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/blogs/:id', async (req, res, next) => {
  try {
    const ok = await Repositories.blogs.deleteById(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Blog post not found' });
    res.json({ message: 'Blog post deleted' });
  } catch (err) {
    next(err);
  }
});

// FAQ CRUD
router.get('/faqs', async (req, res, next) => {
  try {
    res.json({ data: await Repositories.faqs.findAll({}, { order: 1 }) });
  } catch (err) {
    next(err);
  }
});

router.post('/faqs', async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.question || !body.answer) {
      return res.status(400).json({ error: 'Question and answer are required.' });
    }
    const created = await Repositories.faqs.create({
      ...body,
      order: Number(body.order || 0),
      isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
    });
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/faqs/:id', async (req, res, next) => {
  try {
    const updated = await Repositories.faqs.updateById(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'FAQ not found' });
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/faqs/:id', async (req, res, next) => {
  try {
    const ok = await Repositories.faqs.deleteById(req.params.id);
    if (!ok) return res.status(404).json({ error: 'FAQ not found' });
    res.json({ message: 'FAQ deleted' });
  } catch (err) {
    next(err);
  }
});

// Inquiries Management + CSV Export
router.get('/inquiries', async (req, res, next) => {
  try {
    res.json({ data: await Repositories.inquiries.findAll({}, { createdAt: -1 }) });
  } catch (err) {
    next(err);
  }
});

router.get('/inquiries/export/csv', async (req, res, next) => {
  try {
    const inquiries = await Repositories.inquiries.findAll({}, { createdAt: -1 });
    const headers = [
      'ID',
      'Full Name',
      'Company',
      'Email',
      'Country',
      'Phone/WhatsApp',
      'Product',
      'Quantity',
      'Status',
      'Created At',
    ];
    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = inquiries.map((i) =>
      [
        i.id,
        i.fullName,
        i.companyName,
        i.businessEmail,
        i.country,
        i.phoneWhatsapp,
        i.productInterestedIn,
        i.requiredQuantity,
        i.status,
        i.createdAt,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="vrudamm-global-inquiries.csv"');
    res.send(csv);
  } catch (err) {
    next(err);
  }
});

router.put('/inquiries/:id', async (req, res, next) => {
  try {
    const updated = await Repositories.inquiries.updateById(req.params.id, {
      status: req.body.status,
    });
    if (!updated) return res.status(404).json({ error: 'Inquiry not found' });
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/inquiries/:id', async (req, res, next) => {
  try {
    const ok = await Repositories.inquiries.deleteById(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Inquiry not found' });
    res.json({ message: 'Inquiry deleted' });
  } catch (err) {
    next(err);
  }
});

// SEO Management
router.get('/seo', async (req, res, next) => {
  try {
    res.json({ data: await Repositories.seo.findAll({}, { pagePath: 1 }) });
  } catch (err) {
    next(err);
  }
});

router.post('/seo', async (req, res, next) => {
  try {
    const created = await Repositories.seo.create(req.body);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/seo/:id', async (req, res, next) => {
  try {
    const updated = await Repositories.seo.updateById(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'SEO entry not found' });
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

// Chatbot Knowledge Management
router.get('/chatbot', async (req, res, next) => {
  try {
    res.json({ data: await Repositories.chatbot.findAll({}, { topic: 1 }) });
  } catch (err) {
    next(err);
  }
});

router.post('/chatbot', async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.topic || !body.answer) {
      return res.status(400).json({ error: 'Topic and answer are required.' });
    }
    const keywords = Array.isArray(body.keywords)
      ? body.keywords
      : String(body.keywords || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
    const created = await Repositories.chatbot.create({
      ...body,
      keywords,
      isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
    });
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/chatbot/:id', async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (typeof body.keywords === 'string') {
      body.keywords = body.keywords
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
    const updated = await Repositories.chatbot.updateById(req.params.id, body);
    if (!updated) return res.status(404).json({ error: 'Knowledge entry not found' });
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/chatbot/:id', async (req, res, next) => {
  try {
    const ok = await Repositories.chatbot.deleteById(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Knowledge entry not found' });
    res.json({ message: 'Knowledge entry deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
