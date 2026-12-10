import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { handleRouteError, jsonError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

function toSlug(text: unknown): string {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const SORT_MAP: Record<string, Record<string, 1 | -1>> = {
  products: { createdAt: 1 },
  categories: { createdAt: 1 },
  pages: { pageKey: 1 },
  blogs: { createdAt: -1 },
  faqs: { order: 1 },
  inquiries: { createdAt: -1 },
  seo: { pagePath: 1 },
  chatbot: { topic: 1 },
};

export async function GET(
  _req: NextRequest,
  { params }: { params: { resource: string } }
) {
  try {
    const resource = params.resource as keyof typeof Repositories;
    if (!SORT_MAP[resource]) {
      return jsonError('Unknown admin resource', 404);
    }
    await ensureInitialized();
    const data = await Repositories[resource].findAll({}, SORT_MAP[resource]);
    return NextResponse.json({ data });
  } catch (err) {
    return handleRouteError(err);
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: { resource: string } }
) {
  try {
    const resource = params.resource;
    if (!SORT_MAP[resource]) {
      return jsonError('Unknown admin resource', 404);
    }
    await ensureInitialized();
    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;

    if (resource === 'products') {
      if (!body.name || !body.shortDescription || !body.description) {
        return jsonError('Name, short description, and description are required.', 400);
      }
      const slug = body.slug ? toSlug(body.slug) : toSlug(body.name);
      const created = await Repositories.products.create({
        ...body,
        slug,
        category: body.category || 'Dehydrated Products',
        categorySlug: toSlug(body.category || 'Dehydrated Products'),
        image: body.image || '/images/hero-spices.jpg',
        badge: body.badge || 'Export Quality',
        applications: Array.isArray(body.applications) ? body.applications : [],
        specifications: Array.isArray(body.specifications) ? body.specifications : [],
        forms: Array.isArray(body.forms) ? body.forms : [],
        fullForms: Array.isArray(body.fullForms) ? body.fullForms : [],
        metrics: Array.isArray(body.metrics) ? body.metrics : [],
        qualityGrades: Array.isArray(body.qualityGrades) ? body.qualityGrades : [],
        isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
        isFeatured: body.isFeatured !== undefined ? Boolean(body.isFeatured) : true,
      });
      revalidatePath('/', 'layout');
      return NextResponse.json({ data: created }, { status: 201 });
    }

    if (resource === 'categories') {
      if (!body.name) return jsonError('Category name is required.', 400);
      const created = await Repositories.categories.create({
        name: String(body.name).trim(),
        slug: toSlug(body.name),
        description: body.description || '',
        isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
      });
      revalidatePath('/', 'layout');
      return NextResponse.json({ data: created }, { status: 201 });
    }

    if (resource === 'blogs') {
      if (!body.title || !body.excerpt || !body.content) {
        return jsonError('Title, excerpt, and content are required.', 400);
      }
      const created = await Repositories.blogs.create({
        ...body,
        slug: body.slug ? toSlug(body.slug) : toSlug(body.title),
        image: body.image || '/images/hero-spices.jpg',
        isPublished: body.isPublished !== undefined ? Boolean(body.isPublished) : true,
      });
      revalidatePath('/', 'layout');
      return NextResponse.json({ data: created }, { status: 201 });
    }

    if (resource === 'faqs') {
      if (!body.question || !body.answer) {
        return jsonError('Question and answer are required.', 400);
      }
      const created = await Repositories.faqs.create({
        ...body,
        order: Number(body.order || 0),
        isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
      });
      revalidatePath('/', 'layout');
      return NextResponse.json({ data: created }, { status: 201 });
    }

    if (resource === 'seo') {
      const created = await Repositories.seo.create(body);
      revalidatePath('/', 'layout');
      return NextResponse.json({ data: created }, { status: 201 });
    }

    if (resource === 'chatbot') {
      if (!body.topic || !body.answer) {
        return jsonError('Topic and answer are required.', 400);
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
      return NextResponse.json({ data: created }, { status: 201 });
    }

    return jsonError(`POST not supported for ${resource}`, 405);
  } catch (err) {
    return handleRouteError(err);
  }
}

