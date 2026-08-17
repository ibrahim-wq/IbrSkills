export type Achievement = {
  id: string;

  titleEn: string;
  titleUr: string;

  descriptionEn: string;
  descriptionUr: string;

  icon: string;
  badgeColor: string;
  bonusXP: number;
  requiredCount: number;
  progress: number;
  completed: boolean;
};

export function getAchievements(
  completedLessonsCount: number,
  streak: number
): Achievement[] {
  const ALL_ACHIEVEMENTS = [
    {
      id: "first-lesson",

      titleEn: "First Lesson",
      titleUr: "پہلا سبق",

      descriptionEn: "Complete your first lesson.",
      descriptionUr: "اپنا پہلا سبق مکمل کریں۔",

      icon: "🏆",
      badgeColor: "bg-blue-500",
      bonusXP: 25,
      requiredCount: 1,
    },

    {
      id: "five-lessons",

      titleEn: "5 Lessons",
      titleUr: "5 اسباق",

      descriptionEn: "Complete five lessons.",
      descriptionUr: "پانچ اسباق مکمل کریں۔",

      icon: "📚",
      badgeColor: "bg-purple-500",
      bonusXP: 50,
      requiredCount: 5,
    },

    {
      id: "ten-lessons",

      titleEn: "10 Lessons",
      titleUr: "10 اسباق",

      descriptionEn: "Complete ten lessons.",
      descriptionUr: "دس اسباق مکمل کریں۔",

      icon: "🚀",
      badgeColor: "bg-amber-500",
      bonusXP: 100,
      requiredCount: 10,
    },

    {
      id: "learning-streak-3",

      titleEn: "3 Day Streak",
      titleUr: "3 دن کا مسلسل سلسلہ",

      descriptionEn: "Study for three consecutive days.",
      descriptionUr: "مسلسل تین دن پڑھائی کریں۔",

      icon: "🔥",
      badgeColor: "bg-orange-500",
      bonusXP: 25,
      requiredCount: 3,
    },

    {
      id: "learning-streak-7",

      titleEn: "7 Day Streak",
      titleUr: "7 دن کا مسلسل سلسلہ",

      descriptionEn: "Study for seven consecutive days.",
      descriptionUr: "مسلسل سات دن پڑھائی کریں۔",

      icon: "🔥🔥",
      badgeColor: "bg-red-500",
      bonusXP: 75,
      requiredCount: 7,
    },
  ];

  return ALL_ACHIEVEMENTS.map((achievement) => {
    const isStreak = achievement.id.startsWith("learning-streak");

    const currentCount = isStreak
      ? streak
      : completedLessonsCount;

    const rawProgress = Math.min(
      (currentCount / achievement.requiredCount) * 100,
      100
    );

    return {
      ...achievement,

      progress: Math.round(rawProgress),

      completed:
        currentCount >= achievement.requiredCount,
    };
  });
}