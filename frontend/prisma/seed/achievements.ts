import { prisma } from "@/lib/prisma";

export async function seedAchievements() {
  const achievements = [
    {
      slug: "first-lesson",
      title: "First Lesson",
      description: "Complete your first lesson.",
      icon: "🏆",
      xpReward: 25,
    },
    {
      slug: "five-lessons",
      title: "5 Lessons",
      description: "Complete five lessons.",
      icon: "📚",
      xpReward: 50,
    },
    {
      slug: "ten-lessons",
      title: "10 Lessons",
      description: "Complete ten lessons.",
      icon: "🚀",
      xpReward: 100,
    },
    {
      slug: "learning-streak-3",
      title: "3 Day Streak",
      description: "Study for three consecutive days.",
      icon: "🔥",
      xpReward: 25,
    },
    {
      slug: "learning-streak-7",
      title: "7 Day Streak",
      description: "Study for seven consecutive days.",
      icon: "🔥🔥",
      xpReward: 75,
    },
  ];

  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: {
        slug: achievement.slug,
      },

      update: {
        title: achievement.title,
        description: achievement.description,
        icon: achievement.icon,
        xpReward: achievement.xpReward,
      },

      create: achievement,
    });
  }

  console.log("✅ Achievements Seeded Successfully");
}

seedAchievements().catch((error) => {
  console.error("❌ Achievement seed failed:", error);
  process.exit(1);
});