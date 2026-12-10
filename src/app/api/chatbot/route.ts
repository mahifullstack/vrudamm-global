import { NextRequest, NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { generateChatbotReply } from '@/lib/services/chatbotService';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { handleRouteError, jsonError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rate = checkRateLimit(`chat:${ip}`, {
      windowMs: 5 * 60 * 1000,
      max: 40,
    });
    if (!rate.allowed) {
      return jsonError(
        'Too many messages sent. Please pause briefly before continuing.',
        429
      );
    }

    await ensureInitialized();
    const body = (await req.json().catch(() => ({}))) as { message?: unknown };
    const result = await generateChatbotReply(body.message);
    return NextResponse.json({ data: result });
  } catch (err) {
    return handleRouteError(err);
  }
}

