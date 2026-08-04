import { progress } from "@/data/progress";

export function getLessonProgress(
  lessonId: string
) {
  return progress.find(
    (item) => item.lessonId === lessonId
  );
}

export function isLessonCompleted(
  lessonId: string
) {
  return (
    getLessonProgress(lessonId)?.completed ??
    false
  );
}