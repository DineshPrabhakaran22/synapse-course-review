import { signIn } from '@/auth';
import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { encode } from 'next-auth/jwt';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const token = await encode({
      token: {
        sub: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
      },
      secret: process.env.AUTH_SECRET!,
      salt:
        process.env.NODE_ENV === 'production'
          ? '__Secure-authjs.session-token'
          : 'authjs.session-token',
    });

    return NextResponse.json({ success: true, token });
  } catch (error) {
    const err = error as Error & { type?: string };

    if (err.type === 'CredentialsSignin') {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    console.error(error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
