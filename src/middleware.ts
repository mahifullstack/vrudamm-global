import { NextResponse, type NextRequest } from 'next/server';
import { extractTokenFromRequest, verifyAdminToken } from '@/lib/auth';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Allow admin login and logout endpoints without an existing session
  if (
    pathname === '/api/admin/login' ||
    pathname === '/api/admin/logout' ||
    pathname === '/api/admin/forgot-password' ||
    pathname === '/api/admin/reset-password' ||
    pathname === '/admin/login'
  ) {
    return NextResponse.next();
  }

  // Protect /api/admin/**
  if (pathname.startsWith('/api/admin')) {
    const token = extractTokenFromRequest(req);
    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }
    const verified = await verifyAdminToken(token);
    if (!verified) {
      return NextResponse.json({ error: 'Invalid or expired session token' }, { status: 401 });
    }
    return NextResponse.next();
  }

  // Protect /admin and /admin/dashboard in the browser when cookie is present or redirect to login
  if (pathname === '/admin' || pathname.startsWith('/admin/dashboard')) {
    const token = extractTokenFromRequest(req);
    if (!token) {
      // Allow client-side localStorage fallback if already logged in via Bearer,
      // or redirect unauthenticated browser requests to /admin/login
      const hasCookie = req.cookies.has('vrudamm_admin_token');
      if (!hasCookie && pathname === '/admin') {
        return NextResponse.redirect(new URL('/admin/login', req.url));
      }
      if (!hasCookie) {
        return NextResponse.redirect(new URL('/admin/login', req.url));
      }
    } else {
      const verified = await verifyAdminToken(token);
      if (!verified) {
        return NextResponse.redirect(new URL('/admin/login', req.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
