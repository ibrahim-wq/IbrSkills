import {
  DAILY_GOAL_TARGET_LESSONS,
  DAILY_GOAL_TARGET_XP,
} from "@/lib/daily-goal-config";

import { getPakistanStartOfDay } from "@/lib/date/pakistan";

import { prisma } from "@/lib/prisma";

export async function getTodayGoal(userId: string) {
  const today = getPakistanStartOfDay();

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
        targetLessons: DAILY_GOAL_TARGET_LESSONS,
        targetXP: DAILY_GOAL_TARGET_XP,
      },
    });
  }

  return goal;
}