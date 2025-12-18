import { prisma } from "@/app/lib/prisma";
import { faker } from "@faker-js/faker";

export async function seedRecommendedCourses() {
	console.log("Seeding recommended courses...");

	const studyPrograms = await prisma.studyProgram.findMany({
		select: { id: true, departmentId: true },
	});

	if (studyPrograms.length === 0) {
		throw new Error("No study programs found. Cannot seed recommended courses.");
	}

	const scheduledCourses = await prisma.scheduledCourse.findMany({
		select: { id: true, curricularCourseId: true },
	});

	if (scheduledCourses.length === 0) {
		throw new Error("No scheduled courses found. Cannot seed recommended courses.");
	}

	for (const program of studyPrograms) {
		// Pick 3–6 random scheduled courses
		const numberOfRecommendations = faker.number.int({ min: 3, max: 6 });

		const selected = faker.helpers.arrayElements(
			scheduledCourses,
			numberOfRecommendations
		);

		await prisma.recommendedCourse.createMany({
			data: selected.map((course) => ({
				courseId: course.id,
				studyProgramId: program.id,
			})),
			skipDuplicates: true,
		});
	}

	console.log("Recommended courses seeding completed.");
}
