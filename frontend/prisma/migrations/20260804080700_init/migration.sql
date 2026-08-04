/*
  Warnings:

  - You are about to drop the column `isActive` on the `Enrollment` table. All the data in the column will be lost.
  - You are about to drop the column `lessonId` on the `Enrollment` table. All the data in the column will be lost.
  - You are about to drop the column `lastVisitedAt` on the `UserProgress` table. All the data in the column will be lost.
  - You are about to drop the column `progress` on the `UserProgress` table. All the data in the column will be lost.
  - You are about to drop the column `quizScore` on the `UserProgress` table. All the data in the column will be lost.
  - You are about to drop the column `startedAt` on the `UserProgress` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `Enrollment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Enrollment" DROP CONSTRAINT "Enrollment_lessonId_fkey";

-- AlterTable
ALTER TABLE "Enrollment" DROP COLUMN "isActive",
DROP COLUMN "lessonId",
ADD COLUMN     "completed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "completedAt" TIMESTAMP(3),
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "progress" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "UserProgress" DROP COLUMN "lastVisitedAt",
DROP COLUMN "progress",
DROP COLUMN "quizScore",
DROP COLUMN "startedAt",
ADD COLUMN     "lastOpenedAt" TIMESTAMP(3),
ADD COLUMN     "percentage" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "timeSpent" INTEGER NOT NULL DEFAULT 0;
