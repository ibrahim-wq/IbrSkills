import { calculateLevel } from "@/lib/gamification";
import { prisma } from "@/lib/prisma";
import { getUserProgress } from "@/lib/progress";
import { getResumeLesson } from "@/lib/resume-learning";
import { getUserStreak } from "@/lib/streak";
import { getSubjectProgress } from "@/lib/subject-progress";

export async function getStudentDashboard(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      totalXP: true,
      currentLevel: true,
      role: true,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const [
    progress,
    streak,
    resumeLesson,
    subjectCount,
    subjectProgress,
  ] = await Promise.all([
    getUserProgress(userId),
    getUserStreak(userId),
    getResumeLesson(userId),

    prisma.subject.count({
      where: {
        isPublished: true,
      },
    }),

    getSubjectProgress(userId),
  ]);

  return {
    user,
    levelStats: calculateLevel(user.totalXP),
    progress,
    streak,
    resumeLesson,
    subjectCount,
    subjectProgress,
  };
}