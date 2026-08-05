import Link from "next/link";
import { redirect } from "next/navigation";

import {
  BookOpen,
  Trophy,
  Flame,
  BarChart3,
} from "lucide-react";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

import { getResumeLesson } from "@/lib/resume-learning";
import { getUserProgress } from "@/lib/progress";
import { getUserXP } from "@/lib/xp";
import { getUserStreak } from "@/lib/streak";

import AppLayout from "@/components/layout/AppLayout";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";
import StatsCard from "@/components/dashboard/StatsCard";

export default async function StudentDashboard() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;

  const [
    resumeLesson,
    progress,
    xp,
    streak,
    subjects,
  ] = await Promise.all([
    getResumeLesson(userId),
    getUserProgress(userId),
    getUserXP(userId),
    getUserStreak(userId),

    prisma.subject.findMany({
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
    }),
  ]);

  return (
    <AppLayout>

      <div className="space-y-8">

        <section>

          <h1 className="text-4xl font-bold">
            🎓 Student Dashboard
          </h1>

          <p className="text-slate-500 mt-2">
            Welcome back,
            <span className="font-semibold">
              {" "}
              {session.user.name}
            </span>
          </p>

        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <StatsCard
            title="Subjects"
            value={subjects.length}
            icon={<BookOpen size={40} />}
          />

          <StatsCard
            title="Lessons"
            value={progress.totalLessons}
            icon={<BarChart3 size={40} />}
          />

          <StatsCard
            title="XP Points"
            value={xp.totalXP}
            icon={<Trophy size={40} />}
          />

          <StatsCard
            title="Learning Streak"
            value={`${streak.streak} Day${streak.streak === 1 ? "" : "s"}`}
            icon={<Flame size={40} />}
          />

        </section>

        <Card>

          <h2 className="text-2xl font-bold mb-4">
            Overall Learning Progress
          </h2>

          <ProgressBar value={progress.percentage} />

          <p className="mt-4 text-slate-600">
            {progress.completedLessons} of {progress.totalLessons} lessons completed
          </p>

          <div className="mt-4 space-y-1 text-sm text-slate-500">

            <p>
              XP Points: <strong>{xp.totalXP}</strong>
            </p>

            <p>
              Current Streak:{" "}
              <strong>
                {streak.streak} Day{streak.streak === 1 ? "" : "s"}
              </strong>
            </p>

            <p>
              Last Learning:
              {" "}
              <strong>
                {streak.lastLearningDate
                  ? new Date(
                      streak.lastLearningDate
                    ).toLocaleDateString()
                  : "Never"}
              </strong>
            </p>

          </div>

        </Card>

        <Card>

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-2xl font-bold">
                Resume Learning
              </h2>

              <p className="text-slate-500 mt-2">

                {resumeLesson
                  ? resumeLesson.titleEn
                  : "You haven't started learning yet."}

              </p>

            </div>

            {resumeLesson ? (

              <Link href={`/lessons/${resumeLesson.id}`}>

                <Button>
                  Resume
                </Button>

              </Link>

            ) : (

              <Link href="/subjects">

                <Button>
                  Start Learning
                </Button>

              </Link>

            )}

          </div>

        </Card>

        <Card>

          <h2 className="text-2xl font-bold mb-6">
            Available Subjects
          </h2>

          <div className="space-y-4">

            {subjects.map((subject) => {

              const lessonCount =
                subject.levels.reduce((levelTotal, level) => {

                  return (
                    levelTotal +
                    level.units.reduce((unitTotal, unit) => {

                      return (
                        unitTotal +
                        unit.lessons.length
                      );

                    }, 0)

                  );

                }, 0);

              return (

                <div
                  key={subject.id}
                  className="flex items-center justify-between border rounded-xl p-4"
                >

                  <div>

                    <h3 className="font-semibold">
                      {subject.nameEn}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {lessonCount} Lessons
                    </p>

                  </div>

                  <Link href={`/subjects/${subject.slug}`}>

                    <Button>
                      Open
                    </Button>

                  </Link>

                </div>

              );

            })}

          </div>

        </Card>

      </div>

    </AppLayout>
  );
}