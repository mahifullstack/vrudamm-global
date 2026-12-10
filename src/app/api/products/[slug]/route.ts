import { NextRequest, NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { handleRouteError, jsonError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await ensureInitialized();
    const product = await Repositories.products.findOne({
      slug: params.slug,
      isActive: true,
    });
    if (!product) {
      return jsonError('Product not found', 404);
    }
    return NextResponse.json({ data: product });
  } catch (err) {
    return handleRouteError(err);
  }
}

