import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function proxy(req: NextRequest) {
  const { nextUrl } = req;

  // getToken reads JWT from cookies or Authorization: Bearer header; secret prevents MissingSecret errors.
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    console.error('AUTH_SECRET is not set; refusing to authorize request');
    return NextResponse.json(
      { error: 'Server misconfiguration' },
      { status: 500 }
    );
  }

  const token = await getToken({ req, secret });
  const role = token?.role as string | undefined;

  // Protect /api/universities routes
  if (nextUrl.pathname.startsWith('/api/universities')) {
    // Allow GET requests (public)
    if (req.method === 'GET') {
      return NextResponse.next();
    }

    // Require SUPER_ADMIN for other methods (POST, PUT, DELETE)
    if (!role || role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/api/universities/:path*'],
};
