import { prisma } from "@/lib/prisma";

export async function getTodayGoal(userId: string) {
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  let goal = await prisma.dailyGoal.findUnique({
    where: {
      userId_date: {
        userId,
        date: today,
      },
    },
  });

  if (!goal) {
    goal = await prisma.dailyGoal.create({
      data: {
        userId,
        date: today,
        targetLessons: 3,
        targetXP: 200,
      },
    });
  }

  return goal;
}