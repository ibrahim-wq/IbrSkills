import { prisma } from "@/lib/prisma";

const XP_PER_LESSON = 50;

export async function getUserXP(
  userId: string
) {
  const completedLessons =
    await prisma.userProgress.count({
      where: {
        userId,
        completed: true,
      },
    });

  const totalXP =
    completedLessons * XP_PER_LESSON;

  return {
    completedLessons,
    totalXP,
    xpPerLesson: XP_PER_LESSON,
  };
}