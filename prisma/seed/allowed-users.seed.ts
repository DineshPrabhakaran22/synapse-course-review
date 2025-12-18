import { UserRole } from '@/app/generated/prisma/enums';
import { prisma } from '@/app/lib/prisma';

export async function seedAllowedUsers() {
	console.log("Seeding allowed users...");

	for (const user of ALLOWED_USERS) {
		const university = await prisma.university.findUnique({
			where: { websiteUrl: user.websiteUrl },
		});

		if (!university) {
			console.warn(`Missing university for ${user.email}`);
			continue;
		}

		await prisma.allowedUser.upsert({
			where: {
				email_role_universityId: {
					email: user.email,
					role: user.role,
					universityId: university.id,
				},
			},
			update: {},
			create: {
				email: user.email,
				role: user.role,
				universityId: university.id,
			},
		});
	}

	console.log("Allowed users seeding completed.");
}

const ALLOWED_USERS = [
	// UNIBL
	{ email: "student.unibl@seed.test", role: UserRole.STUDENT, websiteUrl: "https://www.unibl.org" },
	{ email: "phd_student.unibl@seed.test", role: UserRole.PHD_STUDENT, websiteUrl: "https://www.unibl.org" },
	{ email: "student_assistant.unibl@seed.test", role: UserRole.STUDENT_ASSISTANT, websiteUrl: "https://www.unibl.org" },
	{ email: "academic_staff.unibl@seed.test", role: UserRole.ACADEMIC_STAFF, websiteUrl: "https://www.unibl.org" },
	{ email: "administrative_staff.unibl@seed.test", role: UserRole.ADMINISTRATIVE_STAFF, websiteUrl: "https://www.unibl.org" },

	// PB
	{ email: "student.pb@seed.test", role: UserRole.STUDENT, websiteUrl: "https://pb.edu.pl" },
	{ email: "phd_student.pb@seed.test", role: UserRole.PHD_STUDENT, websiteUrl: "https://pb.edu.pl" },
	{ email: "student_assistant.pb@seed.test", role: UserRole.STUDENT_ASSISTANT, websiteUrl: "https://pb.edu.pl" },
	{ email: "academic_staff.pb@seed.test", role: UserRole.ACADEMIC_STAFF, websiteUrl: "https://pb.edu.pl" },
	{ email: "administrative_staff.pb@seed.test", role: UserRole.ADMINISTRATIVE_STAFF, websiteUrl: "https://pb.edu.pl" },

	// TUC
	{ email: "student.tu-chemnitz@seed.test", role: UserRole.STUDENT, websiteUrl: "https://www.tu-chemnitz.de" },
	{ email: "phd_student.tu-chemnitz@seed.test", role: UserRole.PHD_STUDENT, websiteUrl: "https://www.tu-chemnitz.de" },
	{ email: "student_assistant.tu-chemnitz@seed.test", role: UserRole.STUDENT_ASSISTANT, websiteUrl: "https://www.tu-chemnitz.de" },
	{ email: "academic_staff.tu-chemnitz@seed.test", role: UserRole.ACADEMIC_STAFF, websiteUrl: "https://www.tu-chemnitz.de" },
	{ email: "administrative_staff.tu-chemnitz@seed.test", role: UserRole.ADMINISTRATIVE_STAFF, websiteUrl: "https://www.tu-chemnitz.de" },

	// UCV
	{ email: "student.ucv@seed.test", role: UserRole.STUDENT, websiteUrl: "https://www.ucv.ro" },
	{ email: "phd_student.ucv@seed.test", role: UserRole.PHD_STUDENT, websiteUrl: "https://www.ucv.ro" },
	{ email: "student_assistant.ucv@seed.test", role: UserRole.STUDENT_ASSISTANT, websiteUrl: "https://www.ucv.ro" },
	{ email: "academic_staff.ucv@seed.test", role: UserRole.ACADEMIC_STAFF, websiteUrl: "https://www.ucv.ro" },
	{ email: "administrative_staff.ucv@seed.test", role: UserRole.ADMINISTRATIVE_STAFF, websiteUrl: "https://www.ucv.ro" },

	// UDG
	{ email: "student.udg@seed.test", role: UserRole.STUDENT, websiteUrl: "https://www.udg.edu" },
	{ email: "phd_student.udg@seed.test", role: UserRole.PHD_STUDENT, websiteUrl: "https://www.udg.edu" },
	{ email: "student_assistant.udg@seed.test", role: UserRole.STUDENT_ASSISTANT, websiteUrl: "https://www.udg.edu" },
	{ email: "academic_staff.udg@seed.test", role: UserRole.ACADEMIC_STAFF, websiteUrl: "https://www.udg.edu" },
	{ email: "administrative_staff.udg@seed.test", role: UserRole.ADMINISTRATIVE_STAFF, websiteUrl: "https://www.udg.edu" },

	// UNG
	{ email: "student.ung@seed.test", role: UserRole.STUDENT, websiteUrl: "https://ung.si" },
	{ email: "phd_student.ung@seed.test", role: UserRole.PHD_STUDENT, websiteUrl: "https://ung.si" },
	{ email: "student_assistant.ung@seed.test", role: UserRole.STUDENT_ASSISTANT, websiteUrl: "https://ung.si" },
	{ email: "academic_staff.ung@seed.test", role: UserRole.ACADEMIC_STAFF, websiteUrl: "https://ung.si" },
	{ email: "administrative_staff.ung@seed.test", role: UserRole.ADMINISTRATIVE_STAFF, websiteUrl: "https://ung.si" },

	// UPVD
	{ email: "student.univ-perp@seed.test", role: UserRole.STUDENT, websiteUrl: "https://www.univ-perp.fr" },
	{ email: "phd_student.univ-perp@seed.test", role: UserRole.PHD_STUDENT, websiteUrl: "https://www.univ-perp.fr" },
	{ email: "student_assistant.univ-perp@seed.test", role: UserRole.STUDENT_ASSISTANT, websiteUrl: "https://www.univ-perp.fr" },
	{ email: "academic_staff.univ-perp@seed.test", role: UserRole.ACADEMIC_STAFF, websiteUrl: "https://www.univ-perp.fr" },
	{ email: "administrative_staff.univ-perp@seed.test", role: UserRole.ADMINISTRATIVE_STAFF, websiteUrl: "https://www.univ-perp.fr" },

	// UR
	{ email: "student.uni-ruse@seed.test", role: UserRole.STUDENT, websiteUrl: "https://www.uni-ruse.bg" },
	{ email: "phd_student.uni-ruse@seed.test", role: UserRole.PHD_STUDENT, websiteUrl: "https://www.uni-ruse.bg" },
	{ email: "student_assistant.uni-ruse@seed.test", role: UserRole.STUDENT_ASSISTANT, websiteUrl: "https://www.uni-ruse.bg" },
	{ email: "academic_staff.uni-ruse@seed.test", role: UserRole.ACADEMIC_STAFF, websiteUrl: "https://www.uni-ruse.bg" },
	{ email: "administrative_staff.uni-ruse@seed.test", role: UserRole.ADMINISTRATIVE_STAFF, websiteUrl: "https://www.uni-ruse.bg" },

	// UNIUD
	{ email: "student.uniud@seed.test", role: UserRole.STUDENT, websiteUrl: "https://www.uniud.it" },
	{ email: "phd_student.uniud@seed.test", role: UserRole.PHD_STUDENT, websiteUrl: "https://www.uniud.it" },
	{ email: "student_assistant.uniud@seed.test", role: UserRole.STUDENT_ASSISTANT, websiteUrl: "https://www.uniud.it" },
	{ email: "academic_staff.uniud@seed.test", role: UserRole.ACADEMIC_STAFF, websiteUrl: "https://www.uniud.it" },
	{ email: "administrative_staff.uniud@seed.test", role: UserRole.ADMINISTRATIVE_STAFF, websiteUrl: "https://www.uniud.it" },

	// LNU
	{ email: "student.lnu@seed.test", role: UserRole.STUDENT, websiteUrl: "https://www.lnu.edu.ua" },
	{ email: "phd_student.lnu@seed.test", role: UserRole.PHD_STUDENT, websiteUrl: "https://www.lnu.edu.ua" },
	{ email: "student_assistant.lnu@seed.test", role: UserRole.STUDENT_ASSISTANT, websiteUrl: "https://www.lnu.edu.ua" },
	{ email: "academic_staff.lnu@seed.test", role: UserRole.ACADEMIC_STAFF, websiteUrl: "https://www.lnu.edu.ua" },
	{ email: "administrative_staff.lnu@seed.test", role: UserRole.ADMINISTRATIVE_STAFF, websiteUrl: "https://www.lnu.edu.ua" },
];
