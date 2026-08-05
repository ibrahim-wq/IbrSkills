import { prisma } from "@/lib/prisma";

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isYesterday(a: Date, b: Date) {
  const yesterday = new Date(b);

  yesterday.setDate(yesterday.getDate() - 1);

  return isSameDay(a, yesterday);
}

export async function getUserStreak(
  userId: string
) {
  const latestProgress =
    await prisma.userProgress.findFirst({
      where: {
        userId,
      },

      orderBy: {
        lastOpenedAt: "desc",
      },

      select: {
        lastOpenedAt: true,
      },
    });

  if (!latestProgress?.lastOpenedAt) {
    return {
      streak: 0,
      lastLearningDate: null,
    };
  }

  const today = new Date();

  const lastDate = latestProgress.lastOpenedAt;

  let streak = 0;

  if (isSameDay(lastDate, today)) {
    streak = 1;
  } else if (isYesterday(lastDate, today)) {
    streak = 1;
  }

  return {
    streak,
    lastLearningDate: lastDate,
  };
}