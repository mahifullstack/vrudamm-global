import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { connectDB } from '../src/lib/db';
import { CategoryModel, PageContentModel, ProductModel } from '../src/lib/models/schemas';
import { CORE_CATEGORIES, CORE_PAGES, CORE_PRODUCTS } from '../src/lib/seed/seedData';

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf-8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvLocal();

async function run() {
  const mongoOk = await connectDB();
  const baseTime = Date.now();

  if (mongoOk) {
    await CategoryModel.deleteMany({});
    for (let i = 0; i < CORE_CATEGORIES.length; i++) {
      const ts = new Date(baseTime + i * 1000);
      await CategoryModel.create({
        ...CORE_CATEGORIES[i],
        createdAt: ts,
        updatedAt: ts,
      });
    }

    await ProductModel.deleteMany({});
    for (let i = 0; i < CORE_PRODUCTS.length; i++) {
      const ts = new Date(baseTime + i * 1000);
      await ProductModel.create({
        ...CORE_PRODUCTS[i],
        createdAt: ts,
        updatedAt: ts,
      });
    }

    await PageContentModel.deleteMany({});
    for (let i = 0; i < CORE_PAGES.length; i++) {
      const ts = new Date(baseTime + i * 1000);
      await PageContentModel.create({
        ...CORE_PAGES[i],
        createdAt: ts,
        updatedAt: ts,
      });
    }
    console.log(
      `[Sync] Synced ${CORE_CATEGORIES.length} categories, ${CORE_PRODUCTS.length} products, and ${CORE_PAGES.length} pages into MongoDB.`
    );
  }

  const dbPath = path.resolve(process.cwd(), 'data', 'db.json');
  if (fs.existsSync(dbPath)) {
    const store = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
    store.categories = CORE_CATEGORIES.map((c, i) => {
      const id = crypto.randomUUID();
      const ts = new Date(baseTime + i * 1000).toISOString();
      return { ...c, id, _id: id, createdAt: ts, updatedAt: ts };
    });
    store.products = CORE_PRODUCTS.map((p, i) => {
      const id = crypto.randomUUID();
      const ts = new Date(baseTime + i * 1000).toISOString();
      return { ...p, id, _id: id, createdAt: ts, updatedAt: ts };
    });
    store.pages = CORE_PAGES.map((pg, i) => {
      const id = crypto.randomUUID();
      const ts = new Date(baseTime + i * 1000).toISOString();
      return { ...pg, id, _id: id, createdAt: ts, updatedAt: ts };
    });
    fs.writeFileSync(dbPath, JSON.stringify(store, null, 2), 'utf-8');
    console.log(
      `[Sync] Synced ${CORE_CATEGORIES.length} categories, ${CORE_PRODUCTS.length} products, and ${CORE_PAGES.length} pages into data/db.json.`
    );
  }

  process.exit(0);
}

run().catch((err) => {
  console.error('[Sync] Failed:', err);
  process.exit(1);
});
