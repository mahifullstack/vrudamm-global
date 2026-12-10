import mongoose, { Model, Schema } from 'mongoose';

const categorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, default: 'Dehydrated Products' },
    categorySlug: { type: String, default: 'dehydrated-products' },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    gallery: [{ type: String }],
    applications: [{ type: String }],
    specifications: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    badge: { type: String, default: 'Export Quality' },
    forms: [
      {
        form: { type: String, required: true },
        size: { type: String, required: true },
        packing: { type: String, required: true },
      },
    ],
    fullForms: [
      {
        form: { type: String, required: true },
        size: { type: String, required: true },
        packing: { type: String, required: true },
      },
    ],
    metrics: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    qualityGrades: [{ type: String }],
    packagingInfo: { type: String, default: '' },
    storageInfo: { type: String, default: '' },
    isFeatured: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
    seoTitle: { type: String, default: '' },
    seoDescription: { type: String, default: '' },
  },
  { timestamps: true }
);

const pageContentSchema = new Schema(
  {
    pageKey: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    heroHeading: { type: String, default: '' },
    heroSubheading: { type: String, default: '' },
    sections: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

const blogPostSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, default: 'Industry Insights' },
    author: { type: String, default: 'Vrudamm Editorial Team' },
    readTime: { type: String, default: '4 min read' },
    image: { type: String, default: '/images/hero-spices.jpg' },
    isPublished: { type: Boolean, default: true },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const faqSchema = new Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true },
    category: { type: String, default: 'General' },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const inquirySchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    businessEmail: { type: String, required: true, trim: true, lowercase: true },
    country: { type: String, required: true, trim: true },
    phoneWhatsapp: { type: String, required: true, trim: true },
    productInterestedIn: { type: String, required: true, trim: true },
    productSlug: { type: String, default: '' },
    requiredQuantity: { type: String, required: true, trim: true },
    message: { type: String, default: '', trim: true },
    sourcePage: { type: String, default: 'contact' },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'quoted', 'archived'],
      default: 'new',
    },
    crmSyncStatus: {
      type: String,
      enum: ['pending', 'synced', 'not_configured', 'failed'],
      default: 'not_configured',
    },
    crmReferenceId: { type: String, default: '' },
    emailNotificationSent: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const seoConfigSchema = new Schema(
  {
    pagePath: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    keywords: { type: String, default: '' },
    ogTitle: { type: String, default: '' },
    ogDescription: { type: String, default: '' },
    canonicalUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

const chatbotKnowledgeSchema = new Schema(
  {
    topic: { type: String, required: true, trim: true },
    keywords: [{ type: String }],
    questionSample: { type: String, default: '' },
    answer: { type: String, required: true },
    suggestedAction: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const adminUserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, default: 'Vrudamm Administrator' },
    role: { type: String, default: 'admin' },
  },
  { timestamps: true }
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getOrCreateModel(name: string, schema: Schema): Model<any> {
  return mongoose.models[name] || mongoose.model(name, schema);
}

export const CategoryModel = getOrCreateModel('Category', categorySchema);
export const ProductModel = getOrCreateModel('Product', productSchema);
export const PageContentModel = getOrCreateModel('PageContent', pageContentSchema);
export const BlogPostModel = getOrCreateModel('BlogPost', blogPostSchema);
export const FaqModel = getOrCreateModel('FAQ', faqSchema);
export const InquiryModel = getOrCreateModel('Inquiry', inquirySchema);
export const SeoConfigModel = getOrCreateModel('SeoConfig', seoConfigSchema);
export const ChatbotKnowledgeModel = getOrCreateModel('ChatbotKnowledge', chatbotKnowledgeSchema);
export const AdminUserModel = getOrCreateModel('AdminUser', adminUserSchema);
