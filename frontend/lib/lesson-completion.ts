import { checkAchievements } from "@/lib/achievement-engine";
import {
  DAILY_GOAL_TARGET_LESSONS,
  DAILY_GOAL_TARGET_XP,
} from "@/lib/daily-goal-config";
import { getPakistanStartOfDay } from "@/lib/date/pakistan";
import { calculateLevel } from "@/lib/gamification";
import { canAccessLesson } from "@/lib/lesson-access";
import { prisma } from "@/lib/prisma";

export async function completeLesson(
  userId: string,
  lessonId: string
) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      totalXP: true,
      currentLevel: true,
    },
  });

  if (!user) {
    throw new Error("User not found.");
  }

  const lesson = await prisma.lesson.findUnique({
    where: {
      id: lessonId,
    },
    select: {
      id: true,
      slug: true,
      unitId: true,
      xpReward: true,
      isPublished: true,
    },
  });

  if (!lesson || !lesson.isPublished) {
    throw new Error("Lesson not found or not published.");
  }

  const hasAccess = await canAccessLesson(
    user.id,
    lesson.id
  );

  if (!hasAccess) {
    throw new Error(
      "Lesson is locked. Complete the previous lesson first."
    );
  }

  const result = await prisma.$transaction(
    async (tx) => {
      const existingProgress =
        await tx.userProgress.findUnique({
          where: {
            userId_lessonId: {
              userId: user.id,
              lessonId: lesson.id,
            },
          },
        });

      const firstCompletion =
        !existingProgress?.completed;

      const now = new Date();

      const savedProgress =
        await tx.userProgress.upsert({
          where: {
            userId_lessonId: {
              userId: user.id,
              lessonId: lesson.id,
            },
          },

          create: {
            userId: user.id,
            lessonId: lesson.id,
            completed: true,
            percentage: 100,
            completedAt: now,
            lastOpenedAt: now,
          },

          update: {
            completed: true,
            percentage: 100,
            completedAt:
              existingProgress?.completedAt ?? now,
            lastOpenedAt: now,
          },
        });

      let finalXP = user.totalXP;
      let currentLevel = user.currentLevel;
      let levelUp = false;

      let levelStats =
        calculateLevel(user.totalXP);

      if (firstCompletion) {
        finalXP =
          user.totalXP + lesson.xpReward;

        levelStats =
          calculateLevel(finalXP);

        currentLevel =
          levelStats.level;

        levelUp =
          currentLevel >
          user.currentLevel;

        await tx.user.update({
          where: {
            id: user.id,
          },

          data: {
            totalXP: {
              increment: lesson.xpReward,
            },

            currentLevel,
          },
        });

        const today =
          getPakistanStartOfDay();

        const goal =
          await tx.dailyGoal.upsert({
            where: {
              userId_date: {
                userId: user.id,
                date: today,
              },
            },

            update: {
              completedLessons: {
                increment: 1,
              },

              earnedXP: {
                increment: lesson.xpReward,
              },
            },

            create: {
              userId: user.id,
              date: today,
              targetLessons:
                DAILY_GOAL_TARGET_LESSONS,
              completedLessons: 1,
              targetXP:
                DAILY_GOAL_TARGET_XP,
              earnedXP:
                lesson.xpReward,
            },
          });

        const refreshedGoal =
          await tx.dailyGoal.findUnique({
            where: {
              id: goal.id,
            },
          });

        if (
          refreshedGoal &&
          !refreshedGoal.completed &&
          refreshedGoal.completedLessons >=
            refreshedGoal.targetLessons &&
          refreshedGoal.earnedXP >=
            refreshedGoal.targetXP
        ) {
          await tx.dailyGoal.update({
            where: {
              id: refreshedGoal.id,
            },

            data: {
              completed: true,
            },
          });
        }
      }

      return {
        progress: savedProgress,
        firstCompletion,
        xpAwarded: firstCompletion
          ? lesson.xpReward
          : 0,
        totalXP: finalXP,
        currentLevel,
        levelUp,
        levelStats,
      };
    }
  );

  const newlyUnlocked =
    await checkAchievements(user.id);

  return {
    ...result,

    newlyUnlocked:
      newlyUnlocked?.newlyUnlocked ?? [],
  };
}