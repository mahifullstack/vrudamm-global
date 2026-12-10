import { NextRequest, NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { handleRouteError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    await ensureInitialized();
    const { searchParams } = new URL(req.url);
    const pagePath = searchParams.get('path');
    if (pagePath) {
      const seo = await Repositories.seo.findOne({ pagePath: String(pagePath) });
      return NextResponse.json({ data: seo });
    }
    const allSeo = await Repositories.seo.findAll();
    return NextResponse.json({ data: allSeo });
  } catch (err) {
    return handleRouteError(err);
  }
}

