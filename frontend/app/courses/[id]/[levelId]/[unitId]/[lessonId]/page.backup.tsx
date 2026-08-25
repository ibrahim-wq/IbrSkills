import LessonBreadcrumb from "@/app/components/lesson/LessonBreadcrumb";
import LessonCompleteButton from "@/app/components/lesson/LessonCompleteButton";
import LessonNavigation from "@/app/components/lesson/LessonNavigation";
import LessonProgress from "@/app/components/lesson/LessonProgress";
import LessonRenderer from "@/app/components/lesson/LessonRenderer";

import LessonTimeTracker from "@/components/progress/LessonTimeTracker";
import QuizRenderer from "@/components/quiz/QuizRenderer";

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

export default async function LessonPage({
  params,
}: PageProps) {
  const {
    id: subjectId,
    levelId,
    unitId,
    lessonId,
  } = await params;

  /*
   * =========================================================
   * LOAD LESSON CONTENT
   * =========================================================
   *
   * lessonId from URL is actually the lesson SLUG.
   *
   * Example:
   * /courses/mathematics/beginner/numbers/what-are-numbers
   *
   * lessonId = "what-are-numbers"
   */

  const blocks = await getLessonContent(
    lessonId
  );

  /*
   * =========================================================
   * LESSON TITLE
   * =========================================================
   */

  const lessonTitle =
    blocks[0]?.titleEn ?? "Lesson";

  /*
   * =========================================================
   * LOAD ALL LESSONS IN CURRENT UNIT
   * =========================================================
   */

  const lessons = await getUnitLessons(
    unitId,
    levelId
  );

  /*
   * =========================================================
   * FIND CURRENT LESSON POSITION
   * =========================================================
   */

  const currentIndex = lessons.findIndex(
    (lesson) =>
      lesson.slug === lessonId
  );

  const currentLessonNumber =
    currentIndex >= 0
      ? currentIndex + 1
      : 1;

  const totalLessons =
    lessons.length > 0
      ? lessons.length
      : 1;

  /*
   * =========================================================
   * LOAD CURRENT LESSON QUIZ
   * =========================================================
   *
   * IMPORTANT:
   *
   * lessonId from the URL is a SLUG.
   *
   * Therefore we must find the Quiz through the
   * Lesson relation instead of using:
   *
   *     where: { lessonId }
   *
   * because Quiz.lessonId expects the actual
   * database Lesson ID.
   */

  const quizRecord =
    await prisma.quiz.findFirst({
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

  const [
    previousLesson,
    nextLesson,
  ] = await Promise.all([
    getPreviousLesson(
      lessonId,
      unitId
    ),

    getNextLesson(
      lessonId,
      unitId
    ),
  ]);

  /*
   * =========================================================
   * CANONICAL ROUTES
   * =========================================================
   */

  const previousHref =
    previousLesson
      ? `/courses/${subjectId}/${levelId}/${unitId}/${previousLesson.slug}`
      : undefined;

  const nextHref =
    nextLesson
      ? `/courses/${subjectId}/${levelId}/${unitId}/${nextLesson.slug}`
      : undefined;

  /*
   * =========================================================
   * PREPARE QUIZ FOR CLIENT COMPONENT
   * =========================================================
   */

  const quiz =
    quizRecord &&
      quizRecord.lesson.isPublished
      ? {
        id: quizRecord.id,

        titleEn:
          quizRecord.titleEn,

        titleUr:
          quizRecord.titleUr,

        passingMarks:
          quizRecord.passingMarks,

        questions:
          quizRecord.questions.map(
            (question) => ({
              id: question.id,

              questionEn:
                question.questionEn,

              questionUr:
                question.questionUr,

              options:
                question.options.map(
                  (option) => ({
                    id: option.id,

                    optionEn:
                      option.optionEn,

                    optionUr:
                      option.optionUr,
                  })
                ),
            })
          ),
      }
      : null;

  /*
   * =========================================================
   * PAGE
   * =========================================================
   */

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-5xl px-6">

        {/* ===================================================
            LESSON TIME TRACKING
        =================================================== */}

        <LessonTimeTracker
          lessonId={lessonId}
        />

        {/* ===================================================
            BREADCRUMB
        =================================================== */}

        <LessonBreadcrumb
          subjectId={subjectId}
          levelId={levelId}
          unitId={unitId}
          lessonTitle={lessonTitle}
        />

        {/* ===================================================
            LESSON PROGRESS
        =================================================== */}

        <LessonProgress
          current={
            currentLessonNumber
          }
          total={totalLessons}
        />

        {/* ===================================================
            LESSON CONTENT
        =================================================== */}

        <LessonRenderer
          blocks={blocks}
        />

        {/* ===================================================
            QUIZ
        =================================================== */}

        {quiz && (
          <div className="mt-10">
            <QuizRenderer
              quiz={quiz}
            />
          </div>
        )}

        {/* ===================================================
            COMPLETE LESSON
        =================================================== */}

        <LessonCompleteButton
          lessonSlug={lessonId}
          unitSlug={unitId}
        />

        {/* ===================================================
            PREVIOUS / NEXT
        =================================================== */}

        <LessonNavigation
          previousHref={
            previousHref
          }
          nextHref={
            nextHref
          }
        />

      </div>
    </main>
  );
}