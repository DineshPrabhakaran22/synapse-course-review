import { Semester, UserRole } from "@/app/generated/prisma/enums";
import { prisma } from "@/app/lib/prisma";
import { faker } from "@faker-js/faker";

export async function seedScheduledCourses() {
	console.log("Seeding scheduled courses...");

	// 1. Load all curricular courses with department + university
	const courses = await prisma.curricularCourse.findMany({
		select: {
			id: true,
			courseCode: true,
			department: {
				select: {
					id: true,
					universityId: true,
				},
			},
		},
	});

	if (courses.length === 0) {
		throw new Error("No curricular courses found. Cannot seed scheduled courses.");
	}

	for (const course of courses) {
		const universityId = course.department.universityId;

		// 3. Find academic staff for this university
		const staff = await prisma.user.findMany({
			where: {
				universityId,
				role: UserRole.ACADEMIC_STAFF,
			},
			select: { id: true },
		});

		if (staff.length === 0) {
			throw new Error(
				`No academic staff found for university ${universityId}. Cannot seed scheduled course for ${course.courseCode}.`
			);
		}

		// Deterministic: pick the first staff member
		const owner = staff[0];

		for (const semester of Object.values(Semester)) {
			const window = SEMESTER_WINDOWS[semester];

			await prisma.scheduledCourse.upsert({
				where: {
					curricularCourseId_semester: {
						curricularCourseId: course.id,
						semester,
					},
				},
				update: {},
				create: {
					curricularCourseId: course.id,
					userId: owner.id,
					semester,
					startDate: window.start,
					endDate: window.end,

					contactHours: faker.number.int({ min: 20, max: 40 }),
					independentStudyHours: faker.number.int({ min: 40, max: 80 }),
					assessmentTaskHours: faker.number.int({ min: 5, max: 20 }),

					teachingMethods: faker.helpers.arrayElement(TEACHING_METHODS),
					assessmentMethods: faker.helpers.arrayElement(ASSESSMENT_METHODS),
				},
			});
		}
	}

	console.log("Scheduled courses seeding completed.");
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
	"Lectures and laboratory sessions",
	"Seminars and guided discussions",
	"Workshops and practical exercises",
	"Project-based learning",
	"Independent study with supervision",
];

const ASSESSMENT_METHODS = [
	"Written exam",
	"Written exam and coursework",
	"Coursework only",
	"Project-based assessment",
	"Continuous assessment",
	"Oral examination",
	"Portfolio submission",
];
