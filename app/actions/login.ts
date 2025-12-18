'use server';

import { signIn } from '@/auth';
import { redirect } from 'next/navigation';

export type LoginState = {
  formError?: string;
};

export async function login(
  prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = formData.get('email')?.toString();
  const password = formData.get('password')?.toString();

  if (!email || !password) {
    return { formError: 'Email and password are required.' };
  }

  try {
    await signIn('credentials', {
      redirect: false, // we will redirect manually
      // These become `credentials` in the Credentials provider
      email,
      password,
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'EMAIL_NOT_VERIFIED') {
      redirect(`/verify?email=${encodeURIComponent(email)}&status=unverified`);
    }

    return { formError: 'Invalid email or password.' };
  }

  redirect('/dashboard');
}
