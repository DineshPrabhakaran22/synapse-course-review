import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token');

  if (!token) {
    return NextResponse.redirect(
      new URL('/verify?error=missing_token', req.url)
    );
  }

  const record = await prisma.emailVerificationToken.findFirst({
    where: {
      token,
      type: 'signup',
      consumedAt: null,
      expiresAt: { gt: new Date() },
    },
  });

  if (!record) {
    return NextResponse.redirect(
      new URL('/verify?error=invalid_or_expired', req.url)
    );
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { emailVerified: new Date() },
    }),
    prisma.emailVerificationToken.update({
      where: { id: record.id },
      data: { consumedAt: new Date() },
    }),
  ]);

  return NextResponse.redirect(new URL('/login?verified=1', req.url));
}
