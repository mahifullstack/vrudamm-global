import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { jwtVerify } from 'jose';
import { NextRequest, NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { handleRouteError, jsonError } from '@/lib/apiHandler';
import { RESET_OTP_COOKIE } from '../forgot-password/route';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function getSecretKey(): Uint8Array {
  const secret = process.env.JWT_SECRET || 'vrudamm_demo_jwt_secret_change_in_prod';
  return new TextEncoder().encode(secret);
}

export async function POST(req: NextRequest) {
  try {
    await ensureInitialized();
    const { email, otp, newPassword } = (await req.json().catch(() => ({}))) as {
      email?: string;
      otp?: string;
      newPassword?: string;
    };

    const normalizedEmail = String(email || '').trim().toLowerCase();
    const cleanOtp = String(otp || '').trim();
    const cleanPassword = String(newPassword || '');

    if (!normalizedEmail || !cleanOtp || !cleanPassword) {
      return jsonError('Email, OTP, and new password are required.', 400);
    }

    if (cleanPassword.length < 6) {
      return jsonError('New password must be at least 6 characters.', 400);
    }

    const otpToken = req.cookies.get(RESET_OTP_COOKIE)?.value;
    if (!otpToken) {
      return jsonError('OTP expired or not requested. Please request a new OTP.', 400);
    }

    let payload: { email?: string; otpHash?: string };
    try {
      const verified = await jwtVerify(otpToken, getSecretKey());
      payload = verified.payload as { email?: string; otpHash?: string };
    } catch {
      return jsonError('OTP expired or invalid. Please request a new OTP.', 400);
    }

    if (payload.email !== normalizedEmail) {
      return jsonError('Email does not match the OTP request.', 400);
    }

    const incomingHash = crypto.createHash('sha256').update(cleanOtp).digest('hex');
    if (incomingHash !== payload.otpHash) {
      return jsonError('Invalid OTP. Please check and try again.', 400);
    }

    const admin = await Repositories.admins.findOne({ email: normalizedEmail });
    if (!admin) {
      return jsonError('Admin account not found.', 404);
    }

    const adminId = String(admin.id || admin._id || '');
    const passwordHash = await bcrypt.hash(cleanPassword, 10);
    await Repositories.admins.updateById(adminId, { passwordHash });

    const response = NextResponse.json({
      ok: true,
      message: 'Password updated successfully. You can now sign in with your new password.',
    });

    response.cookies.delete(RESET_OTP_COOKIE);
    return response;
  } catch (err) {
    return handleRouteError(err);
  }
}
