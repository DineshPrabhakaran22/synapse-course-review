// lib/email.ts
type VerificationEmailInput = {
  to: string;
  name: string;
  otp: string;
  verifyUrl: string;
  expiresAt: Date;
};

export async function sendVerificationEmail(input: VerificationEmailInput) {
  console.log('Sending Registration Verification Email:', input);
  // @TODO add email provider (Resend, Postmark, SES, etc.)
  // Pseudocode:
  //
  // await mailClient.send({
  //   to: input.to,
  //   subject: "Verify your account",
  //   html: renderHtmlTemplate(input),
  // });
}

type ResetPasswordEmailInput = {
  to: string;
  name: string;
  otp: string;
  resetUrl: string;
  expiresAt: Date;
};

export async function sendPasswordResetEmail(input: ResetPasswordEmailInput) {
  console.log('Sending Password Reset Email:', input);
  // @TODO add email provider (Resend, Postmark, SES, etc.)
}
