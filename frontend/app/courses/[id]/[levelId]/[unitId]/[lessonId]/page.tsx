import LessonBreadcrumb from "@/app/components/lesson/LessonBreadcrumb";
import LessonCompleteButton from "@/app/components/lesson/LessonCompleteButton";
import LessonNavigation from "@/app/components/lesson/LessonNavigation";
import LessonProgress from "@/app/components/lesson/LessonProgress";
import LessonRenderer from "@/app/components/lesson/LessonRenderer";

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
    id,
    levelId,
    unitId,
    lessonId,
  } = await params;

  /* =========================================================
     LOAD LESSON CONTENT
     ========================================================= */

  const blocks = await getLessonContent(
    lessonId
  );

  /* =========================================================
     LESSON TITLE
     ========================================================= */

  const lessonTitle =
    blocks[0]?.titleEn ?? "Lesson";

  /* =========================================================
     LOAD ALL LESSONS IN CURRENT UNIT
     ========================================================= */

  const lessons = await getUnitLessons(
    unitId
  );

  /* =========================================================
     FIND CURRENT LESSON POSITION
     ========================================================= */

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

  /* =========================================================
     LESSON NAVIGATION
     ========================================================= */

  const previousLesson =
    await getPreviousLesson(
      lessonId,
      unitId
    );

  const nextLesson =
    await getNextLesson(
      lessonId,
      unitId
    );

  /* =========================================================
     PAGE
     ========================================================= */

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-5xl px-6">

        {/* ===================================================
            BREADCRUMB
            =================================================== */}

        <LessonBreadcrumb
          subjectId={id}
          levelId={levelId}
          unitId={unitId}
          lessonTitle={lessonTitle}
        />

        {/* ===================================================
            LESSON PROGRESS
            =================================================== */}

        <LessonProgress
          current={currentLessonNumber}
          total={totalLessons}
        />

        {/* ===================================================
            LESSON CONTENT
            =================================================== */}

        <LessonRenderer
          blocks={blocks}
        />

        {/* ===================================================
            COMPLETE LESSON
            =================================================== */}

        <LessonCompleteButton
          lessonSlug={lessonId}
          unitSlug={unitId}
        />

        {/* ===================================================
            PREVIOUS / NEXT LESSON
            =================================================== */}

        <LessonNavigation
          previousHref={
            previousLesson
              ? `/courses/${id}/${levelId}/${unitId}/${previousLesson.slug}`
              : undefined
          }
          nextHref={
            nextLesson
              ? `/courses/${id}/${levelId}/${unitId}/${nextLesson.slug}`
              : undefined
          }
        />

      </div>
    </main>
  );
}