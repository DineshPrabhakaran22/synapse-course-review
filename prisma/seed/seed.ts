import { prisma } from '../../app/lib/prisma';
import { seedSuperAdmins } from './super-admins.seed';
import { seedDepartments } from './departments.seed';
import { seedUniversities } from './universities.seed';
import { seedAllowedUsers } from './allowed-users.seed';
import { seedUsers } from './users.seed';
import { seedCurricularCourses } from './curricular-courses.seed';
import { seedScheduledCourses } from './scheduled-courses.seed';
import { seedAtomicLearningUnits } from './alus.seed';
import { seedStudyPrograms } from './study-programs.seed';
import { seedRecommendedCourses } from './recommended-courses.seed';


async function main() {
  await seedUniversities();
  await seedDepartments();
  await seedStudyPrograms();
  await seedAllowedUsers();
  await seedSuperAdmins();
  await seedUsers();
  await seedCurricularCourses();
  await seedScheduledCourses();
  await seedAtomicLearningUnits();
  await seedRecommendedCourses();

  console.log('Seeding completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
