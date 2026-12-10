import { NextRequest, NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { handleRouteError, jsonError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  { params }: { params: { pageKey: string } }
) {
  try {
    await ensureInitialized();
    const page = await Repositories.pages.findOne({ pageKey: params.pageKey });
    if (!page) {
      return jsonError('Page content not found', 404);
    }
    return NextResponse.json({ data: page });
  } catch (err) {
    return handleRouteError(err);
  }
}

