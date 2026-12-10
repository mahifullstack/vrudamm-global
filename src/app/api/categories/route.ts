import { NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { handleRouteError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureInitialized();
    const categories = await Repositories.categories.findAll({ isActive: true }, { createdAt: 1 });
    return NextResponse.json({ data: categories });
  } catch (err) {
    return handleRouteError(err);
  }
}

