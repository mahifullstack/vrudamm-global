interface RateBucket {
  count: number;
  resetAt: number;
}

declare global {
  // eslint-disable-next-line no-var
  var _rateLimitBuckets: Map<string, RateBucket> | undefined;
}

function getStore(): Map<string, RateBucket> {
  if (!global._rateLimitBuckets) {
    global._rateLimitBuckets = new Map();
  }
  return global._rateLimitBuckets;
}

export function checkRateLimit(
  key: string,
  { windowMs, max }: { windowMs: number; max: number }
): { allowed: boolean; remaining: number; resetAt: number } {
  const store = getStore();
  const now = Date.now();
  const existing = store.get(key);

  if (!existing || existing.resetAt <= now) {
    const next: RateBucket = { count: 1, resetAt: now + windowMs };
    store.set(key, next);
    return { allowed: true, remaining: max - 1, resetAt: next.resetAt };
  }

  if (existing.count >= max) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return { allowed: true, remaining: max - existing.count, resetAt: existing.resetAt };
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return headers.get('x-real-ip') || '127.0.0.1';
}
