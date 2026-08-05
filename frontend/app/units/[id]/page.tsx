import { notFound } from "next/navigation";
import Link from "next/link";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function UnitPage({
  params,
}: Props) {
  const { id } = await params;

  const session = await auth();

  const unit = await prisma.unit.findUnique({
    where: {
      id,
    },
    include: {
      lessons: {
        where: {
          isPublished: true,
        },
        orderBy: {
          order: "asc",
        },
      },
    },
  });

  if (!unit) {
    notFound();
  }

  let completedLessonIds: string[] = [];

  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

    if (user) {
      const progress = await prisma.userProgress.findMany({
        where: {
          userId: user.id,
          completed: true,
        },
        select: {
          lessonId: true,
        },
      });

      completedLessonIds = progress.map(
        (item) => item.lessonId
      );
    }
  }

  const lessons = unit.lessons.map((lesson) => ({
    ...lesson,
    completed: completedLessonIds.includes(lesson.id),
  }));

  const completedLessons = lessons.filter(
    (lesson) => lesson.completed
  ).length;

  const progress =
    lessons.length === 0
      ? 0
      : Math.round(
          (completedLessons / lessons.length) * 100
        );

  return (
    <main className="max-w-6xl mx-auto p-8">

      <section className="mb-10">

        <h1 className="text-4xl font-bold">
          {unit.titleEn}
        </h1>

        <h2 className="text-2xl mt-2">
          {unit.titleUr}
        </h2>

        <p className="text-slate-500 mt-4">
          {unit.descriptionEn ?? "No description available."}
        </p>

      </section>

      <section className="mb-10">

        <div className="flex items-center justify-between mb-3">

          <h2 className="text-2xl font-bold">
            Progress
          </h2>

          <span className="font-semibold">
            {progress}%
          </span>

        </div>

        <div className="w-full bg-slate-200 rounded-full h-4">

          <div
            className="bg-green-600 h-4 rounded-full transition-all"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

        <p className="text-sm text-slate-500 mt-2">
          {completedLessons} of {lessons.length} lessons completed
        </p>

      </section>

      <section>

        <h2 className="text-2xl font-bold mb-6">
          Lessons
        </h2>

        <div className="space-y-4">

          {lessons.map((lesson) => (

            <div
              key={lesson.id}
              className="border rounded-xl p-5 flex items-center justify-between bg-white shadow-sm"
            >

              <div>

                <div className="flex items-center gap-3">

                  <span className="text-2xl">
                    {lesson.completed ? "✅" : "⬜"}
                  </span>

                  <div>

                    <h3 className="text-xl font-semibold">
                      {lesson.titleEn}
                    </h3>

                    <p className="text-slate-500">
                      {lesson.titleUr}
                    </p>

                    <p className="text-sm text-slate-400 mt-1">
                      ⏱ {lesson.estimatedMinutes} Minutes
                    </p>

                  </div>

                </div>

              </div>

              <Link
                href={`/lessons/${lesson.id}`}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                {lesson.completed
                  ? "Review"
                  : "Start Lesson"}
              </Link>

            </div>

          ))}

          {lessons.length === 0 && (

            <div className="border rounded-xl p-8 text-center text-slate-500">
              No lessons available in this unit yet.
            </div>

          )}

        </div>

      </section>

    </main>
  );
}