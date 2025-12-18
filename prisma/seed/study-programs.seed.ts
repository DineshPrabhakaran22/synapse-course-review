import { prisma } from "@/app/lib/prisma";
import { Degree } from "@/app/generated/prisma/enums";
import { faker } from "@faker-js/faker";

export async function seedStudyPrograms() {
	console.log("Seeding study programs...");

	const departments = await prisma.department.findMany({
		select: { id: true, name: true },
	});

	if (departments.length === 0) {
		throw new Error("No departments found. Cannot seed study programs.");
	}

	for (const department of departments) {
		const numberOfPrograms = faker.number.int({ min: 1, max: 2 });

		for (let i = 0; i < numberOfPrograms; i++) {
			const degree = faker.helpers.arrayElement(DEGREES);
			const name = faker.helpers.arrayElement(STUDY_PROGRAM_NAMES[degree]);

			await prisma.studyProgram.create({
				data: {
					name,
					degree,
					departmentId: department.id,
				},
			});
		}
	}

	console.log("Study programs seeding completed.");
}

const DEGREES = Object.values(Degree);

const STUDY_PROGRAM_NAMES: Record<Degree, string[]> = {
	BACHELOR: [
		"Bachelor of Computer Science",
		"Bachelor of Software Engineering",
		"Bachelor of Information Systems",
	],
	MASTER: [
		"Master of Computer Science",
		"Master of Distributed Systems",
		"Master of Cybersecurity",
	],
	DOCTORAL: [
		"Doctoral Program in Computer Science",
		"Doctoral Program in Information Technology",
	],
};
