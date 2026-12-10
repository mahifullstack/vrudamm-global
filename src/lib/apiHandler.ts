import { NextResponse } from 'next/server';

export function jsonError(message: string, status = 500, extra?: Record<string, unknown>) {
  return NextResponse.json({ error: message, ...extra }, { status });
}

export function handleRouteError(err: unknown) {
  console.error('[API Error]', err);
  const message = err instanceof Error ? err.message : 'Internal server error';
  const status =
    typeof err === 'object' && err !== null && 'status' in err && typeof (err as { status: unknown }).status === 'number'
      ? (err as { status: number }).status
      : 500;
  return NextResponse.json({ error: message }, { status });
}
