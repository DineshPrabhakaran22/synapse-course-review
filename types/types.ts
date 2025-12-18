export const roles = [
  'STUDENT',
  'PHD_STUDENT',
  'STUDENT_ASSISTANT',
  'ACADEMIC_STAFF',
  'ADMINISTRATIVE_STAFF',
  'SUPER_ADMIN',
] as const;

export type Role = (typeof roles)[number];
