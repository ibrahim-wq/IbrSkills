import { redirect } from "next/navigation";

import { auth } from "@/auth";
import AchievementCard from "@/components/dashboard/AchievementCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import AppLayout from "@/components/layout/AppLayout";
import { getAchievements } from "@/lib/badge-system";
import { getStudentDashboard } from "@/lib/dashboard";

type SessionUser = {
  id: string;
  role: string;
  name?: string | null;
};

export default async function AchievementsPage() {
  const session = await auth();

  // Not logged in
  if (!session?.user) {
    redirect("/login");
  }

  const sessionUser = session.user as SessionUser;

  // Student only
  if (sessionUser.role !== "STUDENT") {
    if (sessionUser.role === "ADMIN") {
      redirect("/admin/dashboard");
    }

    if (sessionUser.role === "TEACHER") {
      redirect("/dashboard/teacher");
    }

    redirect("/login");
  }

  const dashboard = await getStudentDashboard(sessionUser.id);

  if (!dashboard) {
    redirect("/login");
  }

  const { progress, streak, user } = dashboard;

  const achievements = getAchievements(
    progress.completedLessons,
    streak.streak
  );

  const completedCount = achievements.filter(
    (achievement) => achievement.completed
  ).length;

  return (
    <AppLayout>
      <div className="space-y-8">
        <DashboardHeader
          name={sessionUser.name ?? user.name}
        />

        {/* Header */}
        <section>
          <h1 className="text-4xl font-bold">
            Achievements
          </h1>

          <p className="mt-2 text-slate-500">
            Track your learning milestones and achievements.
          </p>

          <p className="mt-1 text-sm text-slate-400">
            {completedCount} of {achievements.length} achievements unlocked
          </p>
        </section>

        {/* Achievement Cards */}
        {achievements.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement) => (
              <AchievementCard
                key={achievement.id}
                titleEn={achievement.titleEn}
                titleUr={achievement.titleUr}
                descriptionEn={achievement.descriptionEn}
                descriptionUr={achievement.descriptionUr}
                icon={achievement.icon}
                progress={achievement.progress}
                completed={achievement.completed}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border bg-white p-8 text-center">
            <h2 className="text-xl font-semibold">
              No achievements yet
            </h2>

            <p className="mt-2 text-slate-500">
              Start learning to unlock your first achievement.
            </p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}