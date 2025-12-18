'use server';

import { prisma } from '@/app/lib/prisma';
import { hash } from 'bcryptjs';
import crypto from 'crypto';
import { sendVerificationEmail } from '@/lib/email';

export type ResendVerificationState = {
  formError?: string;
  success?: boolean;
};

export async function resendVerification(
  prevState: ResendVerificationState,
  formData: FormData
): Promise<ResendVerificationState> {
  const email = formData.get('email')?.toString();

  if (!email) {
    return { formError: 'Email is required.' };
  }

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return { formError: 'We could not find an account with that email.' };
  }

  if (user.emailVerified) {
    return {
      formError: 'This account is already verified. You can log in directly.',
    };
  }

  // Optional: delete old tokens or let them expire naturally.
  await prisma.emailVerificationToken.deleteMany({
    where: { userId: user.id, type: 'signup', consumedAt: null },
  });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const otpHash = await hash(otp, 12);
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  await prisma.emailVerificationToken.create({
    data: {
      userId: user.id,
      otpHash,
      token,
      type: 'signup',
      expiresAt,
    },
  });

  const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${token}`;

  await sendVerificationEmail({
    to: user.email,
    name: user.name,
    otp,
    verifyUrl,
    expiresAt,
  });

  return { success: true };
}
