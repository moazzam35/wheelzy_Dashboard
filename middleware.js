import { NextResponse } from 'next/server';

/**
 * Middleware — Scaffold for future server-side authentication.
 *
 * Current State:
 * - Auth is handled entirely client-side via localStorage.
 * - This middleware is non-blocking: all requests pass through.
 *
 * Future Enhancement:
 * When backend JWT auth is ready, uncomment the cookie validation
 * below to enable server-side route protection.
 */
export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Public paths that should always be accessible
  const publicPaths = ['/login'];
  const isPublicPath = publicPaths.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );

  // Static assets and API routes bypass auth checks
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.') ||
    isPublicPath
  ) {
    return NextResponse.next();
  }

  // FUTURE: Server-side auth check (uncomment when backend is ready)
  // const token = request.cookies.get('wheelzy_token')?.value;
  // if (!token && !isPublicPath) {
  //   return NextResponse.redirect(new URL('/login', request.url));
  // }
  //
  // FUTURE: Redirect authenticated users away from login
  // if (token && pathname === '/login') {
  //   return NextResponse.redirect(new URL('/', request.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
