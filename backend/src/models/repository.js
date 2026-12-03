import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { getDbMode } from '../config/db.js';
import {
  AdminUserModel,
  BlogPostModel,
  CategoryModel,
  ChatbotKnowledgeModel,
  FaqModel,
  InquiryModel,
  PageContentModel,
  ProductModel,
  SeoConfigModel,
} from './schemas.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.VERCEL ? '/tmp/vrudamm-data' : path.resolve(__dirname, '../../data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

const COLLECTIONS = {
  categories: CategoryModel,
  products: ProductModel,
  pages: PageContentModel,
  blogs: BlogPostModel,
  faqs: FaqModel,
  inquiries: InquiryModel,
  seo: SeoConfigModel,
  chatbot: ChatbotKnowledgeModel,
  admins: AdminUserModel,
};

function ensureStoreFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial = {};
    for (const key of Object.keys(COLLECTIONS)) {
      initial[key] = [];
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
  }
}

function readStore() {
  ensureStoreFile();
  const raw = fs.readFileSync(DB_FILE, 'utf-8');
  return JSON.parse(raw);
}

function writeStore(data) {
  ensureStoreFile();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function matchesQuery(item, query = {}) {
  return Object.entries(query).every(([key, value]) => {
    if (value === undefined) return true;
    return item[key] === value;
  });
}

export function createRepository(collectionName) {
  const Model = COLLECTIONS[collectionName];
  if (!Model) {
    throw new Error(`Unknown collection: ${collectionName}`);
  }

  return {
    async findAll(query = {}, sortBy = { createdAt: -1 }) {
      if (getDbMode() === 'mongodb') {
        const docs = await Model.find(query).sort(sortBy).lean();
        return docs.map((d) => ({ ...d, id: d._id.toString() }));
      }
      const store = readStore();
      const items = (store[collectionName] || []).filter((item) => matchesQuery(item, query));
      const [sortKey, sortDir] = Object.entries(sortBy)[0] || ['createdAt', -1];
      return items.sort((a, b) => {
        const av = a[sortKey] ?? '';
        const bv = b[sortKey] ?? '';
        if (av < bv) return sortDir === 1 ? -1 : 1;
        if (av > bv) return sortDir === 1 ? 1 : -1;
        return 0;
      });
    },

    async findOne(query = {}) {
      if (getDbMode() === 'mongodb') {
        const doc = await Model.findOne(query).lean();
        return doc ? { ...doc, id: doc._id.toString() } : null;
      }
      const store = readStore();
      return (store[collectionName] || []).find((item) => matchesQuery(item, query)) || null;
    },

    async findById(id) {
      if (getDbMode() === 'mongodb') {
        const doc = await Model.findById(id).lean();
        return doc ? { ...doc, id: doc._id.toString() } : null;
      }
      const store = readStore();
      return (store[collectionName] || []).find((item) => item.id === id || item._id === id) || null;
    },

    async create(payload) {
      if (getDbMode() === 'mongodb') {
        const doc = await Model.create(payload);
        const obj = doc.toObject();
        return { ...obj, id: obj._id.toString() };
      }
      const store = readStore();
      const now = new Date().toISOString();
      const id = crypto.randomUUID();
      const record = { ...payload, id, _id: id, createdAt: now, updatedAt: now };
      store[collectionName] = store[collectionName] || [];
      store[collectionName].push(record);
      writeStore(store);
      return record;
    },

    async updateById(id, payload) {
      if (getDbMode() === 'mongodb') {
        const doc = await Model.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
        return doc ? { ...doc, id: doc._id.toString() } : null;
      }
      const store = readStore();
      const list = store[collectionName] || [];
      const idx = list.findIndex((item) => item.id === id || item._id === id);
      if (idx === -1) return null;
      list[idx] = { ...list[idx], ...payload, updatedAt: new Date().toISOString() };
      store[collectionName] = list;
      writeStore(store);
      return list[idx];
    },

    async deleteById(id) {
      if (getDbMode() === 'mongodb') {
        const doc = await Model.findByIdAndDelete(id).lean();
        return Boolean(doc);
      }
      const store = readStore();
      const list = store[collectionName] || [];
      const next = list.filter((item) => item.id !== id && item._id !== id);
      if (next.length === list.length) return false;
      store[collectionName] = next;
      writeStore(store);
      return true;
    },

    async count(query = {}) {
      if (getDbMode() === 'mongodb') {
        return Model.countDocuments(query);
      }
      const store = readStore();
      return (store[collectionName] || []).filter((item) => matchesQuery(item, query)).length;
    },
  };
}

export const Repositories = {
  categories: createRepository('categories'),
  products: createRepository('products'),
  pages: createRepository('pages'),
  blogs: createRepository('blogs'),
  faqs: createRepository('faqs'),
  inquiries: createRepository('inquiries'),
  seo: createRepository('seo'),
  chatbot: createRepository('chatbot'),
  admins: createRepository('admins'),
};
