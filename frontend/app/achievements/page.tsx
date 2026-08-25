import { redirect } from "next/navigation";

import { auth } from "@/auth";
import AchievementCard from "@/components/dashboard/AchievementCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import AppLayout from "@/components/layout/AppLayout";
import { getUserAchievements } from "@/lib/achievement-service";

type SessionUser = {
  id: string;
  role: string;
  name?: string | null;
};

export default async function AchievementsPage() {
  const session = await auth();

  /*
   * =========================================================
   * AUTHENTICATION
   * =========================================================
   */

  if (!session?.user) {
    redirect("/login");
  }

  const sessionUser = session.user as SessionUser;

  /*
   * =========================================================
   * ROLE AUTHORIZATION
   * =========================================================
   *
   * STUDENT  → continue
   * ADMIN    → admin dashboard
   * TEACHER  → teacher dashboard
   *
   * =========================================================
   */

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
   * =========================================================
   */

  const achievements =
    await getUserAchievements(sessionUser.id);

  /*
   * =========================================================
   * COMPLETED COUNT
   * =========================================================
   */

  const completedCount =
    achievements.filter(
      (achievement) =>
        achievement.completed
    ).length;

  /*
   * =========================================================
   * PAGE
   * =========================================================
   */

  return (
    <AppLayout>
      <div className="space-y-8">

        {/* ===================================================
            HEADER
        =================================================== */}

        <DashboardHeader
          name={
            sessionUser.name ??
            "Student"
          }
        />

        {/* ===================================================
            PAGE TITLE
        =================================================== */}

        <section>
          <h1 className="text-4xl font-bold">
            Achievements
          </h1>

          <p className="mt-2 text-slate-500">
            Track your learning milestones and achievements.
          </p>

          <p className="mt-1 text-sm text-slate-400">
            {completedCount} of{" "}
            {achievements.length}{" "}
            achievements unlocked
          </p>
        </section>

        {/* ===================================================
            ACHIEVEMENT CARDS
        =================================================== */}

        {achievements.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {achievements.map(
              (achievement) => (
                <AchievementCard
                  key={achievement.id}

                  titleEn={
                    achievement.titleEn
                  }

                  titleUr={
                    achievement.titleUr
                  }

                  descriptionEn={
                    achievement.descriptionEn
                  }

                  descriptionUr={
                    achievement.descriptionUr
                  }

                  icon={
                    achievement.icon
                  }

                  progress={
                    achievement.progress
                  }

                  completed={
                    achievement.completed
                  }
                />
              )
            )}

          </div>
        ) : (
          <div className="rounded-2xl border bg-white p-8 text-center">

            <h2 className="text-xl font-semibold">
              No achievements yet
            </h2>

            <p className="mt-2 text-slate-500">
              Start learning to unlock your
              first achievement.
            </p>

          </div>
        )}

      </div>
    </AppLayout>
  );
}