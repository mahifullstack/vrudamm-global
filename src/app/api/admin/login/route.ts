import bcrypt from 'bcryptjs';
import { NextRequest, NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { ADMIN_COOKIE_NAME, signAdminToken } from '@/lib/auth';
import { handleRouteError, jsonError } from '@/lib/apiHandler';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    await ensureInitialized();
    const { email, password } = (await req.json().catch(() => ({}))) as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      return jsonError('Email and password are required.', 400);
    }

    const admin = await Repositories.admins.findOne({
      email: String(email).trim().toLowerCase(),
    });
    if (!admin) {
      return jsonError('Invalid credentials.', 401);
    }

    const valid = await bcrypt.compare(String(password), String(admin.passwordHash));
    if (!valid) {
      return jsonError('Invalid credentials.', 401);
    }

    const token = await signAdminToken({
      id: admin.id,
      _id: admin._id,
      email: admin.email,
      role: admin.role,
      name: admin.name,
    });

    const response = NextResponse.json({
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 12 * 60 * 60,
    });

    return response;
  } catch (err) {
    return handleRouteError(err);
  }
}

