import { prisma } from '@/app/lib/prisma';

export async function seedDepartments() {
	console.log("Seeding departments...");

	const universities = await prisma.university.findMany({
		select: { id: true, name: true },
	});

	if (universities.length === 0) {
		throw new Error("No universities found. Cannot seed departments.");
	}

	for (const uni of universities) {
		const selected = [...DEPARTMENTS]
			.sort(() => Math.random() - 0.5)
			.slice(0, 7);

		for (const deptName of selected) {
			await prisma.department.upsert({
				where: {
					name_universityId: {
						name: deptName,
						universityId: uni.id,
					},
				},
				update: {},
				create: {
					name: deptName,
					universityId: uni.id,
				},
			});
		}
	}

	console.log("Departments seeding completed.");
}

const DEPARTMENTS = [
	"Operating Systems",
	"Data Management",
	"Computer Graphics and Visualization",
	"Artificial Intelligence",
	"Media Informatics",
	"Neurorobotics",
	"Practical Computer Science",
	"Computer Architectures and Systems",
	"Software Engineering",
	"Computer Engineering",
	"Theoretical Computer Science",
	"Distributed and Self-organizing Systems"
]
