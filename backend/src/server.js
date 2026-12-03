import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { connectDB, getDbMode } from './config/db.js';
import { seedIfEmpty } from './seed/seedData.js';
import { Repositories } from './models/repository.js';
import publicRoutes from './routes/publicRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.set('trust proxy', 1);
const PORT = Number(process.env.PORT || 5000);
const DEFAULT_FRONTEND_URL = 'https://vrudamm-global.vercel.app';
const SITE_URL = (
  process.env.SITE_URL ||
  (process.env.VERCEL || process.env.NODE_ENV === 'production'
    ? DEFAULT_FRONTEND_URL
    : `http://localhost:${PORT}`)
).replace(/\/+$/, '');

const allowedOrigins = new Set(
  [
    DEFAULT_FRONTEND_URL,
    'http://localhost:5173',
    ...(process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : []),
  ]
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean)
);

const VERCEL_PREVIEW_ORIGIN_REGEX = /^https:\/\/vrudamm-global(-[a-z0-9-]+)?\.vercel\.app$/i;

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/+$/, '');
      if (allowedOrigins.has(normalized) || VERCEL_PREVIEW_ORIGIN_REGEX.test(normalized)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
    optionsSuccessStatus: 204,
  })
);
app.use(express.json({ limit: '2mb' }));

let initPromise = null;
function ensureInitialized() {
  if (!initPromise) {
    initPromise = (async () => {
      await connectDB();
      const seedRes = await seedIfEmpty();
      console.log('[Init]', seedRes.message);
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

app.use(async (req, res, next) => {
  try {
    await ensureInitialized();
    next();
  } catch (err) {
    next(err);
  }
});

function buildHealthPayload() {
  return {
    status: 'ok',
    message: 'Vrudamm Global backend API is running.',
    brand: 'Vrudamm Global',
    dbMode: getDbMode(),
    timestamp: new Date().toISOString(),
  };
}

// Health check
app.get('/api/health', (req, res) => {
  res.json(buildHealthPayload());
});

// Dynamic XML Sitemap
app.get('/sitemap.xml', async (req, res) => {
  try {
    const [products, blogs] = await Promise.all([
      Repositories.products.findAll({ isActive: true }),
      Repositories.blogs.findAll({ isPublished: true }),
    ]);

    const staticPaths = [
      '/',
      '/about',
      '/products',
      '/quality-assurance',
      '/our-process',
      '/global-presence',
      '/insights',
      '/faq',
      '/contact',
      '/privacy-policy',
      '/terms',
    ];

    const urls = [
      ...staticPaths.map((p) => `${SITE_URL}${p}`),
      ...products.map((p) => `${SITE_URL}/products/${p.slug}`),
      ...blogs.map((b) => `${SITE_URL}/insights/${b.slug}`),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u}</loc>
    <changefreq>weekly</changefreq>
    <priority>${u === `${SITE_URL}/` ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    res.status(500).send('Unable to generate sitemap');
  }
});

// Robots.txt (SEO + AI Crawlers)
app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send(`User-agent: *
Allow: /
Disallow: /admin

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`);
});

// GEO: llms.txt & llms-full.txt
app.get('/llms.txt', async (req, res) => {
  const products = await Repositories.products.findAll({ isActive: true });
  res.type('text/plain');
  res.send(`# Vrudamm Global
> Naturally Sourced. Carefully Dehydrated. Globally Delivered.

Vrudamm Global is an international B2B food export company specializing in dehydrated onion and garlic ingredients for food manufacturers, seasoning companies, snack makers, and wholesale importers.

## Core Product Catalog (Dehydrated Products)
${products.map((p) => `- [${p.name}](${SITE_URL}/products/${p.slug}): ${p.shortDescription}`).join('\n')}

## Key Pages
- [About Us](${SITE_URL}/about)
- [Products](${SITE_URL}/products)
- [Quality Assurance](${SITE_URL}/quality-assurance)
- [Our Process](${SITE_URL}/our-process)
- [Global Presence](${SITE_URL}/global-presence)
- [Insights](${SITE_URL}/insights)
- [FAQ](${SITE_URL}/faq)
- [Contact & B2B Quotes](${SITE_URL}/contact)
`);
});

app.get('/llms-full.txt', async (req, res) => {
  const [products, faqs] = await Promise.all([
    Repositories.products.findAll({ isActive: true }),
    Repositories.faqs.findAll({ isActive: true }, { order: 1 }),
  ]);
  res.type('text/plain');
  res.send(`# Vrudamm Global — Complete B2B Product & Export Overview

## Company Overview
Brand: Vrudamm Global
Industry: Dehydrated Food Products & International Food Export
Target Buyers: Food Manufacturers, Seasoning Companies, Snack Manufacturers, Food Processing Industries, Importers & Distributors.

## Products
${products
  .map(
    (p) => `### ${p.name}
URL: ${SITE_URL}/products/${p.slug}
Description: ${p.description}
Applications: ${(p.applications || []).join(', ')}
Packaging: ${p.packagingInfo}
Storage: ${p.storageInfo}
`
  )
  .join('\n')}

## Frequently Asked Questions
${faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}
`);
});

// API Routes
app.use('/api', publicRoutes);
app.use('/api/admin', adminRoutes);

// Serve built frontend in production with dynamic meta-tag injection,
// otherwise expose a root GET / health-check endpoint for standalone backend deployments.
const frontendDist = path.resolve(__dirname, '../../frontend/dist');
if (!process.env.VERCEL && fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', async (req, res) => {
    try {
      let html = fs.readFileSync(path.join(frontendDist, 'index.html'), 'utf-8');
      const seo = await Repositories.seo.findOne({ pagePath: req.path });
      if (seo) {
        html = html.replace(/<title>.*?<\/title>/, `<title>${seo.title}</title>`);
        html = html.replace(
          /<meta name="description" content=".*?" \/>/,
          `<meta name="description" content="${seo.description}" />`
        );
      }
      res.send(html);
    } catch {
      res.sendFile(path.join(frontendDist, 'index.html'));
    }
  });
} else {
  app.get('/', (req, res) => {
    res.json(buildHealthPayload());
  });
}

// Centralized error handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

if (!process.env.VERCEL) {
  ensureInitialized()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`[Server] Vrudamm Global backend running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('[Init Error]', err);
      process.exit(1);
    });
}

export default app;
