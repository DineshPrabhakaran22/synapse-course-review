'use client';

import { verifyOtp } from '@/app/actions/verify-otp';
import { resendVerification } from '@/app/actions/resend-verification';
import { useActionState, use } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';

export default function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; status?: string }>;
}) {
  const { email: emailParam } = use(searchParams);
  const email = emailParam ?? '';
  const [verifyState, verifyAction, isVerifyPending] = useActionState(
    verifyOtp,
    {}
  );
  const [resendState, resendAction, isResendPending] = useActionState(
    resendVerification,
    {}
  );

  return (
    <div className="max-w-md mx-auto mt-16">
      <h2 className="text-xl font-semibold mb-2">Verify your account</h2>
      <p className="text-sm text-muted-foreground mb-4">
        We sent a 6-digit code and a verification link to{' '}
        <span className="font-medium">{email}</span>. Enter the code below or
        click the link in your email.
      </p>

      {verifyState.formError && (
        <p className="mb-4 text-sm text-red-500">{verifyState.formError}</p>
      )}

      <form action={verifyAction} className="space-y-4 mb-6">
        <input type="hidden" name="email" value={email} />
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="otp">
            OTP
          </label>
          <Input id="otp" name="otp" maxLength={6} />
        </div>
        <Button type="submit" className="w-full" disabled={isVerifyPending}>
          {isVerifyPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Verify
        </Button>
      </form>

      <form action={resendAction} className="space-y-2">
        <input type="hidden" name="email" value={email} />
        {resendState.formError && (
          <p className="text-sm text-red-500">{resendState.formError}</p>
        )}
        {resendState.success && (
          <p className="text-sm text-emerald-600">
            A new verification email has been sent.
          </p>
        )}
        <Button
          type="submit"
          variant="outline"
          className="w-full"
          disabled={isResendPending}
        >
          {isResendPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Resend verification email
        </Button>
      </form>
    </div>
  );
}
