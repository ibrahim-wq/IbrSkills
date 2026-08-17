import LessonRenderer from "@/app/components/lesson/LessonRenderer";
import { auth } from "@/auth";
import AIMentor from "@/components/ai-mentor/AIMentor";
import LessonHeader from "@/components/lesson/LessonHeader";
import LessonNavigation from "@/components/lesson/LessonNavigation";
import CompleteLessonButton from "@/components/progress/CompleteLessonButton";
import LessonTimeTracker from "@/components/progress/LessonTimeTracker";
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

export default async function LessonPage({
  params,
}: Props) {
  const { id } = await params;

  const session = await auth();

  /*
   * =========================================================
   * LOAD LESSON
   * =========================================================
   */

  const lesson = await prisma.lesson.findUnique({
    where: {
      id,
    },

    include: {
      /*
       * Published lesson content
       */
      contentBlocks: {
        where: {
          isPublished: true,
        },

        orderBy: {
          order: "asc",
        },
      },

      /*
       * Quiz
       */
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

      /*
       * Unit + Level + Subject
       */
      unit: {
        include: {
          level: {
            include: {
              subject: true,
            },
          },

          /*
           * All published lessons in this unit
           */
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

  /*
   * =========================================================
   * LESSON NOT FOUND
   * =========================================================
   */

  if (!lesson) {
    return (
      <main className="mx-auto max-w-3xl p-8">
        <Card>
          <div className="py-10 text-center">
            <h1 className="text-3xl font-bold">
              Lesson Not Found
            </h1>
          </div>
        </Card>
      </main>
    );
  }

  /*
   * =========================================================
   * DEFAULT PROGRESS STATE
   * =========================================================
   */

  let isCompleted = false;
  let completedLessons = 0;

  /*
   * =========================================================
   * USER + ACCESS + PROGRESS
   * =========================================================
   */

  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

    if (user) {
      /*
       * -----------------------------------------------------
       * LESSON ACCESS
       * -----------------------------------------------------
       */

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
                  Lesson Locked
                </h1>

                <p className="text-slate-600">
                  Complete the previous lesson first.
                </p>
              </div>
            </Card>
          </main>
        );
      }

      /*
       * -----------------------------------------------------
       * CURRENT LESSON PROGRESS
       * -----------------------------------------------------
       */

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

      /*
       * Current lesson completion
       */

      isCompleted = progressRecord.completed;

      /*
       * -----------------------------------------------------
       * REAL UNIT PROGRESS
       * -----------------------------------------------------
       *
       * Count only lessons that:
       *
       * 1. Belong to this unit
       * 2. Are published
       * 3. Are actually completed by this user
       */

      const unitLessonIds =
        lesson.unit.lessons.map(
          (unitLesson) => unitLesson.id
        );

      if (unitLessonIds.length > 0) {
        completedLessons =
          await prisma.userProgress.count({
            where: {
              userId: user.id,

              lessonId: {
                in: unitLessonIds,
              },

              completed: true,
            },
          });
      }
    }
  }

  /*
   * =========================================================
   * LESSON NAVIGATION
   * =========================================================
   */

  const currentIndex =
    lesson.unit.lessons.findIndex(
      (item) => item.id === lesson.id
    );

  const previousLesson =
    currentIndex > 0
      ? lesson.unit.lessons[currentIndex - 1]
      : null;

  const nextLesson =
    lesson.unit.lessons[currentIndex + 1] ??
    null;

  /*
   * =========================================================
   * LESSON POSITION
   * =========================================================
   */

  const lessonNumber =
    currentIndex + 1;

  const totalLessons =
    lesson.unit.lessons.length;

  /*
   * =========================================================
   * REAL UNIT PROGRESS
   * =========================================================
   *
   * IMPORTANT:
   *
   * This is NOT:
   *
   * lessonNumber / totalLessons
   *
   * It is:
   *
   * completedLessons / totalLessons
   */

  const progress =
    totalLessons === 0
      ? 0
      : Math.round(
        (completedLessons /
          totalLessons) *
        100
      );

  /*
   * =========================================================
   * AI MENTOR CONTEXT
   * =========================================================
   */

  const aiMentorContext = {
    subject: {
      id: lesson.unit.level.subject.id,
      nameEn:
        lesson.unit.level.subject.nameEn,
      nameUr:
        lesson.unit.level.subject.nameUr,
    },

    level: {
      id: lesson.unit.level.id,
      titleEn:
        lesson.unit.level.titleEn,
      titleUr:
        lesson.unit.level.titleUr,
    },

    unit: {
      id: lesson.unit.id,
      titleEn:
        lesson.unit.titleEn,
      titleUr:
        lesson.unit.titleUr,
    },

    lesson: {
      id: lesson.id,
      titleEn: lesson.titleEn,
      titleUr: lesson.titleUr,
    },

    language: "en" as const,
  };

  /*
   * =========================================================
   * PAGE
   * =========================================================
   */

  return (
    <main className="relative min-h-screen">

      {/* =====================================================
          LESSON TIME TRACKER
      ===================================================== */}

      <LessonTimeTracker
        lessonId={lesson.id}
      />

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
        lessonNumber={
          lessonNumber
        }
        totalLessons={
          totalLessons
        }
        estimatedMinutes={
          lesson.estimatedMinutes
        }
        progress={
          progress
        }
      />

      {/* =====================================================
          LESSON CONTENT
      ===================================================== */}

      <LessonRenderer
        blocks={
          lesson.contentBlocks
        }
      />

      {/* =====================================================
          STUDY TOOLBOX
      ===================================================== */}

      <StudyToolbox
        lessonId={
          lesson.id
        }
      />

      {/* =====================================================
          QUIZ
      ===================================================== */}

      {lesson.quiz && (
        <QuizRenderer
          quiz={
            lesson.quiz
          }
        />
      )}

      {/* =====================================================
          COMPLETION + NAVIGATION
      ===================================================== */}

      <Card>
        <div className="space-y-6">

          <CompleteLessonButton
            lessonSlug={
              lesson.slug
            }
            unitSlug={
              lesson.unit.slug
            }
            completed={
              isCompleted
            }
          />

          <LessonNavigation
            previousLesson={
              previousLesson
            }
            nextLesson={
              nextLesson
            }
          />

        </div>
      </Card>

      {/* =====================================================
          AI MENTOR
      ===================================================== */}

      <AIMentor
        context={
          aiMentorContext
        }
      />

    </main>
  );
}