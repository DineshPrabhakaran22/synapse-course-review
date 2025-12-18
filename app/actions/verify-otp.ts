'use server';

import { prisma } from '@/app/lib/prisma';
import { compare } from 'bcryptjs';
import { redirect } from 'next/navigation';

export type VerifyOtpState = {
  formError?: string;
};

export async function verifyOtp(
  prevState: VerifyOtpState,
  formData: FormData
): Promise<VerifyOtpState> {
  const email = formData.get('email')?.toString();
  const otp = formData.get('otp')?.toString();

  if (!email || !otp) {
    return { formError: 'Missing email or OTP.' };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { formError: 'Invalid email or OTP.' };
  }

  const token = await prisma.emailVerificationToken.findFirst({
    where: {
      userId: user.id,
      type: 'signup',
      consumedAt: null,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: 'desc' },
  });

  if (!token) {
    return {
      formError:
        'Your OTP has expired or is invalid. Please request a new verification email.',
    };
  }

  const ok = await compare(otp, token.otpHash);
  if (!ok) {
    return { formError: 'Invalid OTP.' };
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: new Date() },
    }),
    prisma.emailVerificationToken.update({
      where: { id: token.id },
      data: { consumedAt: new Date() },
    }),
  ]);

  redirect('/login?verified=1');
}
