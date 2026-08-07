import { redirect } from "next/navigation";

import {
  BarChart3,
  BookOpen,
  Flame,
  Trophy,
} from "lucide-react";

import { auth } from "@/auth";
import { getAchievements } from "@/lib/achievements";
import { getTodayGoal } from "@/lib/dailyGoals";
import { getStudentDashboard } from "@/lib/dashboard";
import { prisma } from "@/lib/prisma";

import AchievementCard from "@/components/dashboard/AchievementCard";
import DailyGoalCard from "@/components/dashboard/DailyGoalCard";
import LevelSection from "@/components/dashboard/LevelSection";
import ProgressSection from "@/components/dashboard/ProgressSection";
import ResumeSection from "@/components/dashboard/ResumeSection";
import StudentStats from "@/components/dashboard/StudentStats";
import SubjectSection from "@/components/dashboard/SubjectSection";
import AppLayout from "@/components/layout/AppLayout";

type SessionUser = {
  id: string;
};

export default async function StudentDashboard() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as SessionUser).id;

  const dashboard = await getStudentDashboard(userId);

  if (!dashboard) {
    redirect("/login");
  }

  const {
    progress,
    streak,
    resumeLesson,
    user,
    levelStats,
  } = dashboard;

  const achievements = getAchievements(
    progress.completedLessons
  );

  const dailyGoal = await getTodayGoal(userId);

  const subjects = await prisma.subject.findMany({
    include: {
      levels: {
        include: {
          units: {
            include: {
              lessons: {
                where: {
                  isPublished: true,
                },
              },
            },
          },
        },
      },
    },
  });

  return (
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="text-4xl font-bold">
            Student Dashboard
          </h1>

          <p className="text-slate-500 mt-2">
            Welcome back,
            <span className="font-semibold">
              {" "}
              {session.user.name}
            </span>
          </p>
        </section>

        <StudentStats
          subjectCount={subjects.length}
          lessonCount={progress.totalLessons}
          totalXP={user.totalXP}
          streak={streak.streak}
          icons={{
            subject: <BookOpen size={40} />,
            lesson: <BarChart3 size={40} />,
            xp: <Trophy size={40} />,
            streak: <Flame size={40} />,
          }}
        />

        <LevelSection
          level={levelStats.level}
          totalXP={user.totalXP}
          xpIntoCurrentLevel={levelStats.xpIntoCurrentLevel}
          xpNeededForNextLevel={levelStats.xpNeededForNextLevel}
          progressToNextLevel={levelStats.progressToNextLevel}
        />

        {achievements.length > 0 && (
          <AchievementCard
            title={achievements[0].title}
            description={achievements[0].description}
            progress={achievements[0].progress}
            completed={achievements[0].completed}
          />
        )}

        {dailyGoal && (
          <DailyGoalCard
            targetLessons={dailyGoal.targetLessons}
            completedLessons={dailyGoal.completedLessons}
            targetXP={dailyGoal.targetXP}
            earnedXP={dailyGoal.earnedXP}
            completed={dailyGoal.completed}
          />
        )}

        <ProgressSection
          percentage={progress.percentage}
          completedLessons={progress.completedLessons}
          totalLessons={progress.totalLessons}
          totalXP={user.totalXP}
          streak={streak.streak}
          lastLearningDate={streak.lastLearningDate}
        />

        <ResumeSection lesson={resumeLesson} />

        <SubjectSection subjects={subjects} />
      </div>
    </AppLayout>
  );
}