import { NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { getDbMode } from '@/lib/db';
import { handleRouteError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureInitialized();
    return NextResponse.json({
      status: 'ok',
      message: 'Vrudamm Global API is running.',
      brand: 'Vrudamm Global',
      dbMode: getDbMode(),
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return handleRouteError(err);
  }
}

