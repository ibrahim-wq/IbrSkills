import LessonBreadcrumb from "@/app/components/lesson/LessonBreadcrumb";
import LessonProgress from "@/app/components/lesson/LessonProgress";
import LessonRenderer from "@/app/components/lesson/LessonRenderer";
import LessonNavigation from "@/app/components/lesson/LessonNavigation";

import { getLessonContent } from "@/services/content.service";
import {
  getPreviousLesson,
  getNextLesson,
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

  const blocks = getLessonContent(lessonId);

  const lessonTitle =
    blocks[0]?.title.en ?? "Lesson";

  const previousLesson =
    getPreviousLesson(lessonId);

  const nextLesson =
    getNextLesson(lessonId);

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-5xl px-6">

        <LessonBreadcrumb
          subjectId={id}
          levelId={levelId}
          unitId={unitId}
          lessonTitle={lessonTitle}
        />

        <LessonProgress
          current={1}
          total={10}
        />

        <LessonRenderer
          blocks={blocks}
        />

        <LessonNavigation
          previousHref={
            previousLesson
              ? `/courses/${id}/${levelId}/${unitId}/${previousLesson.id}`
              : undefined
          }
          nextHref={
            nextLesson
              ? `/courses/${id}/${levelId}/${unitId}/${nextLesson.id}`
              : undefined
          }
        />

      </div>
    </main>
  );
}