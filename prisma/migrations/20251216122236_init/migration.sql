-- CreateEnum
CREATE TYPE "WorkType" AS ENUM ('THESIS', 'PROJECT');

-- CreateEnum
CREATE TYPE "LevelOfStudy" AS ENUM ('BACHELOR', 'MASTER', 'DOCTORAL', 'LIFELONG_LEARNING');

-- CreateEnum
CREATE TYPE "Semester" AS ENUM ('FALL', 'SPRING', 'SUMMER', 'WINTER', 'YEAR_ROUND');

-- CreateEnum
CREATE TYPE "Language" AS ENUM ('ENGLISH', 'GERMAN');

-- CreateEnum
CREATE TYPE "Degree" AS ENUM ('BACHELOR', 'MASTER', 'DOCTORAL');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('STUDENT', 'PHD_STUDENT', 'STUDENT_ASSISTANT', 'ACADEMIC_STAFF', 'ADMINISTRATIVE_STAFF', 'SUPER_ADMIN');

-- CreateTable
CREATE TABLE "academic_works" (
    "id" UUID NOT NULL,
    "type" "WorkType" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "departmentId" UUID NOT NULL,
    "supervisorId" UUID NOT NULL,
    "studentId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "academic_works_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "allowed_users" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "role" "UserRole" NOT NULL,
    "universityId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "allowed_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "curricular_courses" (
    "id" UUID NOT NULL,
    "courseCode" TEXT NOT NULL,
    "departmentId" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "ectsCredits" INTEGER NOT NULL,
    "studyLevel" "LevelOfStudy" NOT NULL,
    "language" "Language" NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "learningOutcomes" TEXT NOT NULL,
    "courseContent" TEXT NOT NULL,
    "entryRequirements" TEXT NOT NULL,
    "teachingMethods" TEXT NOT NULL,
    "assessmentMethods" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "curricular_courses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scheduled_courses" (
    "id" UUID NOT NULL,
    "curricularCourseId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "semester" "Semester" NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "contactHours" INTEGER NOT NULL,
    "independentStudyHours" INTEGER NOT NULL,
    "assessmentTaskHours" INTEGER NOT NULL,
    "teachingMethods" TEXT NOT NULL,
    "assessmentMethods" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "scheduled_courses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "atomic_learning_units" (
    "id" UUID NOT NULL,
    "aluCode" TEXT NOT NULL,
    "departmentId" UUID NOT NULL,
    "curricularCourseId" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "studyLevel" "LevelOfStudy" NOT NULL,
    "language" "Language" NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "learningOutcomes" TEXT NOT NULL,
    "teachingMethods" TEXT NOT NULL,
    "assessmentMethods" TEXT NOT NULL,
    "durationMinutes" INTEGER NOT NULL,
    "semester" "Semester" NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "atomic_learning_units_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "registered_courses" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "courseId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "registered_courses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recommended_courses" (
    "id" UUID NOT NULL,
    "courseId" UUID NOT NULL,
    "studyProgramId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "recommended_courses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "email_verification_tokens" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "otpHash" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "consumedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "email_verification_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "events" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "scheduledCourseId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "registered_events" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "eventId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "registered_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recommended_events" (
    "id" UUID NOT NULL,
    "eventId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "recommended_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "messages" (
    "id" SERIAL NOT NULL,
    "senderId" UUID NOT NULL,
    "recipientId" UUID NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isRead" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "messages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "audience" "UserRole" NOT NULL,
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "universities" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "websiteUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "universities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "departments" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "universityId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "departments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "study_programs" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "degree" "Degree" NOT NULL,
    "departmentId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "study_programs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" "UserRole" NOT NULL,
    "universityId" UUID,
    "studyProgramId" UUID,
    "emailVerified" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_CurricularCourseToStudyProgram" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_CurricularCourseToStudyProgram_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ScheduledCourseInstructors" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_ScheduledCourseInstructors_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_AtomicLearningUnitToUser" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_AtomicLearningUnitToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "allowed_users_email_role_universityId_key" ON "allowed_users"("email", "role", "universityId");

-- CreateIndex
CREATE UNIQUE INDEX "curricular_courses_courseCode_key" ON "curricular_courses"("courseCode");

-- CreateIndex
CREATE INDEX "curricular_courses_courseCode_idx" ON "curricular_courses"("courseCode");

-- CreateIndex
CREATE INDEX "curricular_courses_studyLevel_idx" ON "curricular_courses"("studyLevel");

-- CreateIndex
CREATE INDEX "curricular_courses_departmentId_idx" ON "curricular_courses"("departmentId");

-- CreateIndex
CREATE INDEX "scheduled_courses_curricularCourseId_idx" ON "scheduled_courses"("curricularCourseId");

-- CreateIndex
CREATE INDEX "scheduled_courses_userId_idx" ON "scheduled_courses"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "scheduled_courses_curricularCourseId_semester_key" ON "scheduled_courses"("curricularCourseId", "semester");

-- CreateIndex
CREATE UNIQUE INDEX "atomic_learning_units_aluCode_key" ON "atomic_learning_units"("aluCode");

-- CreateIndex
CREATE INDEX "atomic_learning_units_aluCode_idx" ON "atomic_learning_units"("aluCode");

-- CreateIndex
CREATE INDEX "atomic_learning_units_studyLevel_idx" ON "atomic_learning_units"("studyLevel");

-- CreateIndex
CREATE INDEX "atomic_learning_units_departmentId_idx" ON "atomic_learning_units"("departmentId");

-- CreateIndex
CREATE INDEX "atomic_learning_units_curricularCourseId_idx" ON "atomic_learning_units"("curricularCourseId");

-- CreateIndex
CREATE UNIQUE INDEX "registered_courses_userId_courseId_key" ON "registered_courses"("userId", "courseId");

-- CreateIndex
CREATE UNIQUE INDEX "recommended_courses_courseId_studyProgramId_key" ON "recommended_courses"("courseId", "studyProgramId");

-- CreateIndex
CREATE UNIQUE INDEX "email_verification_tokens_token_key" ON "email_verification_tokens"("token");

-- CreateIndex
CREATE UNIQUE INDEX "registered_events_userId_eventId_key" ON "registered_events"("userId", "eventId");

-- CreateIndex
CREATE UNIQUE INDEX "recommended_events_eventId_userId_key" ON "recommended_events"("eventId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "universities_websiteUrl_key" ON "universities"("websiteUrl");

-- CreateIndex
CREATE UNIQUE INDEX "departments_name_universityId_key" ON "departments"("name", "universityId");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_email_idx" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_role_idx" ON "users"("role");

-- CreateIndex
CREATE INDEX "_CurricularCourseToStudyProgram_B_index" ON "_CurricularCourseToStudyProgram"("B");

-- CreateIndex
CREATE INDEX "_ScheduledCourseInstructors_B_index" ON "_ScheduledCourseInstructors"("B");

-- CreateIndex
CREATE INDEX "_AtomicLearningUnitToUser_B_index" ON "_AtomicLearningUnitToUser"("B");

-- AddForeignKey
ALTER TABLE "academic_works" ADD CONSTRAINT "academic_works_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "departments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "academic_works" ADD CONSTRAINT "academic_works_supervisorId_fkey" FOREIGN KEY ("supervisorId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "academic_works" ADD CONSTRAINT "academic_works_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "allowed_users" ADD CONSTRAINT "allowed_users_universityId_fkey" FOREIGN KEY ("universityId") REFERENCES "universities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "curricular_courses" ADD CONSTRAINT "curricular_courses_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "departments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scheduled_courses" ADD CONSTRAINT "scheduled_courses_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scheduled_courses" ADD CONSTRAINT "scheduled_courses_curricularCourseId_fkey" FOREIGN KEY ("curricularCourseId") REFERENCES "curricular_courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "atomic_learning_units" ADD CONSTRAINT "atomic_learning_units_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "departments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "atomic_learning_units" ADD CONSTRAINT "atomic_learning_units_curricularCourseId_fkey" FOREIGN KEY ("curricularCourseId") REFERENCES "curricular_courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "registered_courses" ADD CONSTRAINT "registered_courses_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "registered_courses" ADD CONSTRAINT "registered_courses_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "scheduled_courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommended_courses" ADD CONSTRAINT "recommended_courses_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "scheduled_courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommended_courses" ADD CONSTRAINT "recommended_courses_studyProgramId_fkey" FOREIGN KEY ("studyProgramId") REFERENCES "study_programs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "email_verification_tokens" ADD CONSTRAINT "email_verification_tokens_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "events" ADD CONSTRAINT "events_scheduledCourseId_fkey" FOREIGN KEY ("scheduledCourseId") REFERENCES "scheduled_courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "registered_events" ADD CONSTRAINT "registered_events_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "registered_events" ADD CONSTRAINT "registered_events_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "events"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommended_events" ADD CONSTRAINT "recommended_events_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "events"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommended_events" ADD CONSTRAINT "recommended_events_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "messages" ADD CONSTRAINT "messages_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "messages" ADD CONSTRAINT "messages_recipientId_fkey" FOREIGN KEY ("recipientId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "departments" ADD CONSTRAINT "departments_universityId_fkey" FOREIGN KEY ("universityId") REFERENCES "universities"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "study_programs" ADD CONSTRAINT "study_programs_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "departments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_universityId_fkey" FOREIGN KEY ("universityId") REFERENCES "universities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_studyProgramId_fkey" FOREIGN KEY ("studyProgramId") REFERENCES "study_programs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CurricularCourseToStudyProgram" ADD CONSTRAINT "_CurricularCourseToStudyProgram_A_fkey" FOREIGN KEY ("A") REFERENCES "curricular_courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CurricularCourseToStudyProgram" ADD CONSTRAINT "_CurricularCourseToStudyProgram_B_fkey" FOREIGN KEY ("B") REFERENCES "study_programs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ScheduledCourseInstructors" ADD CONSTRAINT "_ScheduledCourseInstructors_A_fkey" FOREIGN KEY ("A") REFERENCES "scheduled_courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ScheduledCourseInstructors" ADD CONSTRAINT "_ScheduledCourseInstructors_B_fkey" FOREIGN KEY ("B") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AtomicLearningUnitToUser" ADD CONSTRAINT "_AtomicLearningUnitToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "atomic_learning_units"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AtomicLearningUnitToUser" ADD CONSTRAINT "_AtomicLearningUnitToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
