import { Semester } from "@/app/generated/prisma/enums";
import { prisma } from "@/app/lib/prisma";
import { faker } from "@faker-js/faker";

export async function seedAtomicLearningUnits() {
	console.log("Seeding Atomic Learning Units...");

	const courses = await prisma.curricularCourse.findMany({
		select: {
			id: true,
			courseCode: true,
			title: true,
			studyLevel: true,
			language: true,
			shortDescription: true,
			learningOutcomes: true,
			teachingMethods: true,
			assessmentMethods: true,
			department: {
				select: {
					id: true,
					universityId: true,
				},
			},
		},
	});

	if (courses.length === 0) {
		throw new Error("No curricular courses found. Cannot seed ALUs.");
	}

	for (const course of courses) {
		const departmentId = course.department.id;
		const universityId = course.department.universityId;

		const staff = await prisma.user.findMany({
			where: {
				universityId,
				role: "ACADEMIC_STAFF",
			},
			select: { id: true },
		});

		if (staff.length === 0) {
			throw new Error(
				`No academic staff found for university ${universityId}. Cannot seed ALUs for ${course.courseCode}.`
			);
		}

		for (const semester of Object.values(Semester)) {
			const window = SEMESTER_WINDOWS[semester];

			const aluCode = `ALU-${course.courseCode}-${semester}`;

			await prisma.atomicLearningUnit.upsert({
				where: { aluCode },
				update: {},
				create: {
					aluCode,
					departmentId,
					curricularCourseId: course.id,

					// Basic Information (inherit from course)
					title: `${course.title} – ${semester} Module`,
					studyLevel: course.studyLevel,
					language: course.language,

					// Content (inherit from course)
					shortDescription: course.shortDescription,
					learningOutcomes: course.learningOutcomes,

					// Use your curated method lists
					teachingMethods: faker.helpers.arrayElement(TEACHING_METHODS),
					assessmentMethods: faker.helpers.arrayElement(ASSESSMENT_METHODS),

					// Duration & Schedule
					semester,
					startDate: window.start,
					endDate: window.end,
					durationMinutes: faker.number.int({ min: 90, max: 240 }),

					// Instructors (all academic staff)
					instructors: {
						connect: staff.map((s) => ({ id: s.id })),
					},
				},
			});
		}
	}

	console.log("Atomic Learning Units seeding completed.");
}

const SEMESTER_WINDOWS = {
	[Semester.FALL]: {
		start: new Date("2025-09-01T00:00:00Z"),
		end: new Date("2025-12-20T00:00:00Z"),
	},
	[Semester.SPRING]: {
		start: new Date("2026-02-15T00:00:00Z"),
		end: new Date("2026-06-01T00:00:00Z"),
	},
	[Semester.SUMMER]: {
		start: new Date("2026-06-15T00:00:00Z"),
		end: new Date("2026-08-31T00:00:00Z"),
	},
	[Semester.WINTER]: {
		start: new Date("2025-12-21T00:00:00Z"),
		end: new Date("2026-02-14T00:00:00Z"),
	},
	[Semester.YEAR_ROUND]: {
		start: new Date("2025-09-01T00:00:00Z"),
		end: new Date("2026-08-31T00:00:00Z"),
	},
};

const TEACHING_METHODS = [
	"Lectures",
	"Lectures and tutorials",
	"Seminars and guided discussions",
	"Workshops and practical exercises",
	"Project-based learning",
];

const ASSESSMENT_METHODS = [
	"Written exam",
	"Written exam and coursework",
	"Project-based assessment",
	"Continuous assessment",
	"Oral examination",
];
