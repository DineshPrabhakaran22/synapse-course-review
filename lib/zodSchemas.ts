import { z } from 'zod';
import { roles } from '@/types/types';

export const RegisterSchema = z
  .object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
    universityId: z.uuid({ message: 'Please select a university.' }),
    role: z.enum(roles, { message: 'Please select a role.' }),
    email: z.email('Invalid email address.'),
    password: z
      .string()
      .min(8, { message: 'Password must be at least 8 characters.' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export type RegisterValues = z.infer<typeof RegisterSchema>;

export const ResetPasswordRequestSchema = z.object({
  email: z.email('Invalid email address.'),
});

export const ResetPasswordConfirmSchema = z
  .object({
    email: z.email('Invalid email address.'),
    otp: z.string().optional(),
    token: z.string().optional(),
    password: z
      .string()
      .min(8, { message: 'Password must be at least 8 characters.' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.otp || data.token, {
    message: 'OTP or Token is required.',
    path: ['otp'],
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export type ResetPasswordRequestValues = z.infer<
  typeof ResetPasswordRequestSchema
>;
export type ResetPasswordConfirmValues = z.infer<
  typeof ResetPasswordConfirmSchema
>;

export const UniversitySchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  websiteUrl: z.string().url({ message: 'Invalid URL.' }),
});

export type UniversityValues = z.infer<typeof UniversitySchema>;
