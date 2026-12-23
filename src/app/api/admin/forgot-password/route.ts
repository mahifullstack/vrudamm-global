import crypto from 'crypto';
import { SignJWT } from 'jose';
import { NextRequest, NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { sendAdminOtpEmail } from '@/lib/services/emailService';
import { handleRouteError, jsonError } from '@/lib/apiHandler';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export const RESET_OTP_COOKIE = 'vrudamm_reset_otp';

function getSecretKey(): Uint8Array {
  const secret = process.env.JWT_SECRET || 'vrudamm_demo_jwt_secret_change_in_prod';
  return new TextEncoder().encode(secret);
}

export async function POST(req: NextRequest) {
  try {
    await ensureInitialized();
    const { email } = (await req.json().catch(() => ({}))) as { email?: string };
    const normalizedEmail = String(email || '').trim().toLowerCase();

    if (!normalizedEmail) {
      return jsonError('Email is required.', 400);
    }

    const admin = await Repositories.admins.findOne({ email: normalizedEmail });
    if (!admin) {
      return jsonError('No admin account found with this email.', 404);
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const otpHash = crypto.createHash('sha256').update(otp).digest('hex');

    const otpToken = await new SignJWT({
      email: normalizedEmail,
      otpHash,
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('10m')
      .sign(getSecretKey());

    const mailResult = await sendAdminOtpEmail(normalizedEmail, otp);
    if (!mailResult.sent && mailResult.mode === 'smtp-error') {
      return jsonError('Failed to send OTP email. Please check SMTP configuration.', 500);
    }

    const response = NextResponse.json({
      ok: true,
      message: `OTP sent to ${normalizedEmail}. Please check your inbox (and spam folder).`,
    });

    response.cookies.set(RESET_OTP_COOKIE, otpToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 10 * 60,
    });

    return response;
  } catch (err) {
    return handleRouteError(err);
  }
}
