'use client';

import { login } from '@/app/actions/login';
import { useActionState, use } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; verified?: string; reset?: string }>;
}) {
  const [state, formAction, isPending] = useActionState(login, {});
  const { error, verified, reset } = use(searchParams);

  const topError =
    error === 'EMAIL_NOT_VERIFIED'
      ? 'Your email is not verified. Please verify your email first.'
      : state.formError;

  return (
    <div className="max-w-md mx-auto mt-16">
      <h1 className="text-2xl font-semibold mb-6">Log in</h1>

      {verified === '1' && (
        <p className="mb-4 text-sm text-emerald-600">
          Your email has been verified. You can now log in.
        </p>
      )}

      {reset === '1' && (
        <p className="mb-4 text-sm text-emerald-600">
          Password reset successful. Please log in with your new credentials.
        </p>
      )}

      {topError && <p className="mb-4 text-sm text-red-500">{topError}</p>}

      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="email">
            Email
          </label>
          <Input id="email" name="email" type="email" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="password">
            Password
          </label>
          <Input id="password" name="password" type="password" />
        </div>

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Log in
        </Button>
      </form>

      <div className="mt-6 text-center text-sm space-y-2">
        <p>
          Forgot your password?{' '}
          <Link href="/reset-password" className="text-primary hover:underline">
            Reset
          </Link>
        </p>
        <p>
          New here?{' '}
          <Link href="/register" className="text-primary hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
