import { prisma } from "@/app/lib/prisma";
import { faker } from "@faker-js/faker";
import bcrypt from "bcryptjs";
import { UserRole, Degree } from "@/app/generated/prisma/enums";

// Helper type for grouping programs by degree
type ProgramsByDegree = Record<Degree, { id: string }[]>;

export async function seedUsers() {
	console.log("Seeding users from allowed users...");

	// Load study programs grouped by degree
	const programsByDegree: ProgramsByDegree = {
		BACHELOR: [],
		MASTER: [],
		DOCTORAL: [],
	};

	const allPrograms = await prisma.studyProgram.findMany({
		select: { id: true, degree: true },
	});

	for (const p of allPrograms) {
		programsByDegree[p.degree].push({ id: p.id });
	}

	// Load allowed users
	const allowed = await prisma.allowedUser.findMany();

	for (const entry of allowed) {
		const passwordHash = await bcrypt.hash("password123", 10);

		// Determine study program based on role
		const program = pickProgramForRole(entry.role as UserRole, programsByDegree);

		await prisma.user.upsert({
			where: { email: entry.email },
			update: {},
			create: {
				email: entry.email,
				role: entry.role,
				universityId: entry.universityId,
				name: faker.person.fullName(),
				passwordHash,
				emailVerified: new Date(),
				studyProgramId: program?.id ?? null,
			},
		});
	}

	console.log("Users seeding completed.");
}

// Decide which program a user can belong to based on role
function pickProgramForRole(role: UserRole, programs: ProgramsByDegree) {
	switch (role) {
		case UserRole.STUDENT:
			return faker.helpers.arrayElement(programs.BACHELOR) ?? null;

		case UserRole.STUDENT_ASSISTANT:
			return faker.helpers.arrayElement([
				...programs.BACHELOR,
				...programs.MASTER,
			]) ?? null;

		case UserRole.PHD_STUDENT:
			return faker.helpers.arrayElement(programs.DOCTORAL) ?? null;

		default:
			return null; // staff/admin roles
	}
}
