import { prisma } from "@/lib/prisma";
import { getUserProgress } from "@/lib/progress";
import { getUserStreak } from "@/lib/streak";

export async function getUserAchievements(
  userId: string
) {
  /*
   * =========================================================
   * LOAD ACHIEVEMENTS + USER PROGRESS + USER STREAK
   * =========================================================
   */

  const [
    achievements,
    progressData,
    streakData,
  ] = await Promise.all([
    prisma.achievement.findMany({
      orderBy: {
        createdAt: "asc",
      },

      include: {
        users: {
          where: {
            userId,
          },

          select: {
            unlockedAt: true,
          },

          take: 1,
        },
      },
    }),

    getUserProgress(userId),
    getUserStreak(userId),
  ]);

  /*
   * =========================================================
   * CURRENT LEARNING DATA
   * =========================================================
   */

  const completedLessons =
    progressData.completedLessons;

  const streak =
    streakData.streak;

  /*
   * =========================================================
   * BUILD ACHIEVEMENTS
   * =========================================================
   */

  return achievements.map((achievement) => {
    /*
     * -------------------------------------------------------
     * UNLOCKED STATUS
     * -------------------------------------------------------
     */

    const completed =
      achievement.users.length > 0;

    /*
     * -------------------------------------------------------
     * REQUIREMENTS
     * -------------------------------------------------------
     */

    let currentCount = 0;
    let requiredCount = 0;

    switch (achievement.slug) {
      case "first-lesson":
        currentCount = completedLessons;
        requiredCount = 1;
        break;

      case "five-lessons":
        currentCount = completedLessons;
        requiredCount = 5;
        break;

      case "ten-lessons":
        currentCount = completedLessons;
        requiredCount = 10;
        break;

      case "learning-streak-3":
        currentCount = streak;
        requiredCount = 3;
        break;

      case "learning-streak-7":
        currentCount = streak;
        requiredCount = 7;
        break;

      default:
        currentCount = completed
          ? 1
          : 0;

        requiredCount = 1;
        break;
    }

    /*
     * -------------------------------------------------------
     * PROGRESS
     * -------------------------------------------------------
     */

    const progress = completed
      ? 100
      : Math.min(
        Math.round(
          (currentCount / requiredCount) * 100
        ),
        100
      );

    /*
     * -------------------------------------------------------
     * RETURN
     * -------------------------------------------------------
     */

    return {
      id: achievement.id,
      slug: achievement.slug,

      /*
       * Current database has one title field.
       * Therefore both language values temporarily use it.
       */

      titleEn: achievement.title,
      titleUr: achievement.title,

      descriptionEn:
        achievement.description,

      descriptionUr:
        achievement.description,

      icon: achievement.icon,

      xpReward:
        achievement.xpReward,

      completed,

      progress,

      unlockedAt:
        achievement.users[0]?.unlockedAt ?? null,
    };
  });
}