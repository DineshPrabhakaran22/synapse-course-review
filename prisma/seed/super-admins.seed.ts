import { prisma } from "@/app/lib/prisma";
import { UserRole } from "@/app/generated/prisma/client";
import { hash } from "bcryptjs";
import { faker } from "@faker-js/faker";

export async function seedSuperAdmins() {
  console.log("Seeding super admins...");

  for (const admin of SUPER_ADMINS) {
    const passwordHash = await hash(admin.password, 10);

    await prisma.user.upsert({
      where: { email: admin.email },
      update: {
        role: UserRole.SUPER_ADMIN,
        emailVerified: new Date(),
        universityId: null,
      },
      create: {
        email: admin.email,
        name: faker.person.fullName(),
        passwordHash,
        role: UserRole.SUPER_ADMIN,
        universityId: null,
        emailVerified: new Date(),
      },
    });
  }

  console.log("Super admins seeding completed.");
}

const SUPER_ADMINS = [
  { email: "superadmin1@seed.test", password: "password123" },
  { email: "superadmin2@seed.test", password: "password123" },
];
