import { NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { handleRouteError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureInitialized();
    const faqs = await Repositories.faqs.findAll({ isActive: true }, { order: 1 });
    return NextResponse.json({ data: faqs });
  } catch (err) {
    return handleRouteError(err);
  }
}

