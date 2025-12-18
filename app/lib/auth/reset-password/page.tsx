'use client';

import {
  requestPasswordReset,
  resetPassword,
  ResetPasswordState,
} from '@/app/actions/reset-password';
import {
  useActionState,
  useEffect,
  useState,
  use,
  startTransition,
} from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  ResetPasswordRequestSchema,
  ResetPasswordConfirmSchema,
  ResetPasswordRequestValues,
  ResetPasswordConfirmValues,
} from '@/lib/zodSchemas';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; email?: string }>;
}) {
  const { token, email: emailParam } = use(searchParams);

  const [requestState, requestAction, isRequestPending] = useActionState(
    requestPasswordReset,
    {}
  );
  const [resetState, resetAction, isResetPending] = useActionState(
    resetPassword,
    {}
  );

  const showResetForm = !!token || requestState.success;
  const defaultEmail = requestState.email || emailParam || '';

  return (
    <div className="max-w-md mx-auto mt-16">
      <h2 className="text-xl font-semibold mb-6">Reset Password</h2>

      {!showResetForm ? (
        <RequestForm
          action={requestAction}
          state={requestState}
          isPending={isRequestPending}
        />
      ) : (
        <ResetForm
          action={resetAction}
          state={resetState}
          isPending={isResetPending}
          defaultEmail={defaultEmail}
          token={token}
        />
      )}

      <div className="mt-4 text-center text-sm">
        <Link href="/login" className="text-primary hover:underline">
          Back to Login
        </Link>
      </div>
    </div>
  );
}

function RequestForm({
  action,
  state,
  isPending,
}: {
  action: (payload: FormData) => void;
  state: ResetPasswordState;
  isPending: boolean;
}) {
  const form = useForm<ResetPasswordRequestValues>({
    resolver: zodResolver(ResetPasswordRequestSchema),
    defaultValues: {
      email: '',
    },
  });

  useEffect(() => {
    if (state.fieldErrors?.email) {
      form.setError('email', { message: state.fieldErrors.email[0] });
    }
  }, [state.fieldErrors, form]);

  function onSubmit(values: ResetPasswordRequestValues) {
    const formData = new FormData();
    formData.append('email', values.email);

    startTransition(() => {
      action(formData);
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {state.formError && (
          <p className="text-sm text-red-500">{state.formError}</p>
        )}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="name@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Send Reset Email
        </Button>
      </form>
    </Form>
  );
}

function ResetForm({
  action,
  state,
  isPending,
  defaultEmail,
  token,
}: {
  action: (payload: FormData) => void;
  state: ResetPasswordState;
  isPending: boolean;
  defaultEmail: string;
  token?: string;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<ResetPasswordConfirmValues>({
    resolver: zodResolver(ResetPasswordConfirmSchema),
    defaultValues: {
      email: defaultEmail,
      otp: '',
      token: token || '',
      password: '',
      confirmPassword: '',
    },
  });

  useEffect(() => {
    if (state.fieldErrors) {
      Object.entries(state.fieldErrors).forEach(([key, errors]) => {
        if (errors && errors.length > 0) {
          form.setError(key as keyof ResetPasswordConfirmValues, {
            message: errors[0],
          });
        }
      });
    }
  }, [state.fieldErrors, form]);

  function onSubmit(values: ResetPasswordConfirmValues) {
    const formData = new FormData();
    formData.append('email', values.email);
    if (values.otp) formData.append('otp', values.otp);
    if (values.token) formData.append('token', values.token);
    formData.append('password', values.password);
    formData.append('confirmPassword', values.confirmPassword);

    startTransition(() => {
      action(formData);
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {state.formError && (
          <p className="text-sm text-red-500">{state.formError}</p>
        )}

        <input type="hidden" {...form.register('token')} />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  placeholder="name@example.com"
                  {...field}
                  readOnly={!!defaultEmail}
                  className={defaultEmail ? 'bg-muted' : ''}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {!token && (
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormLabel>OTP Code</FormLabel>
                <FormControl>
                  <Input placeholder="123456" maxLength={6} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>New Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="********"
                    {...field}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm New Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="********"
                    {...field}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Reset Password
        </Button>
      </form>
    </Form>
  );
}
