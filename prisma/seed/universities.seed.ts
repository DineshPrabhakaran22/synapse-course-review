import { prisma } from "@/app/lib/prisma";

export async function seedUniversities() {
	console.log("Seeding universities...");

	for (const uni of UNIVERSITIES) {
		await prisma.university.upsert({
			where: { websiteUrl: uni.websiteUrl },
			update: {},
			create: {
				name: uni.name,
				websiteUrl: uni.websiteUrl,
			},
		});
	}

	console.log("Universities seeding completed.");
}

const UNIVERSITIES = [
	{ name: "University of Banja Luka", websiteUrl: "https://www.unibl.org" },
	{ name: "Bialystok University of Technology", websiteUrl: "https://pb.edu.pl" },
	{ name: "Chemnitz University of Technology", websiteUrl: "https://www.tu-chemnitz.de" },
	{ name: "University of Craiova", websiteUrl: "https://www.ucv.ro" },
	{ name: "University of Girona", websiteUrl: "https://www.udg.edu" },
	{ name: "University of Nova Gorica", websiteUrl: "https://ung.si" },
	{ name: "University of Perpignan Via Domitia", websiteUrl: "https://www.univ-perp.fr" },
	{ name: "University of Ruse \"Angel Kanchev\"", websiteUrl: "https://www.uni-ruse.bg" },
	{ name: "University of Udine", websiteUrl: "https://www.uniud.it" },
	{ name: "Ivan Franko National University of Lviv", websiteUrl: "https://www.lnu.edu.ua" },
];
