'use server';

import { prisma } from '@/app/lib/prisma';
import { hash, compare } from 'bcryptjs';
import crypto from 'crypto';
import { redirect } from 'next/navigation';
import { sendPasswordResetEmail } from '@/lib/email';
import {
  ResetPasswordRequestSchema,
  ResetPasswordConfirmSchema,
} from '@/lib/zodSchemas';

export type ResetPasswordState = {
  fieldErrors?: {
    email?: string[];
    otp?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
  formError?: string;
  success?: boolean;
  email?: string;
};

export async function requestPasswordReset(
  prevState: ResetPasswordState,
  formData: FormData
): Promise<ResetPasswordState> {
  const parsed = ResetPasswordRequestSchema.safeParse({
    email: formData.get('email'),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { email } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });

  // Security: Do not reveal if user exists.
  if (!user) {
    // Fake delay to prevent timing attacks
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true, email };
  }

  // Generate OTP and Token
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const otpHash = await hash(otp, 12);
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

  // Store in DB
  await prisma.emailVerificationToken.create({
    data: {
      userId: user.id,
      otpHash,
      token,
      type: 'reset-password',
      expiresAt,
    },
  });

  // Send Email
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  await sendPasswordResetEmail({
    to: email,
    name: user.name || 'User',
    otp,
    resetUrl: `${appUrl}/reset-password?token=${token}&email=${encodeURIComponent(
      email
    )}`,
    expiresAt,
  });

  return { success: true, email };
}

export async function resetPassword(
  prevState: ResetPasswordState,
  formData: FormData
): Promise<ResetPasswordState> {
  const parsed = ResetPasswordConfirmSchema.safeParse({
    email: formData.get('email'),
    otp: formData.get('otp') || undefined,
    token: formData.get('token') || undefined,
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { email, otp, token, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { formError: 'Invalid request.' };
  }

  let tokenRecord;

  if (token) {
    tokenRecord = await prisma.emailVerificationToken.findUnique({
      where: { token },
    });

    if (
      !tokenRecord ||
      tokenRecord.userId !== user.id ||
      tokenRecord.type !== 'reset-password' ||
      tokenRecord.consumedAt ||
      tokenRecord.expiresAt < new Date()
    ) {
      return {
        formError: 'Invalid or expired link. Please request a new one.',
      };
    }
  } else if (otp) {
    tokenRecord = await prisma.emailVerificationToken.findFirst({
      where: {
        userId: user.id,
        type: 'reset-password',
        consumedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!tokenRecord) {
      return {
        formError: 'Invalid or expired OTP. Please request a new one.',
      };
    }

    const isValidOtp = await compare(otp, tokenRecord.otpHash);
    if (!isValidOtp) {
      return { fieldErrors: { otp: ['Invalid OTP'] } };
    }
  } else {
    return { formError: 'OTP or Token required.' };
  }

  // Update Password
  const passwordHash = await hash(password, 12);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: user.id },
      data: { passwordHash },
    }),
    prisma.emailVerificationToken.update({
      where: { id: tokenRecord.id },
      data: { consumedAt: new Date() },
    }),
  ]);

  redirect('/login?reset=1');
}
