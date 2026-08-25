import LessonBreadcrumb from "@/app/components/lesson/LessonBreadcrumb";
import LessonCompleteButton from "@/app/components/lesson/LessonCompleteButton";
import LessonNavigation from "@/app/components/lesson/LessonNavigation";
import LessonProgress from "@/app/components/lesson/LessonProgress";
import LessonRenderer from "@/app/components/lesson/LessonRenderer";

import LessonTimeTracker from "@/components/progress/LessonTimeTracker";
import QuizRenderer from "@/components/quiz/QuizRenderer";

import { auth } from "@/auth";
import { canAccessLesson } from "@/lib/lesson-access";
import { prisma } from "@/lib/prisma";

import { getLessonContent } from "@/services/content.service";

import {
  getNextLesson,
  getPreviousLesson,
  getUnitLessons,
} from "@/services/navigation.service";

interface PageProps {
  params: Promise<{
    id: string;
    levelId: string;
    unitId: string;
    lessonId: string;
  }>;
}

export default async function LessonPage({ params }: PageProps) {
  const {
    id: subjectId,
    levelId,
    unitId,
    lessonId,
  } = await params;

  /*
   * =========================================================
   * AUTHENTICATION & ACCESS CONTROL CHECK
   * =========================================================
   */

  const session = await auth();

  if (!session?.user?.email) {
    return (
      <main className="min-h-screen bg-[#0d1f0a] py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-3xl bg-white p-10 text-center">
            <h1 className="text-3xl font-bold text-slate-900">
              Login Required
            </h1>

            <p className="mt-4 text-slate-600">
              Please log in to access lessons.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
    select: {
      id: true,
    },
  });

  if (!user) {
    return (
      <main className="min-h-screen bg-[#0d1f0a] py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-3xl bg-white p-10 text-center">
            <h1 className="text-3xl font-bold text-slate-900">
              User Not Found
            </h1>
          </div>
        </div>
      </main>
    );
  }

  const currentLesson = await prisma.lesson.findFirst({
    where: {
      slug: lessonId,
      isPublished: true,
      unit: {
        slug: unitId,
      },
    },
    select: {
      id: true,
    },
  });

  if (!currentLesson) {
    return (
      <main className="min-h-screen bg-[#0d1f0a] py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-3xl bg-white p-10 text-center">
            <h1 className="text-3xl font-bold text-slate-900">
              Lesson Not Found
            </h1>
          </div>
        </div>
      </main>
    );
  }

  const hasAccess = await canAccessLesson(
    user.id,
    currentLesson.id
  );

  if (!hasAccess) {
    return (
      <main className="min-h-screen bg-[#0d1f0a] py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-3xl bg-white p-10 text-center">
            <div className="text-5xl">🔒</div>

            <h1 className="mt-5 text-3xl font-bold text-slate-900">
              Lesson Locked
            </h1>

            <p className="mt-4 text-slate-600">
              Complete the previous lesson first to unlock this lesson.
            </p>

            <a
              href={`/courses/${subjectId}/${levelId}/${unitId}`}
              className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Back to Unit
            </a>
          </div>
        </div>
      </main>
    );
  }

  /*
   * =========================================================
   * LOAD LESSON CONTENT
   * =========================================================
   */

  const blocks = await getLessonContent(lessonId);

  /*
   * =========================================================
   * LESSON TITLE
   * =========================================================
   */

  const lessonTitle = blocks[0]?.titleEn ?? "Lesson";

  /*
   * =========================================================
   * LOAD ALL LESSONS IN CURRENT UNIT
   * =========================================================
   */

  const lessons = await getUnitLessons(unitId, levelId);

  /*
   * =========================================================
   * FIND CURRENT LESSON POSITION
   * =========================================================
   */

  const currentIndex = lessons.findIndex(
    (lesson) => lesson.slug === lessonId
  );

  const currentLessonNumber =
    currentIndex >= 0 ? currentIndex + 1 : 1;

  const totalLessons =
    lessons.length > 0 ? lessons.length : 1;

  /*
   * =========================================================
   * LOAD CURRENT LESSON QUIZ
   * =========================================================
   */

  const quizRecord = await prisma.quiz.findFirst({
    where: {
      lesson: {
        slug: lessonId,
        isPublished: true,
      },
    },

    select: {
      id: true,
      titleEn: true,
      titleUr: true,
      passingMarks: true,

      questions: {
        orderBy: {
          order: "asc",
        },

        select: {
          id: true,
          questionEn: true,
          questionUr: true,

          options: {
            select: {
              id: true,
              optionEn: true,
              optionUr: true,
            },
          },
        },
      },

      lesson: {
        select: {
          id: true,
          slug: true,
          isPublished: true,
        },
      },
    },
  });

  /*
   * =========================================================
   * PREVIOUS / NEXT LESSON
   * =========================================================
   */

  const [previousLesson, nextLesson] = await Promise.all([
    getPreviousLesson(lessonId, unitId),
    getNextLesson(lessonId, unitId),
  ]);

  /*
   * =========================================================
   * CANONICAL ROUTES
   * =========================================================
   */

  const previousHref = previousLesson
    ? `/courses/${subjectId}/${levelId}/${unitId}/${previousLesson.slug}`
    : undefined;

  const nextHref = nextLesson
    ? `/courses/${subjectId}/${levelId}/${unitId}/${nextLesson.slug}`
    : undefined;

  /*
   * =========================================================
   * COURSE / UNIT COMPLETION ROUTE
   *
   * If there is no next lesson, the current lesson is the
   * final lesson of the unit. The "Course Complete" link
   * takes the user back to the current unit.
   * =========================================================
   */

  const courseCompleteHref =
    `/courses/${subjectId}/${levelId}/${unitId}`;

  /*
   * =========================================================
   * PREPARE QUIZ FOR CLIENT COMPONENT
   * =========================================================
   */

  const quiz =
    quizRecord && quizRecord.lesson.isPublished
      ? {
        id: quizRecord.id,
        titleEn: quizRecord.titleEn,
        titleUr: quizRecord.titleUr,
        passingMarks: quizRecord.passingMarks,

        questions: quizRecord.questions.map((question) => ({
          id: question.id,
          questionEn: question.questionEn,
          questionUr: question.questionUr,

          options: question.options.map((option) => ({
            id: option.id,
            optionEn: option.optionEn,
            optionUr: option.optionUr,
          })),
        })),
      }
      : null;

  /*
   * =========================================================
   * PAGE RENDER
   * =========================================================
   */

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-5xl px-6">

        {/* LESSON TIME TRACKING */}
        <LessonTimeTracker lessonId={lessonId} />

        {/* BREADCRUMB */}
        <LessonBreadcrumb
          subjectId={subjectId}
          levelId={levelId}
          unitId={unitId}
          lessonTitle={lessonTitle}
        />

        {/* LESSON PROGRESS */}
        <LessonProgress
          current={currentLessonNumber}
          total={totalLessons}
        />

        {/* LESSON CONTENT */}
        <LessonRenderer blocks={blocks} />

        {/* QUIZ */}
        {quiz && (
          <div className="mt-10">
            <QuizRenderer quiz={quiz} />
          </div>
        )}

        {/* COMPLETE LESSON */}
        <LessonCompleteButton
          lessonSlug={lessonId}
          unitSlug={unitId}
        />

        {/* =================================================
            PREVIOUS / NEXT NAVIGATION
            ================================================= */}

        {nextLesson ? (
          /*
           * Normal lesson:
           * Previous + Next Lesson
           */
          <LessonNavigation
            previousHref={previousHref}
            nextHref={nextHref}
          />
        ) : (
          /*
           * Final lesson:
           * Previous + clickable Course Complete
           */
          <div className="mt-12 flex items-center justify-between gap-4">

            {/* Previous Lesson */}
            {previousHref ? (
              <a
                href={previousHref}
                className="inline-flex items-center rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                ← Previous Lesson
              </a>
            ) : (
              <div />
            )}

            {/* Course Complete */}
            <a
              href={courseCompleteHref}
              className="inline-flex items-center rounded-xl bg-white px-6 py-3 font-semibold text-green-700 transition hover:bg-green-50"
            >
              Course Complete
            </a>
          </div>
        )}
      </div>
    </main>
  );
}