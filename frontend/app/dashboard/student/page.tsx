import { redirect } from "next/navigation";

import {
  BarChart3,
  BookOpen,
  Flame,
  Trophy,
} from "lucide-react";

import { auth } from "@/auth";
import AchievementCard from "@/components/dashboard/AchievementCard";
import DailyGoalCard from "@/components/dashboard/DailyGoalCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import LevelSection from "@/components/dashboard/LevelSection";
import ProgressSection from "@/components/dashboard/ProgressSection";
import ResumeSection from "@/components/dashboard/ResumeSection";
import StreakRewardCard from "@/components/dashboard/StreakRewardCard";
import StudentStats from "@/components/dashboard/StudentStats";
import SubjectProgressCard from "@/components/dashboard/SubjectProgressCard";
import AppLayout from "@/components/layout/AppLayout";
import { getUserAchievements } from "@/lib/achievement-service";
import { getTodayGoal } from "@/lib/dailyGoals";
import { getStudentDashboard } from "@/lib/dashboard";
import { getStreakReward } from "@/lib/streak-rewards";

type SessionUser = {
  id: string;
  role: string;
  name?: string | null;
  email?: string | null;
};

export default async function StudentDashboard() {
  /*
   * =========================================================
   * AUTHENTICATION
   * =========================================================
   */

  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  /*
   * =========================================================
   * ROLE AUTHORIZATION
   * =========================================================
   *
   * Only STUDENT users are allowed here.
   *
   * ADMIN   → /admin/dashboard
   * TEACHER → /dashboard/teacher
   * STUDENT → continue
   *
   * =========================================================
   */

  const sessionUser = session.user as SessionUser;

  if (sessionUser.role !== "STUDENT") {
    if (sessionUser.role === "ADMIN") {
      redirect("/admin/dashboard");
    }

    if (sessionUser.role === "TEACHER") {
      redirect("/dashboard/teacher");
    }

    redirect("/login");
  }

  /*
   * =========================================================
   * USER ID
   * =========================================================
   */

  const userId = sessionUser.id;

  /*
   * =========================================================
   * LOAD DASHBOARD DATA
   * =========================================================
   */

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
    subjectProgress,
    subjectCount,
  } = dashboard;

  /*
   * =========================================================
   * ACHIEVEMENTS
   * =========================================================
   *
   * Database is the single source of truth.
   *
   * Achievement
   *      +
   * UserAchievement
   *      ↓
   * getUserAchievements()
   *
   * No hard-coded badge system is used here.
   *
   * =========================================================
   */

  const achievements =
    await getUserAchievements(userId);

  /*
   * =========================================================
   * DAILY GOAL
   * =========================================================
   */

  const dailyGoal =
    await getTodayGoal(userId);

  /*
   * =========================================================
   * STREAK REWARD
   * =========================================================
   */

  const streakReward =
    getStreakReward(streak.streak);

  /*
   * =========================================================
   * PAGE
   * =========================================================
   */

  return (
    <AppLayout>
      <div className="space-y-8">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <DashboardHeader
          name={
            sessionUser.name ??
            user.name ??
            "Student"
          }
        />

        {/* =====================================================
            STUDENT STATS
        ===================================================== */}

        <StudentStats
          subjectCount={subjectCount}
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

        {/* =====================================================
            LEVEL
        ===================================================== */}

        <LevelSection
          level={levelStats.level}
          totalXP={user.totalXP}
          xpIntoCurrentLevel={
            levelStats.xpIntoCurrentLevel
          }
          xpNeededForNextLevel={
            levelStats.xpNeededForNextLevel
          }
          progressToNextLevel={
            levelStats.progressToNextLevel
          }
        />

        {/* =====================================================
            ACHIEVEMENTS
        ===================================================== */}

        {achievements.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement) => (
              <AchievementCard
                key={achievement.id}
                titleEn={achievement.titleEn}
                titleUr={achievement.titleUr}
                descriptionEn={
                  achievement.descriptionEn
                }
                descriptionUr={
                  achievement.descriptionUr
                }
                icon={achievement.icon}
                progress={achievement.progress}
                completed={
                  achievement.completed
                }
              />
            ))}
          </div>
        )}

        {/* =====================================================
            DAILY GOAL
        ===================================================== */}

        {dailyGoal && (
          <DailyGoalCard
            targetLessons={
              dailyGoal.targetLessons
            }
            completedLessons={
              dailyGoal.completedLessons
            }
            targetXP={dailyGoal.targetXP}
            earnedXP={dailyGoal.earnedXP}
            completed={dailyGoal.completed}
          />
        )}

        {/* =====================================================
            OVERALL PROGRESS
        ===================================================== */}

        <ProgressSection
          percentage={progress.percentage}
          completedLessons={
            progress.completedLessons
          }
          totalLessons={progress.totalLessons}
          totalXP={user.totalXP}
          streak={streak.streak}
          lastLearningDate={
            streak.lastLearningDate
          }
        />

        {/* =====================================================
            SUBJECT PROGRESS
        ===================================================== */}

        <SubjectProgressCard
          subjects={subjectProgress}
        />

        {/* =====================================================
            CONTINUE LEARNING
        ===================================================== */}

        <ResumeSection
          lesson={resumeLesson}
          completedLessons={
            progress.completedLessons
          }
          totalLessons={progress.totalLessons}
        />

        {/* =====================================================
            STREAK REWARD
        ===================================================== */}

        <StreakRewardCard
          currentStreak={
            streakReward.currentStreak
          }
          nextMilestone={
            streakReward.nextMilestone
          }
          rewardXP={streakReward.rewardXP}
          progress={streakReward.progress}
        />

      </div>
    </AppLayout>
  );
}