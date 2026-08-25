import LessonRenderer from "@/app/components/lesson/LessonRenderer";
import { auth } from "@/auth";
import LessonHeader from "@/components/lesson/LessonHeader";
import LessonNavigation from "@/components/lesson/LessonNavigation";
import CompleteLessonButton from "@/components/progress/CompleteLessonButton";
import QuizRenderer from "@/components/quiz/QuizRenderer";
import StudyToolbox from "@/components/study-tools/StudyToolbox";
import Card from "@/components/ui/Card";
import { canAccessLesson } from "@/lib/lesson-access";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function LessonPage({ params }: Props) {
  const { id } = await params;

  const session = await auth();

  /* =========================================================
     FIND LESSON
     ========================================================= */

  const lesson = await prisma.lesson.findUnique({
    where: {
      id,
    },

    include: {
      contentBlocks: {
        where: {
          isPublished: true,
        },

        orderBy: {
          order: "asc",
        },
      },

      quiz: {
        include: {
          questions: {
            orderBy: {
              order: "asc",
            },

            include: {
              options: {
                select: {
                  id: true,
                  optionEn: true,
                  optionUr: true,
                },
              },
            },
          },
        },
      },

      unit: {
        include: {
          level: {
            include: {
              subject: true,
            },
          },

          lessons: {
            where: {
              isPublished: true,
            },

            orderBy: {
              order: "asc",
            },
          },
        },
      },
    },
  });

  /* =========================================================
     LESSON NOT FOUND
     ========================================================= */

  if (!lesson) {
    return (
      <main className="mx-auto max-w-3xl p-8">
        <Card>
          <div className="py-10 text-center">
            <h1 className="text-3xl font-bold">
              Lesson Not Found
            </h1>

            <p className="mt-3 text-slate-600">
              The requested lesson could not be found.
            </p>
          </div>
        </Card>
      </main>
    );
  }

  /* =========================================================
     USER PROGRESS
     ========================================================= */

  let isCompleted = false;

  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

    if (user) {
      /* -------------------------------------------------------
         CHECK LESSON ACCESS
         ------------------------------------------------------- */

      const hasAccess = await canAccessLesson(
        user.id,
        lesson.id
      );

      if (!hasAccess) {
        return (
          <main className="mx-auto max-w-3xl p-8">
            <Card>
              <div className="space-y-4 py-10 text-center">
                <h1 className="text-3xl font-bold">
                  🔒 Lesson Locked
                </h1>

                <p className="text-slate-600">
                  Complete the previous lesson first.
                </p>
              </div>
            </Card>
          </main>
        );
      }

      /* -------------------------------------------------------
         CREATE / UPDATE USER PROGRESS
         ------------------------------------------------------- */

      const now = new Date();

      const progressRecord =
        await prisma.userProgress.upsert({
          where: {
            userId_lessonId: {
              userId: user.id,
              lessonId: lesson.id,
            },
          },

          update: {
            lastOpenedAt: now,
          },

          create: {
            userId: user.id,
            lessonId: lesson.id,
            lastOpenedAt: now,
          },
        });

      isCompleted = progressRecord.completed;
    }
  }

  /* =========================================================
     LESSON NAVIGATION
     ========================================================= */

  const currentIndex =
    lesson.unit.lessons.findIndex(
      (item) => item.id === lesson.id
    );

  const previousLesson =
    currentIndex > 0
      ? lesson.unit.lessons[currentIndex - 1]
      : null;

  const nextLesson =
    currentIndex >= 0
      ? lesson.unit.lessons[currentIndex + 1] ?? null
      : null;

  const lessonNumber =
    currentIndex >= 0
      ? currentIndex + 1
      : 1;

  const totalLessons =
    lesson.unit.lessons.length;

  const progress =
    totalLessons > 0
      ? Math.round(
        (lessonNumber / totalLessons) * 100
      )
      : 0;

  /* =========================================================
     PAGE
     ========================================================= */

  return (
    <main className="relative min-h-screen">

      {/* =====================================================
          LESSON HEADER
          ===================================================== */}

      <LessonHeader
        subjectNameEn={
          lesson.unit.level.subject.nameEn
        }
        subjectNameUr={
          lesson.unit.level.subject.nameUr
        }
        levelNameEn={
          lesson.unit.level.titleEn
        }
        levelNameUr={
          lesson.unit.level.titleUr
        }
        unitNameEn={
          lesson.unit.titleEn
        }
        unitNameUr={
          lesson.unit.titleUr
        }
        lessonTitleEn={
          lesson.titleEn
        }
        lessonTitleUr={
          lesson.titleUr
        }
        lessonNumber={lessonNumber}
        totalLessons={totalLessons}
        estimatedMinutes={
          lesson.estimatedMinutes
        }
        progress={progress}
      />

      {/* =====================================================
          LESSON CONTENT
          ===================================================== */}

      <LessonRenderer
        blocks={lesson.contentBlocks}
      />

      {/* =====================================================
          STUDY TOOLBOX
          ===================================================== */}

      <StudyToolbox
        lessonId={lesson.id}
      />

      {/* =====================================================
          QUIZ
          ===================================================== */}

      {lesson.quiz && (
        <QuizRenderer
          quiz={lesson.quiz}
        />
      )}

      {/* =====================================================
          COMPLETION + NAVIGATION
          ===================================================== */}

      <Card>
        <div className="space-y-6">

          <CompleteLessonButton
            lessonSlug={lesson.slug}
            unitSlug={lesson.unit.slug}
            completed={isCompleted}
          />

          <LessonNavigation
            previousHref={
              previousLesson
                ? `/lessons/${previousLesson.id}`
                : undefined
            }
            nextHref={
              nextLesson
                ? `/lessons/${nextLesson.id}`
                : undefined
            }
            previousTitleEn={
              previousLesson?.titleEn
            }
            previousTitleUr={
              previousLesson?.titleUr
            }
            nextTitleEn={
              nextLesson?.titleEn
            }
            nextTitleUr={
              nextLesson?.titleUr
            }
          />

        </div>
      </Card>

    </main>
  );
}