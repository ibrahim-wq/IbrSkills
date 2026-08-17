import { prisma } from "@/lib/prisma";

export async function getUserProgress(userId: string) {
  const totalLessons = await prisma.lesson.count({
    where: {
      isPublished: true,
    },
  });

  const completedLessons = await prisma.userProgress.count({
    where: {
      userId,
      completed: true,
      lesson: {
        isPublished: true,
      },
    },
  });

  const percentage =
    totalLessons === 0
      ? 0
      : Math.round(
        (completedLessons / totalLessons) * 100
      );

  return {
    totalLessons,
    completedLessons,
    percentage,
  };
}