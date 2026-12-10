import { SignJWT, jwtVerify, type JWTPayload } from 'jose';
import { NextRequest } from 'next/server';

export const ADMIN_COOKIE_NAME = 'vrudamm_admin_token';

function getSecretKey(): Uint8Array {
  const secret = process.env.JWT_SECRET || 'vrudamm_demo_jwt_secret_change_in_prod';
  return new TextEncoder().encode(secret);
}

export interface AdminTokenPayload extends JWTPayload {
  sub: string;
  email: string;
  role: string;
  name: string;
}

export async function signAdminToken(admin: {
  id?: string;
  _id?: string;
  email: string;
  role?: string;
  name?: string;
}): Promise<string> {
  return new SignJWT({
    sub: String(admin.id || admin._id || ''),
    email: admin.email,
    role: admin.role || 'admin',
    name: admin.name || 'Vrudamm Admin',
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('12h')
    .sign(getSecretKey());
}

export async function verifyAdminToken(token: string): Promise<AdminTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload as AdminTokenPayload;
  } catch {
    return null;
  }
}

export function extractTokenFromRequest(req: NextRequest): string | null {
  const authHeader = req.headers.get('authorization') || '';
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }
  const cookieToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return cookieToken || null;
}
