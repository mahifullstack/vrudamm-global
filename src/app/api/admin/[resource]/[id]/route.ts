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

const VALID_RESOURCES = new Set([
  'products',
  'categories',
  'pages',
  'blogs',
  'faqs',
  'inquiries',
  'seo',
  'chatbot',
]);

export async function PUT(
  req: NextRequest,
  { params }: { params: { resource: string; id: string } }
) {
  try {
    const { resource, id } = params;
    if (!VALID_RESOURCES.has(resource)) {
      return jsonError('Unknown admin resource', 404);
    }
    await ensureInitialized();
    const rawBody = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    let body: Record<string, unknown> = { ...rawBody };
    delete body._id;
    delete body.id;
    delete body.createdAt;
    delete body.updatedAt;
    delete body.__v;

    if (resource === 'products') {
      if (body.name && !body.slug) body.slug = toSlug(body.name);
      if (body.category) body.categorySlug = toSlug(body.category);
    } else if (resource === 'categories') {
      if (body.name) body.slug = toSlug(body.name);
    } else if (resource === 'inquiries') {
      body = { status: body.status };
    } else if (resource === 'chatbot' && typeof body.keywords === 'string') {
      body.keywords = body.keywords
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    const repo = Repositories[resource as keyof typeof Repositories];
    const updated = await repo.updateById(id, body);
    if (!updated) {
      return jsonError(`${resource} record not found`, 404);
    }
    revalidatePath('/', 'layout');
    return NextResponse.json({ data: updated });
  } catch (err) {
    return handleRouteError(err);
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { resource: string; id: string } }
) {
  try {
    const { resource, id } = params;
    if (!VALID_RESOURCES.has(resource) || resource === 'pages' || resource === 'seo') {
      return jsonError('Operation not supported for resource', 404);
    }
    await ensureInitialized();
    const repo = Repositories[resource as keyof typeof Repositories];
    const ok = await repo.deleteById(id);
    if (!ok) {
      return jsonError(`${resource} record not found`, 404);
    }
    revalidatePath('/', 'layout');
    return NextResponse.json({ message: `${resource} deleted` });
  } catch (err) {
    return handleRouteError(err);
  }
}

