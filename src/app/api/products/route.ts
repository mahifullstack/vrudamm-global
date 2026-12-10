import { NextRequest, NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { handleRouteError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    await ensureInitialized();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');

    let products = await Repositories.products.findAll({ isActive: true }, { createdAt: 1 });
    if (category) {
      products = products.filter(
        (p) =>
          p.categorySlug === category ||
          String(p.category || '').toLowerCase() === String(category).toLowerCase()
      );
    }
    if (featured === 'true') {
      products = products.filter((p) => Boolean(p.isFeatured));
    }
    if (search) {
      const q = String(search).toLowerCase();
      products = products.filter(
        (p) =>
          String(p.name || '').toLowerCase().includes(q) ||
          String(p.shortDescription || '').toLowerCase().includes(q) ||
          String(p.description || '').toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ data: products });
  } catch (err) {
    return handleRouteError(err);
  }
}

