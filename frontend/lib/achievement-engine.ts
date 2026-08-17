import { calculateLevel } from "@/lib/gamification";
import { prisma } from "@/lib/prisma";
import { getUserStreak } from "@/lib/streak";

export async function checkAchievements(userId: string) {
  const newlyUnlocked: string[] = [];

  // 1. Count completed lessons
  const completedLessons = await prisma.userProgress.count({
    where: {
      userId,
      completed: true,
    },
  });

  // 2. Get current learning streak
  const streakData = await getUserStreak(userId);
  const streak = streakData.streak;

  // 3. Get all achievements
  const achievements = await prisma.achievement.findMany();

  for (const achievement of achievements) {
    let unlocked = false;

    switch (achievement.slug) {
      case "first-lesson":
        unlocked = completedLessons >= 1;
        break;

      case "five-lessons":
        unlocked = completedLessons >= 5;
        break;

      case "ten-lessons":
        unlocked = completedLessons >= 10;
        break;

      case "learning-streak-3":
        unlocked = streak >= 3;
        break;

      case "learning-streak-7":
        unlocked = streak >= 7;
        break;

      default:
        unlocked = false;
    }

    // Achievement condition not reached
    if (!unlocked) {
      continue;
    }

    // 4. Prevent duplicate achievement
    const alreadyUnlocked =
      await prisma.userAchievement.findUnique({
        where: {
          userId_achievementId: {
            userId,
            achievementId: achievement.id,
          },
        },
      });

    if (alreadyUnlocked) {
      continue;
    }

    // 5. Create UserAchievement record
    await prisma.userAchievement.create({
      data: {
        userId,
        achievementId: achievement.id,
      },
    });

    // 6. Read current user XP
    const currentUser = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        totalXP: true,
      },
    });

    if (!currentUser) {
      continue;
    }

    // 7. Add achievement XP
    const newTotalXP =
      currentUser.totalXP + achievement.xpReward;

    // 8. Recalculate level after achievement XP
    const levelStats = calculateLevel(newTotalXP);

    // 9. Save XP + current level together
    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        totalXP: newTotalXP,
        currentLevel: levelStats.level,
      },
    });

    // 10. Return newly unlocked achievement
    newlyUnlocked.push(achievement.title);

    console.log(
      `🏆 ${achievement.title} unlocked for ${userId}`
    );
  }

  return {
    newlyUnlocked,
  };
}