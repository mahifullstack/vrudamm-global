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
    const post = await Repositories.blogs.findOne({
      slug: params.slug,
      isPublished: true,
    });
    if (!post) {
      return jsonError('Article not found', 404);
    }
    return NextResponse.json({ data: post });
  } catch (err) {
    return handleRouteError(err);
  }
}

