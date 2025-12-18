'use server';

import { prisma } from '@/app/lib/prisma';
import { hash } from 'bcryptjs';
import crypto from 'crypto';
import { redirect } from 'next/navigation';
import { sendVerificationEmail } from '@/lib/email';
import { RegisterSchema } from '@/lib/zodSchemas';

export type RegisterState = {
  fieldErrors?: {
    name?: string[];
    universityId?: string[];
    role?: string[];
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
  formError?: string;
};

export async function register(
  prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const parsed = RegisterSchema.safeParse({
    name: formData.get('name'),
    universityId: formData.get('universityId'),
    role: formData.get('role'),
    email: formData.get('email'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { name, universityId, role, email, password } = parsed.data;

  // 1. Check AllowedUser
  const allowed = await prisma.allowedUser.findFirst({
    where: {
      name,
      email,
      universityId,
      role,
    },
  });

  if (!allowed) {
    return {
      formError:
        'We could not find a matching record for your details. Please check your data or contact support.',
    };
  }

  // 2. Create or update User (unverified)
  const passwordHash = await hash(password, 12);

  let user = await prisma.user.findUnique({ where: { email } });

  if (user && user.emailVerified) {
    return {
      formError:
        'An account with this email is already registered and verified. Please log in.',
    };
  }

  if (!user) {
    user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role,
        universityId,
        emailVerified: null,
      },
    });
  } else {
    user = await prisma.user.update({
      where: { id: user.id },
      data: {
        name,
        passwordHash,
        role,
        universityId,
        emailVerified: null,
      },
    });
  }

  // 3. Generate OTP + link token with expiry
  const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit
  const otpHash = await hash(otp, 12);
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

  await prisma.emailVerificationToken.create({
    data: {
      userId: user.id,
      otpHash,
      token,
      type: 'signup',
      expiresAt,
    },
  });

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  await sendVerificationEmail({
    to: email,
    name,
    otp,
    verifyUrl: `${appUrl}/verify-email?token=${token}`,
    expiresAt,
  });

  // 4. Redirect to OTP page
  redirect(`/verify?email=${encodeURIComponent(email)}`);
}
